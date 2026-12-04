// B9 글 최종본 점검: id 누락, 글자 수 초과, 같은 자리 중복, 「~다.」 종결, 금지 낱말
// 사용: node docs/text/T_FINAL/check_final.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..') + '/';

const len = (s) => [...s].length;

// 「~니다.」「~ㅂ시다.」는 합쇼체·청유라 뺀다.
const DA_END = /(?<![니시])다\.(?=\s|$|\)|」|\\n)/;
const BANNED = /처치(?!실)|격퇴|주민|샌 적|마왕 님|마왕 씨|물결|관광|순례|성지|플레이어|실행 취소/;

function loadFinal(file) {
  const map = new Map();
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/).filter(Boolean);
  for (const line of lines) {
    const tab = line.indexOf('\t');
    map.set(line.slice(0, tab), line.slice(tab + 1));
  }
  return map;
}

function withinLimit(text, max) {
  if (max.includes('+')) {
    const each = Number(max.split('+')[0]);
    const parts = text.split(' / ');
    return parts.length === 2 && parts.every((p) => len(p) <= each);
  }
  return len(text) <= Number(max);
}

const slotFiles = fs.readdirSync(ROOT + 'T_SLOTS').filter((f) => /^T0\d_/.test(f)).sort();

let missing = 0;
let extra = 0;
let over = 0;
let dup = 0;
const daLines = [];
const bannedLines = [];
const sameStart = [];

for (const slotFile of slotFiles) {
  const bundle = slotFile.slice(0, 3);
  const final = loadFinal(ROOT + 'T_FINAL/' + bundle + '.tsv');
  const rows = fs
    .readFileSync(ROOT + 'T_SLOTS/' + slotFile, 'utf8')
    .split(/\r?\n/)
    .slice(1)
    .filter(Boolean)
    .map((l) => l.split('\t'));
  const expected = new Set();

  for (const [id, speaker, , , , max, countText] of rows) {
    const count = Number(countText);
    const ids = count === 1 ? [id] : Array.from({ length: count }, (_, i) => id + '.' + (i + 1));
    const texts = [];

    for (const key of ids) {
      expected.add(key);
      const text = final.get(key);
      if (text == null || text === '') {
        missing++;
        console.log('MISS', key);
        continue;
      }
      texts.push(text);
      if (!withinLimit(text, max)) {
        over++;
        console.log('OVER', key, len(text), max, text);
      }
      if (DA_END.test(text)) {
        daLines.push([key, speaker, text]);
      }
      const banned = text.match(BANNED);
      if (banned) {
        bannedLines.push([key, banned[0], text]);
      }
    }

    if (new Set(texts).size !== texts.length) {
      dup++;
      console.log('DUP', id, texts);
    }
    const starts = texts.map((x) => x.replace(/^[…(]+/, '').split(/[\s,!?.…]/)[0]);
    if (count > 1 && new Set(starts).size !== starts.length) {
      sameStart.push(id + ' : ' + starts.join(' | '));
    }
  }

  for (const key of final.keys()) {
    if (!expected.has(key)) {
      extra++;
      console.log('EXTRA', key);
    }
  }
}

console.log(`\n누락 ${missing} / 남는 id ${extra} / 글자 수 초과 ${over} / 같은 자리 중복 ${dup}`);
console.log(`\n「~다.」 종결 ${daLines.length}줄`);
for (const d of daLines) {
  console.log('  ' + d.join(' | '));
}
console.log(`\n금지 낱말 ${bannedLines.length}줄`);
for (const d of bannedLines) {
  console.log('  ' + d.join(' | '));
}
console.log(`\n(참고) 같은 낱말로 시작하는 자리 ${sameStart.length}`);
for (const d of sameStart) {
  console.log('  ' + d);
}
