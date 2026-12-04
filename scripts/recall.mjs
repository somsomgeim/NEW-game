// 사용: node scripts/recall.mjs "질문" [--top N] [--json]
// 새로 조사하거나 만들기 전에 예전 기록부터 찾는다. 설명: docs/HANDOFF.md 2.4
import { search } from './recall/lib.mjs';

const args = process.argv.slice(2);
let top = 5;
let json = false;
const words = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--top') top = Number(args[++i]) || 5;
  else if (args[i] === '--json') json = true;
  else words.push(args[i]);
}
const q = words.join(' ').trim();
if (!q) {
  console.error('사용: node scripts/recall.mjs "질문" [--top N] [--json]');
  process.exit(1);
}
const res = search(q, { top });
if (json) {
  console.log(JSON.stringify(res, null, 1));
} else if (!res.length) {
  console.log('(찾은 것 없음)');
} else {
  res.forEach((r, i) => console.log(`${i + 1}. ${r.title || r.path} — ${r.path}:${r.line} (${r.score}) ‹${r.excerpt}›`));
}
