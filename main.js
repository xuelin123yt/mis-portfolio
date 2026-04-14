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
    // dot + corners follow instantly
    [cursorDot, cornerTL, cornerTR, cornerBL, cornerBR].forEach(el => {
      if (!el) return;
      el.style.left = mx + 'px';
      el.style.top  = my + 'px';
    });
  });

  // ring follows with lag
  function animRing() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  // hover expand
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

/* ── GITHUB PROJECTS ── */
const REPOS = [
  { owner: 'AixLnyt',     repo: 'Anime-JSON-Format' },
  { owner: 'AixLnyt',     repo: 'Pixiv' },
  { owner: 'xuelin123yt', repo: 'Sound-Interaction-App' },
  { owner: 'xuelin123yt', repo: 'Campus' },
];

const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  HTML: '#e34c26', CSS: '#563d7c', 'C++': '#f34b7d', C: '#555555',
  Vue: '#41b883', Java: '#b07219', Rust: '#dea584', Go: '#00ADD8',
  default: '#8b8fa8',
};
const getLangColor = l => LANG_COLORS[l] || LANG_COLORS.default;

async function fetchRepoLangs(owner, repo) {
  try { const r = await fetch(`https://api.github.com/repos/${owner}/${repo}/languages`); return r.ok ? await r.json() : {}; }
  catch { return {}; }
}
async function fetchRepo(owner, repo) {
  const r = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
  if (!r.ok) throw new Error(r.status);
  return await r.json();
}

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

function buildCard(data, langs, index) {
  const dots = buildLangDots(langs);
  return `
  <div class="project-card reveal" style="animation-delay:${index*.1}s">
    <div class="project-card-top">
      <a class="project-name-link" href="${data.html_url}" target="_blank" rel="noopener">${data.full_name}</a>
      <a href="${data.html_url}" target="_blank" rel="noopener" style="font-size:.7rem;font-family:var(--font-mono);color:var(--accent);text-decoration:none;white-space:nowrap;">GitHub ↗</a>
    </div>
    <p class="project-desc">${data.description || '暫無描述'}</p>
    ${buildLangBar(langs)}
    <div class="project-stats">
      <div class="project-stat"><span class="star-icon">★</span>${data.stargazers_count ?? 0}</div>
      <div class="project-stat"><span class="fork-icon">⑂</span>${data.forks_count ?? 0}</div>
      ${data.language ? `<div class="project-stat" style="color:${getLangColor(data.language)}">● ${data.language}</div>` : ''}
      <div class="project-stat" style="margin-left:auto;font-size:.65rem;">更新：${new Date(data.updated_at).toLocaleDateString('zh-TW')}</div>
    </div>
    ${dots ? `<div class="project-langs">${dots}</div>` : ''}
  </div>`;
}

async function loadProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  try {
    const results = await Promise.allSettled(
      REPOS.map(async ({ owner, repo }, i) => {
        const [data, langs] = await Promise.all([fetchRepo(owner, repo), fetchRepoLangs(owner, repo)]);
        return { data, langs, i };
      })
    );
    grid.innerHTML = results.map((r, i) => {
      if (r.status === 'fulfilled') return buildCard(r.value.data, r.value.langs, i);
      const { owner, repo } = REPOS[i];
      return `<div class="project-card reveal" style="animation-delay:${i*.1}s">
        <a class="project-name-link" href="https://github.com/${owner}/${repo}" target="_blank">${owner}/${repo}</a>
        <p class="project-desc" style="color:var(--red)">無法載入資料</p></div>`;
    }).join('');
    grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    grid.querySelectorAll('.project-card').forEach(el => barObserver.observe(el));
  } catch {
    grid.innerHTML = `<div class="project-error">無法載入 GitHub 資料。<a href="https://github.com/AixLnyt" target="_blank">前往 GitHub</a></div>`;
  }
}
loadProjects();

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

  window._charts = [
    makeRadar('skillRadar',
      ['HTML/CSS', 'JavaScript', 'Python', 'SQL', 'Git', 'React（學習中）'],
      [80, 65, 75, 60, 70, 30], '#6ee7f7'),
    makeRadar('ucanRadar',
      ['資訊科技', '科學技術工程', '司法法律', '建築營造', '行銷銷售', '藝文影音'],
      [38, 35, 21, 12, 17, 16], '#a78bfa'),
  ].filter(Boolean);
}

function rebuildCharts() {
  if (window._charts) window._charts.forEach(c => { if (c) c.destroy(); });
  window._charts = [];
  setTimeout(buildCharts, 50);
}

window.addEventListener('load', buildCharts);

/* ════════════════════════════════════════
   NEW FEATURES
════════════════════════════════════════ */

/* ── LOADING SCREEN ── */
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

/* ── 3D TILT CARDS ── */
document.querySelectorAll('.ucan-card, .project-card, .job-card').forEach(card => {
  card.classList.add('tilt-card');
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const x  = e.clientX - r.left - r.width  / 2;
    const y  = e.clientY - r.top  - r.height / 2;
    const rx = (-y / r.height * 8).toFixed(2);
    const ry = ( x / r.width  * 8).toFixed(2);
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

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

/* ── LANGUAGE TOGGLE ── */
let currentLang = 'zh';
const langBtn = document.getElementById('langBtn');

function applyLang(lang) {
  document.querySelectorAll('[data-zh][data-en]').forEach(el => {
    el.textContent = lang === 'zh' ? el.dataset.zh : el.dataset.en;
  });
  if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中';
}

langBtn?.addEventListener('click', () => {
  currentLang = currentLang === 'zh' ? 'en' : 'zh';
  applyLang(currentLang);
});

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