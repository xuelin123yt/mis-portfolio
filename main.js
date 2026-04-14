/* ── THEME TOGGLE ── */
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') body.classList.add('light');

themeToggle?.addEventListener('click', () => {
  body.classList.toggle('light');
  localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
  rebuildCharts();
});

/* ── DATA CURSOR ── */
const cursorRing  = document.getElementById('cursorRing');
const cursorDot   = document.getElementById('cursorDot');
const cornerTL    = document.getElementById('cTL');
const cornerTR    = document.getElementById('cTR');
const cornerBL    = document.getElementById('cBL');
const cornerBR    = document.getElementById('cBR');

if (cursorRing && cursorDot) {
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    [cursorDot, cornerTL, cornerTR, cornerBL, cornerBR].forEach(el => {
      if (!el) return;
      el.style.left = mx + 'px';
      el.style.top  = my + 'px';
    });
  });

  function animRing() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  document.querySelectorAll('a, button, .ucan-card, .project-card, .tl-item').forEach(el => {
    el.addEventListener('mouseenter', () => body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => body.classList.remove('cursor-hover'));
  });
}

/* ── FLOATING PARTICLES ── */
(function () {
  const wrap = document.getElementById('particles');
  if (!wrap) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 20 + 6;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 10 + 7}s;
      animation-delay:${Math.random() * 10}s;
    `;
    wrap.appendChild(p);
  }
})();

/* ── NAV ── */
const nav    = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

burger?.addEventListener('click', () => {
  burger.classList.toggle('active');
  navLinks?.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('active');
    navLinks?.classList.remove('open');
  });
});

/* ── HERO STAT BARS (animate on load) ── */
window.addEventListener('load', () => {
  document.querySelectorAll('.hero-stat-fill').forEach(el => {
    el.style.width = el.dataset.width + '%';
  });
});

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── BAR FILL ANIMATION ── */
const animatedSet = new Set();

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.bar-fill[data-pct]').forEach(bar => {
      if (animatedSet.has(bar)) return;
      animatedSet.add(bar);
      setTimeout(() => { bar.style.width = bar.dataset.pct + '%'; }, 200);
    });
    barObserver.unobserve(entry.target);
  });
}, { threshold: 0.2 });

document.querySelectorAll('.ucan-card, .job-match, .job-card').forEach(el => barObserver.observe(el));

/* ── PR NUMBER COUNTERS ── */
const prTargets = { 'pr-it': 38, 'pr-stem': 35, 'pr-law': 21, 'pr-arch': 12 };

function countInt(el, target, dur = 900) {
  if (!el || animatedSet.has(el)) return;
  animatedSet.add(el);
  let c = 0; const step = 16, inc = Math.max(1, Math.ceil(target / (dur / step)));
  const t = setInterval(() => {
    c += inc;
    if (c >= target) { el.textContent = 'PR ' + target; clearInterval(t); }
    else              { el.textContent = 'PR ' + c; }
  }, step);
}

function countFloat(el, target, dec = 2, dur = 900) {
  if (!el || animatedSet.has(el)) return;
  animatedSet.add(el);
  let c = 0; const step = 16, inc = target / (dur / step);
  const t = setInterval(() => {
    c += inc;
    if (c >= target) { el.textContent = target.toFixed(dec); clearInterval(t); }
    else              { el.textContent = c.toFixed(dec); }
  }, step);
}

const prObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    Object.entries(prTargets).forEach(([id, val]) => countInt(document.getElementById(id), val));
    countFloat(document.getElementById('profScore'), 4.82, 2);
    const prEl = document.getElementById('profPR');
    if (prEl && !animatedSet.has(prEl)) {
      animatedSet.add(prEl);
      let c = 0; const inc = Math.ceil(93 / (900 / 16));
      const t = setInterval(() => { c += inc; if (c >= 93) { prEl.textContent = 'PR93'; clearInterval(t); } else prEl.textContent = 'PR' + c; }, 16);
    }
    prObs.disconnect();
  });
}, { threshold: 0.2 });

const ucanSection = document.getElementById('ucan');
if (ucanSection) prObs.observe(ucanSection);

/* ── AVATAR UPLOAD ── */
const avatarInput = document.getElementById('avatarInput');
const avatarImg   = document.getElementById('avatarImg');
const avatarPlaceholder = document.getElementById('avatarPlaceholder');
const bioAvatarSmall    = document.getElementById('bioAvatarSmall');

avatarInput?.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    if (avatarImg) { avatarImg.src = ev.target.result; avatarImg.style.display = 'block'; }
    if (avatarPlaceholder) avatarPlaceholder.style.display = 'none';
    if (bioAvatarSmall) {
      bioAvatarSmall.innerHTML = '';
      const img = document.createElement('img');
      img.src = ev.target.result;
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:50%';
      bioAvatarSmall.appendChild(img);
    }
  };
  reader.readAsDataURL(file);
});

/* ════════════════════════════════════════
   GITHUB PROJECTS — 即時 API + 靜態備援
   兩個帳號：AixLnyt、xuelin123yt
   只顯示指定 repo（白名單），保留原本順序
════════════════════════════════════════ */
const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  HTML: '#e34c26', CSS: '#563d7c', 'C++': '#f34b7d', C: '#555555',
  Vue: '#41b883', Java: '#b07219', Rust: '#dea584', Go: '#00ADD8',
  Kotlin: '#A97BFF',
  default: '#8b8fa8',
};
const getLangColor = l => LANG_COLORS[l] || LANG_COLORS.default;

/* 白名單：[owner, repo]，決定顯示哪幾個、以及順序 */
const REPO_WHITELIST = [
  ['AixLnyt',      'Anime-JSON-Format'],
  ['AixLnyt',      'Pixiv'],
  ['xuelin123yt',  'Sound-Interaction-App'],
  ['xuelin123yt',  'Campus'],
];

/* 靜態備援（API 失敗時使用） */
const FALLBACK_PROJECTS = [
  {
    full_name: 'AixLnyt/Anime-JSON-Format',
    html_url: 'https://github.com/AixLnyt/Anime-JSON-Format',
    description: '查詢 Anime1.me 提供的 JSON格式 動漫資訊',
    stargazers_count: 1, forks_count: 0,
    language: 'Python',
    updated_at: '2023-11-05T00:00:00Z',
    langs: { Python: 100 }
  },
  {
    full_name: 'AixLnyt/Pixiv',
    html_url: 'https://github.com/AixLnyt/Pixiv',
    description: '利用爬蟲爬取Pixiv插畫(2023)',
    stargazers_count: 16, forks_count: 0,
    language: 'Python',
    updated_at: '2023-01-01T00:00:00Z',
    langs: { Python: 100 }
  },
  {
    full_name: 'xuelin123yt/Sound-Interaction-App',
    html_url: 'https://github.com/xuelin123yt/Sound-Interaction-App',
    description: '專為心智障礙孩童設計的音樂互動 App',
    stargazers_count: 1, forks_count: 0,
    language: 'Kotlin',
    updated_at: '2026-01-08T00:00:00Z',
    langs: { Kotlin: 98.6, 'C++': 1.4 }
  },
  {
    full_name: 'xuelin123yt/Campus',
    html_url: 'https://github.com/xuelin123yt/Campus',
    description: '挺好競賽',
    stargazers_count: 0, forks_count: 0,
    language: 'Python',
    updated_at: '2026-04-14T00:00:00Z',
    langs: { Python: 100 }
  },
];

/* 抓單一 repo 資訊 + languages */
async function fetchRepo(owner, repo) {
  const [repoRes, langRes] = await Promise.all([
    fetch(`https://api.github.com/repos/${owner}/${repo}`),
    fetch(`https://api.github.com/repos/${owner}/${repo}/languages`),
  ]);
  if (!repoRes.ok) throw new Error(`${owner}/${repo} not found`);
  const data  = await repoRes.json();
  const langs = langRes.ok ? await langRes.json() : {};
  return { ...data, langs };
}

/* 主入口：嘗試 API，失敗則 fallback */
async function fetchAllProjects() {
  try {
    const results = await Promise.all(
      REPO_WHITELIST.map(([owner, repo]) => fetchRepo(owner, repo))
    );
    return results;
  } catch (err) {
    console.warn('GitHub API 失敗，使用靜態備援資料', err);
    return null; // 觸發 fallback
  }
}

/* ── 卡片 3D TILT（統一函式，供所有卡片使用） ── */
function applyTilt(card) {
  if (card.dataset.tiltBound) return;
  card.dataset.tiltBound = '1';
  card.classList.add('tilt-card');
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const x  = e.clientX - r.left - r.width  / 2;
    const y  = e.clientY - r.top  - r.height / 2;
    const rx = (-y / r.height * 8).toFixed(2);
    const ry = ( x / r.width  * 8).toFixed(2);
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
}

function applyTiltToContainer(container) {
  container.querySelectorAll('.project-card').forEach(applyTilt);
}

/* ── 語言 Bar / Dots ── */
function buildLangBar(langs) {
  const total = Object.values(langs).reduce((a, b) => a + b, 0);
  if (!total) return '';
  return '<div class="project-lang-bar">' + Object.entries(langs).map(([l, b]) =>
    `<div class="lang-seg" style="flex:${((b/total)*100).toFixed(1)};background:${getLangColor(l)}" title="${l}"></div>`
  ).join('') + '</div>';
}
function buildLangDots(langs) {
  const total = Object.values(langs).reduce((a, b) => a + b, 0);
  if (!total) return '';
  return Object.entries(langs).slice(0, 5).map(([l, b]) =>
    `<div class="lang-dot"><span class="lang-color" style="background:${getLangColor(l)}"></span><span>${l}</span><span class="lang-pct">${((b/total)*100).toFixed(1)}%</span></div>`
  ).join('');
}

function buildCard(data, index) {
  const langs = data.langs || {};
  const dots  = buildLangDots(langs);
  const updatedLabel = currentLang === 'zh' ? '更新：' : 'Updated: ';
  const noDesc       = currentLang === 'zh' ? '暫無描述' : 'No description';
  return `
  <div class="project-card reveal" style="animation-delay:${index*.1}s;cursor:pointer;" onclick="window.open('${data.html_url}','_blank')">
    <div class="project-card-top">
      <span class="project-name-link">${data.full_name}</span>
      <a href="${data.html_url}" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="font-size:.7rem;font-family:var(--font-mono);color:var(--accent);text-decoration:none;white-space:nowrap;">GitHub ↗</a>
    </div>
    <p class="project-desc">${data.description || noDesc}</p>
    ${buildLangBar(langs)}
    <div class="project-stats">
      <div class="project-stat"><span class="star-icon">★</span>${data.stargazers_count ?? 0}</div>
      <div class="project-stat"><span class="fork-icon">⑂</span>${data.forks_count ?? 0}</div>
      ${data.language ? `<div class="project-stat" style="color:${getLangColor(data.language)}">● ${data.language}</div>` : ''}
      <div class="project-stat" style="margin-left:auto;font-size:.65rem;">${updatedLabel}${new Date(data.updated_at).toLocaleDateString(currentLang === 'zh' ? 'zh-TW' : 'en-US')}</div>
    </div>
    ${dots ? `<div class="project-langs">${dots}</div>` : ''}
  </div>`;
}

/* 快取抓到的資料，避免語言切換時重複請求 */
let cachedProjects = null;

async function loadProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  // 若尚未抓過，先顯示 skeleton 再請求
  if (!cachedProjects) {
    grid.innerHTML = `
      <div class="project-skeleton"></div>
      <div class="project-skeleton"></div>
      <div class="project-skeleton"></div>
      <div class="project-skeleton"></div>`;

    const apiData = await fetchAllProjects();
    cachedProjects = apiData || FALLBACK_PROJECTS;
  }

  // 渲染卡片
  grid.innerHTML = cachedProjects.map((p, i) => buildCard(p, i)).join('');

  // 綁定觀察器 & tilt
  grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  grid.querySelectorAll('.project-card').forEach(el => barObserver.observe(el));
  applyTiltToContainer(grid);

  // cursor-hover 更新
  grid.querySelectorAll('.project-card').forEach(el => {
    el.addEventListener('mouseenter', () => body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => body.classList.remove('cursor-hover'));
  });
}

/* ── NAV SECTION HIGHLIGHT ── */
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) document.querySelectorAll('.nav-links a').forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + e.target.id ? 'var(--accent)' : '';
    });
  });
}, { threshold: 0.4 });
document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

/* ── PARALLAX GRID ── */
const bgGrid = document.querySelector('.hero-bg-grid');
window.addEventListener('scroll', () => {
  if (bgGrid) bgGrid.style.transform = `translateY(${window.scrollY * .12}px)`;
});

/* ── CHART.JS RADAR — theme-aware rebuild ── */
function getChartColors() {
  const light = body.classList.contains('light');
  return {
    text:  light ? '#0a0a1a' : '#e8eaf6',
    muted: light ? '#5a6080' : '#6b7a9e',
    grid:  light ? 'rgba(8,145,178,.15)' : 'rgba(110,231,247,.1)',
  };
}

function buildCharts() {
  if (typeof Chart === 'undefined') return;
  const c = getChartColors();
  const isEn = currentLang === 'en';

  function makeRadar(id, labels, data, color) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;
    return new Chart(canvas, {
      type: 'radar',
      data: {
        labels,
        datasets: [{ data, label: '', backgroundColor: color + '22', borderColor: color, borderWidth: 2, pointBackgroundColor: color, pointRadius: 4, pointHoverRadius: 6 }]
      },
      options: {
        responsive: true,
        animation: { duration: 800 },
        scales: {
          r: {
            ticks:       { color: c.muted, font: { size: 10 }, backdropColor: 'transparent', stepSize: 20 },
            pointLabels: { color: c.text,  font: { size: 11 } },
            grid:        { color: c.grid },
            angleLines:  { color: c.grid },
          }
        },
        plugins: { legend: { display: false } }
      }
    });
  }

  const skillLabels = isEn
    ? ['HTML/CSS', 'JavaScript', 'Python', 'SQL', 'Git', 'React (learning)']
    : ['HTML/CSS', 'JavaScript', 'Python', 'SQL', 'Git', 'React（學習中）'];

  const ucanLabels = isEn
    ? ['IT', 'Science/Tech/Eng/Math', 'Law & Safety', 'Architecture', 'Marketing', 'Arts & Media']
    : ['資訊科技', '科學技術工程', '司法法律', '建築營造', '行銷銷售', '藝文影音'];

  window._charts = [
    makeRadar('skillRadar', skillLabels, [80, 65, 75, 60, 70, 30], '#6ee7f7'),
    makeRadar('ucanRadar',  ucanLabels,  [38, 35, 21, 12, 17, 16], '#a78bfa'),
  ].filter(Boolean);
}

function rebuildCharts() {
  if (window._charts) window._charts.forEach(c => { if (c) c.destroy(); });
  window._charts = [];
  setTimeout(buildCharts, 50);
}

window.addEventListener('load', buildCharts);

/* ════════════════════════════════════════
   LOADING SCREEN
════════════════════════════════════════ */
(function () {
  const screen  = document.getElementById('loadingScreen');
  const textEl  = document.getElementById('loadText');
  const barEl   = document.getElementById('loadBar');
  if (!screen) return;

  const lines = [
    'LOADING PROFILE...',
    'FETCHING GITHUB DATA...',
    'BUILDING CHARTS...',
    'READY.',
  ];
  let i = 0;
  function nextLine() {
    if (!textEl || !barEl) return;
    textEl.textContent = lines[i] || 'READY.';
    barEl.style.width  = ((i + 1) / lines.length * 100) + '%';
    i++;
    if (i < lines.length) setTimeout(nextLine, 450);
    else setTimeout(() => screen.classList.add('done'), 500);
  }
  setTimeout(nextLine, 100);
})();

/* ── 3D TILT — 靜態卡片（非專案）── */
document.querySelectorAll('.ucan-card, .job-card').forEach(applyTilt);

/* ── SALARY BAR ANIMATION ── */
const salaryObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.salary-fill[data-pct]').forEach(bar => {
      if (animatedSet.has(bar)) return;
      animatedSet.add(bar);
      setTimeout(() => { bar.style.width = bar.dataset.pct + '%'; }, 250);
    });
    salaryObserver.unobserve(entry.target);
  });
}, { threshold: 0.2 });

document.querySelectorAll('.salary-card, .salary-card-wide').forEach(el => salaryObserver.observe(el));

/* ════════════════════════════════════════
   LANGUAGE TOGGLE — FULL BILINGUAL
════════════════════════════════════════ */
let currentLang = 'zh';
const langBtn = document.getElementById('langBtn');

function applyLang(lang) {
  document.querySelectorAll('[data-zh][data-en]').forEach(el => {
    el.textContent = lang === 'zh' ? el.dataset.zh : el.dataset.en;
  });

  const navLogo = document.querySelector('.nav-logo');
  if (navLogo) navLogo.textContent = lang === 'zh' ? '王奕翔' : 'WANG YI-SIANG';

  const glitch = document.querySelector('.glitch');
  if (glitch) {
    const txt = lang === 'zh' ? '資訊管理學系' : 'Management Information Systems';
    glitch.textContent = txt;
    glitch.dataset.text = txt;
  }

  const heroNameEl = document.querySelector('.hero-name');
  if (heroNameEl) {
    if (lang === 'en') {
      heroNameEl.innerHTML = `<span class="char-reveal" style="font-size:clamp(2.2rem,5.5vw,5rem);letter-spacing:.04em">WANG YI-SIANG</span>`;
    } else {
      heroNameEl.innerHTML = `
        <span class="char-reveal">王</span>
        <span class="char-reveal" style="animation-delay:.09s">奕</span>
        <span class="char-reveal" style="animation-delay:.18s">翔</span>`;
    }
  }

  const bioName = document.querySelector('.bio-avatar-name');
  if (bioName) bioName.textContent = lang === 'zh' ? '王奕翔' : 'Wang Yi-Siang';
  const bioRole = document.querySelector('.bio-avatar-role');
  if (bioRole) bioRole.textContent = lang === 'zh' ? '全端 / MIS 工程師' : 'Full-Stack / MIS Engineer';

  const footerMain = document.querySelector('.footer > p:first-child');
  if (footerMain) footerMain.textContent = lang === 'zh'
    ? '王奕翔 · 靜宜大學 資訊管理學系 · 411312121'
    : 'Wang Yi-Siang · Providence University · MIS · 411312121';

  const projDesc = document.querySelector('#projects .section-desc');
  if (projDesc) projDesc.textContent = lang === 'zh' ? 'GitHub 即時資料' : 'Live GitHub data';

  const scrollSpan = document.querySelector('.scroll-hint > span');
  if (scrollSpan) scrollSpan.textContent = 'Scroll';

  rebuildCharts();

  // 語言切換只重新渲染卡片文字，資料沿用快取
  loadProjects();

  if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中';
}

langBtn?.addEventListener('click', () => {
  currentLang = currentLang === 'zh' ? 'en' : 'zh';
  applyLang(currentLang);
});

/* ── 初始載入專案卡片 ── */
loadProjects();

/* ── SECTION PAGE TRANSITIONS ── */
const transObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in');
  });
}, { threshold: 0.05 });

document.querySelectorAll('section').forEach(s => {
  s.classList.add('section-fade');
  transObs.observe(s);
});