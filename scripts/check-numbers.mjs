#!/usr/bin/env node
// 본문 번호 참조 검사: "[기초 4편](/ko/basics/04-...)", "[7. 제목](/agents/07-...)", "[C10. Claude Research](/claude/c10-...)",
// "5편 '[제목](...)'" 처럼 번호와 함께 쓴 내부 튜토리얼 링크를 찾아, 링크 대상의 사이드바 번호와 다르면 파일:줄을 출력하고 종료 코드 1.
// 사이드바 번호의 출처: 각 튜토리얼 frontmatter `sidebar.label` 앞의 "N." / "CN." (사이드바가 실제로 보여 주는 번호).
// 실행: npm run check:numbers   (빌드에는 넣지 않는다. 인자로 다른 문서 폴더를 줄 수 있다)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.argv[2] || 'src/content/docs';
const SECTIONS = 'basics|claude|agents|dev|chat|coding|media|automation';

const walk = (dir) =>
  fs.readdirSync(dir).flatMap((n) => {
    const full = path.join(dir, n);
    return fs.statSync(full).isDirectory() ? walk(full) : /\.mdx?$/.test(n) ? [full] : [];
  });

/** 대상 파일의 사이드바 번호(문자열, 예 "4" / "C10"). 번호가 없으면 null. */
const numCache = new Map();
function targetNumber(lang, section, slug) {
  const key = `${lang}/${section}/${slug}`;
  if (numCache.has(key)) return numCache.get(key);
  let num = null;
  for (const ext of ['.mdx', '.md']) {
    const f = path.join(ROOT, lang === 'ko' ? 'ko' : '', section, slug + ext);
    if (!fs.existsSync(f)) continue;
    const fm = fs.readFileSync(f, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const label = fm.match(/^sidebar:\s*\r?\n(?:[ \t]+.*\r?\n)*?[ \t]+label:\s*['"]?(.*?)['"]?\s*$/m)?.[1] ?? '';
    const m = label.match(/^(C?)(\d+)\.\s/);
    if (m) num = m[1] + String(Number(m[2]));
    break;
  }
  numCache.set(key, num);
  return num;
}

// 링크 글자 안 번호: "4편", "기초 4편", "7. 제목", "C10. 제목", "C13", "Basics 4: …", "Part 7", "Tutorial 5"
const PREFIX_WORD = '(?:Part|Tutorial|Basics|Agents|Coding|Dev|Chat|Media|Automation|Claude|기초|에이전트|코딩|개발|대화|대화형 AI|미디어|자동화)';
const IN_TEXT = [
  new RegExp(`^(?:[^\\d\\[\\]]{0,20}?)\\s*(C?)(\\d+)편`), // …N편
  /^(C?)(\d+)\.\s/, // "7. 제목" / "C10. 제목"
  /^(C)(\d+)(?:$|[\s:,])/, // "C13", "C2: …"
  new RegExp(`^${PREFIX_WORD}\\s+(C?)(\\d+)(?:$|[:,\\s])`), // "Basics 4: …", "Part 7"
];
// 링크 바로 앞 번호: "5편 '[", "5편 [", "Tutorial 5, [", "Part 5: ["
const BEFORE = [
  /(C?)(\d+)편\s*['"‘“]?$/,
  new RegExp(`\\b${PREFIX_WORD}\\s+(C?)(\\d+)[,:]?\\s*['"‘“]?$`),
];

const LINK = new RegExp(`\\[([^\\]\\n]*)\\]\\((/(?:ko/)?(?:${SECTIONS})/[^)#\\s]+?)/?(?:#[^)]*)?\\)`, 'g');

const problems = [];
let checked = 0;
for (const file of walk(ROOT)) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  let inFence = false;
  lines.forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) return;
    for (const m of line.matchAll(LINK)) {
      const [, text, href] = m;
      const hm = href.match(new RegExp(`^/(ko/)?(${SECTIONS})/([^/]+)$`));
      if (!hm) continue;
      const lang = hm[1] ? 'ko' : 'en';
      let found = null;
      for (const re of IN_TEXT) {
        const x = text.trim().match(re);
        if (x) { found = x; break; }
      }
      if (!found) {
        const before = line.slice(Math.max(0, m.index - 30), m.index);
        for (const re of BEFORE) {
          const x = before.match(re);
          if (x) { found = x; break; }
        }
      }
      if (!found) continue;
      const want = targetNumber(lang, hm[2], hm[3]);
      if (want === null) continue; // 대상에 번호가 없음(섹션 소개 등)
      checked++;
      const got = found[1] + String(Number(found[2]));
      // "C" 없이 쓴 Claude 번호("C13"을 "13편"으로)도 같은 숫자면 통과
      const ok = got === want || (hm[2] === 'claude' && `C${Number(found[2])}` === want);
      if (!ok) problems.push(`${file}:${i + 1}: "${m[0]}" → 번호 ${got}, 사이드바 번호 ${want}`);
    }
  });
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n번호 불일치 ${problems.length}곳 (검사한 번호 참조 ${checked}곳)`);
  process.exit(1);
}
console.log(`번호 참조 ${checked}곳 모두 사이드바 번호와 일치`);
