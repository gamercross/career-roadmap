// 2027 9칸(만다라트) 쪽 두 장을 글 한 곳(_build/2027-data.json)에서 만든다.
//   node _build/build-2027.mjs  →  2027/index.html (한국어) · en/2027/index.html (영어)
// 바깥 꾸러미 없이 node만 쓴다. 글을 고칠 때는 데이터 파일만 고치고 이 스크립트를 다시 돌린다.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, '_build/2027-data.json'), 'utf8'));
const SITE = 'https://gamercross.github.io';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// 쪽마다 다른 글(겉 글). 칸 글은 데이터 파일에 있다.
const T = {
  ko: {
    lang: 'ko', locale: 'ko_KR', altLocale: 'en_US',
    path: '/career-roadmap/2027/', altPath: '/career-roadmap/en/2027/', base: '../',
    title: '2027 만다라트 — 이재엽의 2027 계획',
    desc: '가운데에 2027 한 줄, 둘레에 커리어 · 공부 · 지식 · 리더 · 학교 · 돈 · 사람 · 건강 큰 칸 여덟, 큰 칸마다 할 일 여덟을 적은 이재엽의 2027 만다라트(9 × 9 계획표).',
    og: 'og-2027.jpg', ogAlt: '2027 만다라트 첫 화면. 이재엽의 2027 계획과 2027 한 줄, 읽는 법',
    skip: '만다라트 판으로 건너뛰기',
    home: '/', homeLabel: 'gamercross 첫 장', menuT: '메뉴', menuLabel: '사이트 메뉴',
    nav: [['/#work', 'work', '만든 것'], ['/design/', 'design', '디자인'], ['/study/', 'study', '공부'], ['/how-i-work/', 'how', '일하는 법'], ['/career-roadmap/', 'roadmap', '커리어 로드맵'], ['/#about', 'about', '소개'], ['/#contact', 'contact', '연락']],
    langLink: ['/career-roadmap/en/2027/', 'en', 'English'],
    pre: '이재엽의 2027 계획', h1: '2027 만다라트',
    lede: '가운데에 2027 한 줄을 두고, 그 둘레에 삶의 큰 칸 여덟, 큰 칸마다 할 일 여덟을 적은 9 × 9 계획표다.',
    keyH: '읽는 법',
    key: [['가운데 블럭', '2027 한 줄과 큰 칸 여덟. 큰 칸을 누르면 그 블럭으로 간다'], ['바깥 블럭 여덟', '큰 칸 하나에 할 일 여덟'], ['?', '아직 정하지 않은 칸'], ['나만 보는 칸', '공개하지 않는 칸']],
    boardH: '2027 만다라트 판', boardLabel: '2027 만다라트 — 가운데 블럭, 그다음 큰 칸 블럭 여덟',
    bigLabel: '큰 칸 여덟', cellsLabel: n => `${n}의 할 일 여덟`,
    qSr: '아직 정하지 않음', priv: '나만 보는 칸',
    fromH: '어디서 왔나',
    from: '칸은 2026년 가을까지 내가 적어 둔 계획 · 기록 · 문답에서 모았고, 일부는 AI가 그 기록을 보고 엮은 초안이다. 2026년 12월 판이고, 칸을 정해 가며 고친다.',
    back: ['../#s07', '커리어 로드맵으로 돌아가기'],
    foot: { name: '이재엽', navLabel: '맺음 이동', accLabel: '바깥 계정', nav: [['/#work', '만든 것'], ['/design/', '디자인'], ['/how-i-work/', '일하는 법'], ['/career-roadmap/', '커리어 로드맵']], motto: '<span lang="en">MAKE, FIX, GO HIGH.</span>' },
  },
  en: {
    lang: 'en', locale: 'en_US', altLocale: 'ko_KR',
    path: '/career-roadmap/en/2027/', altPath: '/career-roadmap/2027/', base: '../../',
    title: '2027 Mandalart · Jae Yeup Lee (gamercross)',
    desc: "Jae Yeup Lee's 2027 Mandalart, a 9 × 9 plan for the year: one line in the middle, eight big areas around it (career, study, knowledge, leading, school, money, people, health) and eight things to do for each.",
    og: 'og-2027-en.jpg', ogAlt: "Top of the 2027 Mandalart page: Jae Yeup Lee's plan for 2027, the one line for the year and how to read the chart",
    skip: 'Skip to the Mandalart',
    home: '/en/', homeLabel: 'gamercross home', menuT: 'Menu', menuLabel: 'Site menu',
    nav: [['/en/#work', 'work', 'Work'], ['/en/design/', 'design', 'Design'], ['/en/study/', 'study', 'Study'], ['/en/how-i-work/', 'how', 'How I work'], ['/career-roadmap/en/', 'roadmap', 'Career roadmap'], ['/en/#about', 'about', 'About'], ['/en/#contact', 'contact', 'Contact']],
    langLink: ['/career-roadmap/2027/', 'ko', '한국어'],
    pre: "Jae Yeup Lee's plan for 2027", h1: '2027 Mandalart',
    lede: 'A 9 × 9 plan for 2027. One line for the year sits in the middle, around it are eight big areas of my life, and each area has eight things to do.',
    keyH: 'How to read it',
    key: [['Middle block', 'The 2027 line and the eight areas. Select an area to jump to its block'], ['Eight outer blocks', 'Eight things to do for each area'], ['?', 'Not decided yet'], ['Kept private', 'A cell I keep to myself']],
    boardH: 'The 2027 Mandalart', boardLabel: '2027 Mandalart — the middle block, then the eight area blocks',
    bigLabel: 'Eight areas', cellsLabel: n => `Eight things to do for ${n}`,
    qSr: 'not decided yet', priv: 'Kept private',
    fromH: 'Where this comes from',
    from: 'The cells come from plans, notes and Q&A I wrote down through autumn 2026; some are drafts AI put together from those notes. This is the December 2026 version, and it changes as I decide the open cells.',
    back: ['../#s07', 'Back to the career roadmap'],
    foot: { name: 'Jae Yeup Lee', navLabel: 'Footer links', accLabel: 'Accounts', nav: [['/en/#work', 'Work'], ['/en/design/', 'Design'], ['/en/how-i-work/', 'How I work'], ['/career-roadmap/en/', 'Career roadmap']], motto: 'MAKE, FIX, GO HIGH.' },
  },
};

// 자리: 1 왼쪽 위부터 시계 방향(1 2 3 / 8 · 4 / 7 6 5). 칸 차례(화면 읽기 도구)는 1 → 8 그대로.
function cell(c, i, t, lang) {
  const n = i + 1;
  if (c.kind === 'private') return `<li class="m-c m-c${n} m-priv">${esc(t.priv)}</li>`;
  const text = esc(c[lang]);
  if (c.kind === 'q') return `<li class="m-c m-c${n} m-q"><span>${text}</span> <span class="m-qm">?</span><span class="vh">, ${esc(t.qSr)}</span></li>`;
  return `<li class="m-c m-c${n}">${text}</li>`;
}

function page(lang) {
  const t = T[lang], b = t.base, c = data.center[lang];
  const url = SITE + t.path, alt = SITE + t.altPath;
  const ko = SITE + T.ko.path, en = SITE + T.en.path;
  const big = data.blocks.map((k, i) => `<li class="m-c m-c${i + 1} m-big"><a href="#b-${k.id}"><b>${esc(k[lang].name)}</b><span class="vh">, </span><span>${esc(k[lang].sub)}</span></a></li>`).join('\n          ');
  const blocks = data.blocks.map((k, i) => {
    if (k.cells.length !== 8) throw new Error(`${k.id}: 칸이 ${k.cells.length}개 (8개여야 함)`);
    return `<li class="m-blk m-b${i + 1}" id="b-${k.id}" aria-labelledby="b-${k.id}-h">
        <h3 class="m-key" id="b-${k.id}-h"><b>${esc(k[lang].name)}</b><span class="vh">, </span><span>${esc(k[lang].sub)}</span></h3>
        <ol class="m-cells" role="list" aria-label="${esc(t.cellsLabel(k[lang].name))}">
          ${k.cells.map((x, j) => cell(x, j, t, lang)).join('\n          ')}
        </ol>
      </li>`;
  }).join('\n      ');

  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="ko" href="${ko}">
<link rel="alternate" hreflang="en" href="${en}">
<link rel="alternate" hreflang="x-default" href="${ko}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="gamercross">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/career-roadmap/assets/${t.og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.ogAlt)}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${t.altLocale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:creator" content="@gamercross98">
<meta name="theme-color" content="#0E1118">
<link rel="icon" href="${b}assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${b}assets/apple-touch-icon.png">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" integrity="sha384-GIdEBaqGN9mNkDkMkzMHW8EKUqtpPIe/sLj1X7DIrnc9uPtLROJgmuDlh+3rBw0j" crossorigin="anonymous">
<link rel="stylesheet" href="${b}assets/tokens.css">
<link rel="stylesheet" href="${b}assets/site.css">
<link rel="stylesheet" href="${b}assets/roadmap.css">
<link rel="stylesheet" href="${b}assets/mandalart.css">
<script src="${b}assets/site.js" defer></script>
</head>
<!-- 이 파일은 _build/build-2027.mjs가 _build/2027-data.json에서 만든다. 손으로 고치지 않는다. -->
<body data-page="roadmap">
<a class="skip" href="#board">${esc(t.skip)}</a>
<header class="bar">
  <div class="wrap">
    <a class="mark" href="${t.home}" aria-label="${esc(t.homeLabel)}">gamercross</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-menu"><span class="t">${t.menuT}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg></button>
    <nav class="menu" id="site-menu" aria-label="${esc(t.menuLabel)}">
      <ul>
        ${t.nav.map(([h, k, l]) => `<li><a href="${h}" data-nav="${k}">${esc(l)}</a></li>`).join('\n        ')}
        <li class="lang"><a href="${t.langLink[0]}" hreflang="${t.langLink[1]}" lang="${t.langLink[1]}" data-lang-link>${t.langLink[2]}</a></li>
      </ul>
    </nav>
  </div>
</header>

<main id="top" class="wrap">

  <div class="r-hero m-hero">
    <div class="r-say">
      <h1><span class="r-h1-pre">${esc(t.pre)}</span> <span class="r-h1-main">${esc(t.h1)}</span></h1>
      <p class="m-line">${esc(c.line)}</p>
      <p class="r-lede">${esc(t.lede)}</p>
    </div>
    <section class="m-howto" aria-labelledby="key-h" data-reveal>
      <h2 id="key-h">${esc(t.keyH)}</h2>
      <dl>
        ${t.key.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n        ')}
      </dl>
    </section>
  </div>

  <section class="m-sec" id="board" aria-labelledby="board-h">
    <h2 id="board-h" class="vh">${esc(t.boardH)}</h2>
    <ol class="m-board" role="list" aria-label="${esc(t.boardLabel)}" data-reveal>
      <li class="m-blk m-mid" aria-labelledby="b-mid-h">
        <h3 class="m-key m-star" id="b-mid-h"><b>${esc(c.key)}</b><span class="vh">, </span><span>${esc(c.short)}</span></h3>
        <ol class="m-cells" role="list" aria-label="${esc(t.bigLabel)}">
          ${big}
        </ol>
      </li>
      ${blocks}
    </ol>
  </section>

  <section class="m-from" aria-labelledby="from-h" data-reveal>
    <h2 id="from-h">${esc(t.fromH)}</h2>
    <p>${esc(t.from)}</p>
    <p class="m-back"><a class="btn" href="${t.back[0]}">${esc(t.back[1])}</a></p>
  </section>

</main>

<footer class="foot">
  <div class="wrap">
    <div class="small">
      <span><b>gamercross</b><span>${esc(t.foot.name)} · 2026 · ${t.foot.motto}</span></span>
      <nav aria-label="${esc(t.foot.navLabel)}">
        ${t.foot.nav.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join('')}
      </nav>
      <nav class="links" aria-label="${esc(t.foot.accLabel)}">
        <a href="https://github.com/gamercross" rel="me noopener">GitHub</a><a href="https://www.linkedin.com/in/leejaeyeub/" rel="me noopener">LinkedIn</a><a href="https://www.instagram.com/jaeyeob98/" rel="me noopener">Instagram @jaeyeob98</a><a href="https://x.com/gamercross98" rel="me noopener">X @gamercross98</a>
      </nav>
    </div>
  </div>
</footer>
</body>
</html>
`;
}

for (const [lang, out] of [['ko', '2027/index.html'], ['en', 'en/2027/index.html']]) {
  const file = join(root, out);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(lang));
  console.log('만듦', out);
}
