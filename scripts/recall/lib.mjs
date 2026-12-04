// 프로젝트 문서 검색(BM25). 한글은 글자 2-그램, 영문·숫자는 소문자 단어.
// 아케인에서 실측으로 고른 방식(로컬·의존성 0·질의 0.1초대)을 작게 다시 쓴 것이다.
// 대상: CLAUDE.md, README.md, docs/**/*.md, .claude/skills/**/*.md, .cache/reports/*.md(레인 보고), 이 프로젝트의 Claude 메모리.
// 색인 캐시: <저장소>/.cache/recall.json (git 에 넣지 않음). 바뀐 파일(수정 시각·크기)만 다시 읽는다.
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const CACHE = join(ROOT, '.cache', 'recall.json');
const CHUNK_LINES = 40;
const K1 = 1.2;
const B = 0.75;

// Claude Code 프로젝트 메모리 폴더: 경로의 영숫자 아닌 글자를 '-' 로 바꾼 이름
// 11-15: 계정마다 설정 폴더가 다르다(클로드1 ~/.claude, 클로드2 ~/.claude-sub).
// 지금 세션 계정(CLAUDE_CONFIG_DIR)의 폴더를 쓰고, 없으면 ~/.claude 로 간다.
function memoryDir() {
  const key = ROOT.replace(/[^A-Za-z0-9]/g, '-');
  const base = process.env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude');
  return join(base, 'projects', key, 'memory');
}

export function tokenize(text) {
  const out = [];
  const s = String(text).toLowerCase();
  for (const m of s.matchAll(/[가-힣]+|[a-z0-9]{2,}/g)) {
    const w = m[0];
    if (/^[a-z0-9]/.test(w)) {
      out.push(w);
      continue;
    }
    if (w.length === 1) {
      out.push(w);
      continue;
    }
    for (let i = 0; i < w.length - 1; i++) out.push(w.slice(i, i + 2));
  }
  return out;
}

function walkMd(dir, out) {
  let ents = [];
  try {
    ents = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of ents) {
    if (e.name === 'node_modules' || e.name.startsWith('.git')) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walkMd(p, out);
    else if (e.name.toLowerCase().endsWith('.md')) out.push(p);
  }
}

function sources() {
  const files = [];
  for (const f of ['CLAUDE.md', 'README.md']) {
    if (existsSync(join(ROOT, f))) files.push(join(ROOT, f));
  }
  walkMd(join(ROOT, 'docs'), files);
  walkMd(join(ROOT, '.claude', 'skills'), files);
  walkMd(join(ROOT, '.cache', 'reports'), files); // 레인 보고 (save-report 훅이 저장)
  walkMd(memoryDir(), files);
  // 게임 worktree 쪽 문서(구현 기록 impl3·CODE_MAP·조사·리뷰). 11-16 한 곳만 넣었다가 11-19 지금 게임 브랜치(q37-ankle)의
  // 구현 기록을 못 찾은 일이 있어, new-game-lab worktree 전부를 훑는다.
  const wtRoot = join(homedir(), '.t3', 'worktrees', 'new-game-lab');
  let wts = [];
  try {
    wts = readdirSync(wtRoot, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => join(wtRoot, e.name));
  } catch {
    wts = [];
  }
  for (const wt of wts) {
    walkMd(join(wt, 'docs'), files);
    if (existsSync(join(wt, 'CLAUDE.md'))) files.push(join(wt, 'CLAUDE.md'));
  }
  return files;
}

// 마크다운을 제목(#) 또는 CHUNK_LINES 줄 단위로 자른다
function chunkFile(abs) {
  const lines = readFileSync(abs, 'utf8').replace(/^﻿/, '').split(/\r?\n/);
  const title = (lines.find((l) => /^#\s/.test(l)) || '').replace(/^#\s+/, '').trim();
  const chunks = [];
  let start = 0;
  const flush = (end) => {
    const text = lines.slice(start, end).join('\n').trim();
    if (text) chunks.push({ line: start + 1, text, terms: tokenize(text) });
    start = end;
  };
  // 결정 한 줄(표 행 「| K-51 |」 또는 목록 「- **K-76」)은 따로 한 조각으로 — 큰 표에 묻혀 못 찾던 일(11-19 K-51)
  const isRule = (l) => /^\|\s*[A-Z]{1,2}-\d+/.test(l) || /^-\s+\*\*[A-Z]{1,2}-\d+/.test(l);
  for (let i = 1; i < lines.length; i++) {
    if (isRule(lines[i])) {
      flush(i);
      flush(i + 1);
      continue;
    }
    if (/^#{1,3}\s/.test(lines[i]) || i - start >= CHUNK_LINES) flush(i);
  }
  flush(lines.length);
  return { title, chunks };
}

export function buildIndex() {
  let cache = { files: {} };
  try {
    cache = JSON.parse(readFileSync(CACHE, 'utf8'));
  } catch {
    cache = { files: {} };
  }
  const next = { files: {} };
  for (const abs of sources()) {
    const st = statSync(abs);
    const key = abs.split(sep).join('/');
    const old = cache.files[key];
    if (old && old.mtime === st.mtimeMs && old.size === st.size) {
      next.files[key] = old;
      continue;
    }
    const { title, chunks } = chunkFile(abs);
    next.files[key] = { mtime: st.mtimeMs, size: st.size, title, chunks };
  }
  mkdirSync(dirname(CACHE), { recursive: true });
  writeFileSync(CACHE, JSON.stringify(next));
  return next;
}

export function search(query, { top = 5 } = {}) {
  const idx = buildIndex();
  const qTerms = [...new Set(tokenize(query))];
  if (!qTerms.length) return [];
  const docs = [];
  for (const [path, f] of Object.entries(idx.files)) {
    for (const c of f.chunks) docs.push({ path, title: f.title, line: c.line, text: c.text, terms: c.terms });
  }
  const N = docs.length || 1;
  const avgLen = docs.reduce((a, d) => a + d.terms.length, 0) / N || 1;
  const df = new Map();
  for (const d of docs) {
    for (const t of new Set(d.terms)) if (qTerms.includes(t)) df.set(t, (df.get(t) || 0) + 1);
  }
  const results = [];
  for (const d of docs) {
    const tf = new Map();
    for (const t of d.terms) if (df.has(t)) tf.set(t, (tf.get(t) || 0) + 1);
    if (!tf.size) continue;
    let score = 0;
    for (const [t, n] of tf) {
      const idf = Math.log(1 + (N - df.get(t) + 0.5) / (df.get(t) + 0.5));
      score += idf * ((n * (K1 + 1)) / (n + K1 * (1 - B + (B * d.terms.length) / avgLen)));
    }
    const coverage = tf.size / qTerms.length;
    results.push({ ...d, score: score * (0.5 + coverage), coverage });
  }
  results.sort((a, b) => b.score - a.score);
  // 같은 파일은 가장 높은 조각 하나만
  // 같은 파일은 가장 높은 조각 하나만. 여러 worktree에 같은 문서가 있으면 같은 조각은 하나만
  const seen = new Set();
  const out = [];
  for (const r of results) {
    const dup = `${r.title}|${r.text.slice(0, 120)}`;
    if (seen.has(r.path) || seen.has(dup)) continue;
    seen.add(r.path);
    seen.add(dup);
    const rel = r.path.startsWith(ROOT.split(sep).join('/')) ? relative(ROOT, r.path).split(sep).join('/') : r.path;
    const excerpt = r.text.replace(/\s+/g, ' ').slice(0, 140);
    out.push({ path: rel, line: r.line, title: r.title, score: +r.score.toFixed(2), coverage: +r.coverage.toFixed(2), excerpt });
    if (out.length >= top) break;
  }
  return out;
}
