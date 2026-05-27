// ============ 3 种核心契约（每种对应一种用户秒识别的关系） ============
const PACTS = [
  {
    id: 1,
    name: 'Mirror Souls',
    subtitle: 'We Share a Brain',
    sigil: '◐◑',
    sigilSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="22" cy="32" r="14"/>
      <circle cx="42" cy="32" r="14"/>
      <circle cx="32" cy="32" r="1.5" fill="currentColor" stroke="none"/>
    </svg>`,
    accent: '#f4d490',
    tagline: 'Same brain, different bodies.',
    bestFor: 'You two think alike. Same major, same playlists, you finish each other\'s sentences.',
    oath: '"What you think, I think first. What I forget, you remind me of."',
    bonded: "You and them — you share a brain. You finish each other's sentences before they begin. When one of you opens a book tonight, the other will swear they felt the page turn. This is not coincidence. This is twin-soul calibration. Sit with the same chapter at the same hour. Watch what happens.",
    broken: "The mirror went quiet. You stopped reflecting back. Reset the loop tonight: text them the most random thought you had today — the more unimportant, the better. Mirror souls don't break in big fights. They fade in small silences."
  },
  {
    id: 2,
    name: 'The Anchor',
    subtitle: 'They Keep Me Sane',
    sigil: '⚓',
    sigilSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="32" cy="14" r="4.5"/>
      <line x1="32" y1="18.5" x2="32" y2="50"/>
      <line x1="23" y1="26" x2="41" y2="26"/>
      <path d="M 14 42 Q 32 60 50 42"/>
      <line x1="14" y1="42" x2="11" y2="38"/>
      <line x1="50" y1="42" x2="53" y2="38"/>
    </svg>`,
    accent: '#c8d4f0',
    tagline: 'When you spiral, they hold the floor.',
    bestFor: 'One of you breaks down at 2am. The other one talks them off the ledge — every time.',
    oath: '"When you spiral, I am the floor. When I drown, you are my breath."',
    bonded: "One of you is the steady one. One of you is the storm. (You both know which one you are.) This pact says: the storm is allowed to be a storm, because the floor is always there. Tonight the storm-one studies for the floor-one's sake. The floor-one studies because they finally can.",
    broken: "You let them drift while you weren't looking — or you drifted yourself, and they couldn't hold you. Anchors don't snap. They just need to be lowered again. Send them a single sentence tonight, not asking anything: just 'I'm here. I'm still your floor.'"
  },
  {
    id: 3,
    name: 'The Lighthouse',
    subtitle: 'Different Timezones, Same Soul',
    sigil: '✦',
    sigilSvg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
      <polygon points="32,10 38,32 32,54 26,32" fill="currentColor" stroke="none" opacity="0.35"/>
      <circle cx="32" cy="32" r="5" fill="currentColor" stroke="none"/>
      <line x1="6" y1="32" x2="18" y2="32"/>
      <line x1="46" y1="32" x2="58" y2="32"/>
      <line x1="13" y1="13" x2="21" y2="21"/>
      <line x1="51" y1="13" x2="43" y2="21"/>
      <line x1="13" y1="51" x2="21" y2="43"/>
      <line x1="51" y1="51" x2="43" y2="43"/>
    </svg>`,
    accent: '#e8a890',
    tagline: 'Same hour, different windows.',
    bestFor: 'You\'re far apart — different cities, different timezones. You study at the same hour anyway.',
    oath: '"When you cannot see me, study at our hour. I will be the light at your window."',
    bonded: "You are far. Different cities, different time zones, lives that don't share weekends. But you are the one they think of at 11pm. And they are the one you think of at 11pm in your city. Study at the same hour tonight — your local 11pm — and the distance gets thinner. The lighthouse only needs to know it's still being looked at.",
    broken: "The signal went weak. Maybe you stopped looking at the same window. Maybe they did. To relight: send proof of life. A single page of what you read tonight. A timestamp. A single 'I'm still here.' That's all the lighthouse ever asked for."
  }
];

// ============ Study View 题库（复用 Tarot）============
const QUESTIONS = [
  { subject: '📐 Math', question: 'If a polynomial f(x) is divided by (x − 2) and the remainder is 5, what is f(2)?', options: ['0', '2', '5', 'Undefined'], answer: 2, explanation: 'By the Remainder Theorem, when f(x) is divided by (x − a), the remainder equals f(a). So f(2) = 5.' },
  { subject: '🧪 Chemistry', question: 'Which element has the atomic number 17?', options: ['Oxygen', 'Sulfur', 'Chlorine', 'Argon'], answer: 2, explanation: 'Chlorine (Cl) has 17 protons in its nucleus, giving it atomic number 17.' },
  { subject: '📚 Literature', question: 'Who wrote the novel "The Catcher in the Rye"?', options: ['F. Scott Fitzgerald', 'J. D. Salinger', 'Ernest Hemingway', 'Jack Kerouac'], answer: 1, explanation: 'J. D. Salinger published "The Catcher in the Rye" in 1951.' },
  { subject: '🧬 Biology', question: 'Which organelle is known as the "powerhouse of the cell"?', options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Golgi apparatus'], answer: 2, explanation: 'Mitochondria generate most of the cell\'s ATP through cellular respiration.' },
  { subject: '🏛 History', question: 'In which year did World War II end in Europe?', options: ['1943', '1944', '1945', '1946'], answer: 2, explanation: 'V-E Day was May 8, 1945.' },
  { subject: '⚛️ Physics', question: 'What is the SI unit of electric resistance?', options: ['Volt (V)', 'Ampere (A)', 'Ohm (Ω)', 'Watt (W)'], answer: 2, explanation: 'The ohm (Ω) is the SI unit of resistance, named after Georg Ohm.' },
  { subject: '📐 Math', question: 'What is ∫ 2x dx?', options: ['2 + C', 'x² + C', '2x² + C', 'x²/2 + C'], answer: 1, explanation: 'Using the power rule: ∫ 2x dx = x² + C.' },
  { subject: '🧠 Psychology', question: 'Who developed the theory of psychoanalysis?', options: ['Carl Jung', 'B. F. Skinner', 'Sigmund Freud', 'William James'], answer: 2, explanation: 'Sigmund Freud founded psychoanalysis in the late 19th century.' }
];

// ============ Preset 名字组合（demo toolbar） ============
const NAME_PRESETS = {
  emma: { self: 'Emma', other: 'Lily' },
  jake: { self: 'Sarah', other: 'Jake' },
  ghost: { self: '____', other: '______' },
  custom: { self: 'Mira', other: 'Theo' }
};

// ============ State ============
const state = {
  currentView: 'home',
  selectedPactIdx: 0,
  forcedPactIdx: null,
  nameSelf: '',
  nameOther: '',
  statusState: 'bonded',
  signatureStrokeLength: 0,
  crystalProgress: 4,
  oracleIdx: 0
};

const FAN_SIZE = 3;

// ============ View 路由 ============
function showView(viewName) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + viewName);
  if (target) {
    target.classList.add('active');
    state.currentView = viewName;
    onEnterView(viewName);
  }
}

function onEnterView(viewName) {
  const debug = isDebugMode();
  if (viewName === 'choose') {
    setTimeout(renderCardFan, 50);
  } else if (viewName === 'naming') {
    renderNaming();
  } else if (viewName === 'sealing') {
    renderSealing();
    if (!debug) setTimeout(() => showView('pact'), 3200);
  } else if (viewName === 'pact') {
    renderPact();
  } else if (viewName === 'study') {
    renderStudyHub();
  } else if (viewName === 'ai-study') {
    renderStudyCorner();
    renderStudyQuestion();
  } else if (viewName === 'diary') {
    renderDiary();
  } else if (viewName === 'oracle') {
    renderOracle();
  } else if (viewName === 'lockscreen') {
    renderLockscreen();
  } else if (viewName === 'status') {
    renderStatus();
  } else if (viewName === 'entry') {
    if (!debug) setTimeout(() => showView('choose'), 2200);
  }
}

// ============ Card Fan: 7 pact 牌摊开 ============
function renderCardFan() {
  const fan = document.getElementById('card-fan');
  fan.innerHTML = '';
  const total = FAN_SIZE;
  const cardSpacing = 300;
  const cardWidth = 270;

  for (let i = 0; i < total; i++) {
    const pact = PACTS[i];
    const cardEl = document.createElement('div');
    cardEl.className = 'fan-card fan-card-large';
    cardEl.dataset.fanIdx = i;
    const xFromCenter = (i - (total - 1) / 2) * cardSpacing;
    const yOffset = (i === 1) ? -14 : 8;
    const transform = `translateX(${xFromCenter - cardWidth / 2}px) translateY(${yOffset}px)`;
    cardEl.style.transform = transform;
    cardEl.style.setProperty('--base-transform', transform);
    cardEl.style.setProperty('--accent', pact.accent || '#5ea8b8');
    cardEl.style.zIndex = total - Math.abs(i - (total - 1) / 2);

    cardEl.innerHTML = `
      <div class="fan-card-inner">
        <div class="fan-card-sigil-wrap">${pact.sigilSvg || `<span class="fan-card-sigil">${pact.sigil}</span>`}</div>
        <div class="fan-card-name">${pact.name.toUpperCase()}</div>
        <div class="fan-card-tagline">${pact.tagline || pact.subtitle}</div>
        <div class="fan-card-divider"></div>
        <div class="fan-card-bestfor-label">— if this is you —</div>
        <div class="fan-card-bestfor">${pact.bestFor || pact.subtitle}</div>
        <div class="fan-card-oath">${pact.oath}</div>
      </div>
    `;

    cardEl.addEventListener('click', () => onPactSelect(i));
    fan.appendChild(cardEl);
  }
}

function onPactSelect(fanIdx) {
  let pactIdx;
  if (state.forcedPactIdx !== null && state.forcedPactIdx !== undefined) {
    pactIdx = state.forcedPactIdx;
  } else {
    pactIdx = fanIdx;
  }
  state.selectedPactIdx = pactIdx;

  document.querySelectorAll('.fan-card').forEach((el, i) => {
    if (i !== fanIdx) {
      el.classList.add('fading');
    } else {
      el.classList.add('flying');
    }
  });

  const chooseView = document.getElementById('view-choose');
  // 550ms 时 choose view 开始 fade-out（同步卡片飞起后期）
  setTimeout(() => chooseView && chooseView.classList.add('view-leaving'), 550);

  // 900ms 时切换：choose 已 opacity 0，naming 立刻 active 并 fade-in
  setTimeout(() => {
    if (chooseView) chooseView.classList.remove('view-leaving');
    showView('naming');
    const namingView = document.getElementById('view-naming');
    if (namingView) {
      namingView.classList.add('view-entering');
      setTimeout(() => namingView.classList.remove('view-entering'), 600);
    }
  }, 900);
}

// ============ Naming Ritual ============
function renderNaming() {
  const pact = PACTS[state.selectedPactIdx];
  document.getElementById('naming-pact-name').textContent = '"' + pact.name + '"';
  document.getElementById('naming-sigil').textContent = pact.sigil;
  document.getElementById('naming-title').textContent = pact.name;
  document.getElementById('naming-oath').textContent = pact.oath;

  const inSelf = document.getElementById('input-name-self');
  const inOther = document.getElementById('input-name-other');
  inSelf.value = state.nameSelf || '';
  inOther.value = state.nameOther || '';
  setTimeout(() => {
    initSignatureCanvas();
    clearSignature();
    updateSealButton();
  }, 80);
}

function updateSealButton() {
  const inSelf = document.getElementById('input-name-self');
  const inOther = document.getElementById('input-name-other');
  const btn = document.getElementById('seal-btn');
  if (!inSelf || !btn) return;
  state.nameSelf = inSelf.value.trim();
  state.nameOther = inOther.value.trim();
  const hasNames = !!(state.nameSelf && state.nameOther);
  const hasSig = state.signatureStrokeLength > 80;
  btn.disabled = !(hasNames && hasSig);

  const hint = document.getElementById('signature-hint');
  const wrap = document.querySelector('.signature-wrap');
  if (hint) {
    hint.classList.remove('ready');
    if (!hasNames) {
      hint.textContent = 'First name both souls above.';
    } else if (!hasSig) {
      hint.textContent = 'Now sign with your finger or mouse — drag like signing with a quill.';
    } else {
      hint.textContent = '✓ Signature received. Press Solvi\'s paw to seal.';
      hint.classList.add('ready');
    }
  }
  if (wrap) wrap.classList.toggle('has-stroke', hasSig);
}

// ============ Signature Canvas (hand-gesture 签名) ============
let _signatureInitialized = false;
function initSignatureCanvas() {
  const canvas = document.getElementById('signature-canvas');
  if (!canvas) return;
  // 适配 retina + resize
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(rect.width * dpr);
  canvas.height = Math.floor(rect.height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  if (_signatureInitialized) return;
  _signatureInitialized = true;

  let drawing = false;
  let lastX = 0, lastY = 0;
  let pendingX = 0, pendingY = 0;
  let pendingFrame = false;

  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    const src = e.touches ? e.touches[0] : e;
    return { x: src.clientX - r.left, y: src.clientY - r.top };
  }

  function flush() {
    pendingFrame = false;
    if (!drawing) return;
    const ctx = canvas.getContext('2d');
    // 极简笔触 — 无 shadowBlur（最贵的 canvas op）
    ctx.strokeStyle = '#7a2a40';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(pendingX, pendingY);
    ctx.stroke();
    const dist = Math.hypot(pendingX - lastX, pendingY - lastY);
    state.signatureStrokeLength += dist;
    lastX = pendingX; lastY = pendingY;
    if (state.signatureStrokeLength > 80 && !state.sigButtonEnabled) {
      state.sigButtonEnabled = true;
      updateSealButton();
    }
  }

  function startDraw(e) {
    e.preventDefault();
    drawing = true;
    const p = getPos(e);
    lastX = p.x; lastY = p.y;
  }
  function draw(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = getPos(e);
    pendingX = p.x; pendingY = p.y;
    if (!pendingFrame) {
      pendingFrame = true;
      requestAnimationFrame(flush);
    }
  }
  function endDraw() {
    drawing = false;
    updateSealButton();
  }

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', draw);
  window.addEventListener('mouseup', endDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', draw, { passive: false });
  canvas.addEventListener('touchend', endDraw);

  // Clear 按钮
  const clearBtn = document.querySelector('.signature-clear');
  if (clearBtn) clearBtn.addEventListener('click', clearSignature);
}

function clearSignature() {
  const canvas = document.getElementById('signature-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const dpr = window.devicePixelRatio || 1;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  state.signatureStrokeLength = 0;
  state.sigButtonEnabled = false;
  updateSealButton();
}

// Demo: 生成一个假签名（让大使演示时一键带签名）
function autoSignDemo() {
  const canvas = document.getElementById('signature-canvas');
  if (!canvas) return;
  initSignatureCanvas();
  clearSignature();
  const ctx = canvas.getContext('2d');
  const rect = canvas.getBoundingClientRect();
  const w = rect.width, h = rect.height;
  // 模拟一个文学化的签名 sweep
  ctx.strokeStyle = '#7a2a40';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(232, 168, 144, 0.55)';
  ctx.shadowBlur = 3;
  ctx.beginPath();
  const cy = h * 0.65;
  ctx.moveTo(w * 0.18, cy);
  ctx.bezierCurveTo(w * 0.28, cy - 22, w * 0.36, cy + 18, w * 0.42, cy - 6);
  ctx.bezierCurveTo(w * 0.50, cy - 26, w * 0.56, cy + 14, w * 0.64, cy - 4);
  ctx.bezierCurveTo(w * 0.72, cy - 18, w * 0.80, cy + 12, w * 0.86, cy - 8);
  ctx.stroke();
  // 下方一点修饰
  ctx.beginPath();
  ctx.moveTo(w * 0.22, cy + 10);
  ctx.lineTo(w * 0.80, cy + 10);
  ctx.lineWidth = 1.4;
  ctx.stroke();
  state.signatureStrokeLength = 500;
  updateSealButton();
}

// ============ Sealing — 魔法阵结契动画 ============
function renderSealing() {
  const pact = PACTS[state.selectedPactIdx];
  document.getElementById('sealing-name-self').textContent = (state.nameSelf || 'YOU').toUpperCase();
  document.getElementById('sealing-name-other').textContent = (state.nameOther || 'THEM').toUpperCase();
  document.getElementById('sealing-sigil').textContent = pact.sigil;

  // 重启全部关键动画（魔法阵爆发 + 全屏闪光 + 4 角爪印 + caption fade-in）
  const restartIds = ['magic-circle', 'sealing-flash', 'sealing-caption'];
  restartIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  });
  document.querySelectorAll('#view-sealing .mc-paw').forEach(p => {
    p.style.animation = 'none';
    void p.offsetWidth;
    p.style.animation = '';
  });
}

// ============ Pact Document ============
function renderPact() {
  const pact = PACTS[state.selectedPactIdx];
  document.getElementById('pact-doc-sigil').textContent = pact.sigil;
  document.getElementById('pact-doc-title').textContent = 'The Pact of ' + pact.name;
  document.getElementById('pact-doc-subtitle').textContent = pact.subtitle;
  document.getElementById('pact-doc-name-self').textContent = state.nameSelf || 'You';
  document.getElementById('pact-doc-name-other').textContent = state.nameOther || 'Them';
  document.getElementById('pact-doc-body').textContent = pact.bonded;
  const waxSigil = document.getElementById('pact-doc-wax-sigil');
  if (waxSigil) waxSigil.textContent = pact.sigil;

  const today = new Date();
  const day = today.getDate();
  const month = today.toLocaleDateString('en-US', { month: 'long' });
  const year = today.getFullYear();
  const ordinal = ord(day);
  document.getElementById('pact-doc-date').textContent =
    `— forged this ${day}${ordinal} of ${month}, ${year} —`;

  document.getElementById('crystal-progress-text').textContent = '3 / 10';
  document.getElementById('crystal-fill').style.width = '30%';
}

function ord(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}

// ============ Pact Studio Hub ============
function renderStudyHub() {
  const pact = PACTS[state.selectedPactIdx];
  const elName = document.getElementById('hub-pact-name');
  const elSub = document.getElementById('hub-pact-sub');
  if (elName) elName.textContent = pact.name;
  if (elSub) elSub.textContent = pact.subtitle;
  const nameSelfEl = document.getElementById('hub-name-self');
  const nameOtherEl = document.getElementById('hub-name-other');
  if (nameSelfEl) nameSelfEl.textContent = (state.nameSelf || 'YOU').toUpperCase();
  if (nameOtherEl) nameOtherEl.textContent = (state.nameOther || 'EMMA').toUpperCase();
  const sigilWrap = document.getElementById('hub-sigil-wrap');
  if (sigilWrap) sigilWrap.innerHTML = pact.sigilSvg || pact.sigil;
  const crystal = state.crystalProgress || 4;
  const total = 10;
  const fill = document.getElementById('hub-progress-fill');
  if (fill) fill.style.width = (crystal / total * 100) + '%';
  const crystalText = document.getElementById('hub-crystal-text');
  if (crystalText) crystalText.textContent = `${crystal} / ${total}`;
}

// ============ Pact Diary ============
const DIARY_ENTRIES = [
  { author: 'other', text: "i don't know why but i opened the book at exactly 11pm last night, like the pact was tugging me", meta: '2 days ago · paw on parchment' },
  { author: 'self',  text: "me too. except mine was 8pm because of the timezone thing. but felt like the same hour somehow", meta: 'yesterday · paw on parchment' },
  { author: 'other', text: "i looked up from chapter 4 and just thought of you. that's weird right", meta: 'yesterday · paw on parchment' },
  { author: 'self',  text: "not weird. that's the pact", meta: 'today · paw on parchment' },
  { author: 'other', text: "i'm scared i'll forget to show up tomorrow and break it", meta: 'today · paw on parchment' },
  { author: 'self',  text: "so we won't. set an alarm. 11pm. i'll be there", meta: 'just now · paw on parchment' }
];
function renderDiary() {
  const nameSelf = state.nameSelf || 'You';
  const nameOther = state.nameOther || 'Them';
  ['diary-name-self'].forEach(id => { const e = document.getElementById(id); if (e) e.textContent = nameSelf; });
  ['diary-name-other', 'diary-compose-name'].forEach(id => { const e = document.getElementById(id); if (e) e.textContent = nameOther; });
  const timeline = document.getElementById('diary-timeline');
  if (!timeline) return;
  timeline.innerHTML = '';
  DIARY_ENTRIES.forEach((entry, i) => {
    const div = document.createElement('div');
    div.className = `diary-entry entry-${entry.author}`;
    div.style.animationDelay = (i * 0.12) + 's';
    const author = entry.author === 'self' ? nameSelf : nameOther;
    div.innerHTML = `
      <div class="diary-letter">
        <div class="diary-letter-author">— ${author} wrote —</div>
        <div class="diary-letter-body">${entry.text}</div>
        <div class="diary-letter-meta">sealed ${entry.meta}</div>
        <svg class="diary-letter-paw" viewBox="0 0 32 32" fill="currentColor">
          <ellipse cx="16" cy="22" rx="9" ry="6.5"/>
          <circle cx="9" cy="12" r="3"/>
          <circle cx="16" cy="9" r="3.2"/>
          <circle cx="23" cy="12" r="3"/>
        </svg>
      </div>
    `;
    timeline.appendChild(div);
  });
  const textarea = document.getElementById('diary-textarea');
  const charcount = document.getElementById('diary-charcount');
  if (textarea && charcount && !textarea.dataset.bound) {
    textarea.dataset.bound = '1';
    textarea.addEventListener('input', () => { charcount.textContent = textarea.value.length; });
  }
}

// ============ Solvi Oracle (12 条神秘观察) ============
const ORACLE_NOTES = [
  { date: 'today, after dusk',     text: '"I saw Mira pause on page 78. Theo, what page were you on?"' },
  { date: 'yesterday, 11:47pm',    text: '"The pact grew by 1.5 crystals today. That\'s slow. One of you is studying for both."' },
  { date: '2 nights ago',          text: '"Mira lit a candle before opening her book. The pact felt that. Theo, what did you do tonight?"' },
  { date: '3 nights ago',          text: '"You both opened the same chapter within 4 minutes of each other. I don\'t call that coincidence."' },
  { date: '4 nights ago',          text: '"The crystal didn\'t move tonight. Did anyone reach for their book? I won\'t tell."' },
  { date: '5 nights ago',          text: '"Theo studied 47 minutes longer than usual. Mira, your half pulled the weight tonight. Both halves counted."' },
  { date: 'last week',             text: '"The bond hummed at 11:11pm. Both of you noticed. Neither of you spoke. I noticed too."' },
  { date: 'last week',             text: '"Mira closed her book early. Theo kept reading. The pact felt the asymmetry. The pact forgives."' },
  { date: 'last week',             text: '"A storm passed while you both studied. The crystal grew by 2 instead of 1. Storms feed bonds."' },
  { date: '2 weeks ago',           text: '"You named each other 13 days ago. Time does not pass the same inside a sealed pact."' },
  { date: '2 weeks ago',           text: '"Nothing happened tonight. Sometimes that is also the pact speaking. Listen for it."' },
  { date: '3 weeks ago',           text: '"The first crystal formed. Whisper-thin. But it was there. I saw it form between you."' }
];
function renderOracle() {
  if (state.oracleIdx == null) state.oracleIdx = 0;
  const note = ORACLE_NOTES[state.oracleIdx];
  const dateEl = document.getElementById('oracle-date');
  const textEl = document.getElementById('oracle-text');
  const pageEl = document.getElementById('oracle-page');
  const metaEl = document.getElementById('oracle-pact-meta');
  if (dateEl) dateEl.textContent = `Solvi's note · ${note.date}`;
  if (textEl) {
    textEl.style.opacity = '0';
    setTimeout(() => { textEl.textContent = note.text; textEl.style.opacity = '1'; }, 120);
  }
  if (pageEl) pageEl.textContent = `${state.oracleIdx + 1} / ${ORACLE_NOTES.length}`;
  if (metaEl) {
    const pact = PACTS[state.selectedPactIdx];
    metaEl.textContent = `${pact.name} · sealed 3 days ago`;
  }
  const prevBtn = document.getElementById('oracle-prev');
  const nextBtn = document.getElementById('oracle-next');
  if (prevBtn) prevBtn.disabled = state.oracleIdx >= ORACLE_NOTES.length - 1;
  if (nextBtn) nextBtn.disabled = state.oracleIdx <= 0;
}

// ============ Shared Lockscreen ============
function renderLockscreen() {
  const pact = PACTS[state.selectedPactIdx];
  const nameSelf = state.nameSelf || 'You';
  const nameOther = state.nameOther || 'Them';
  ['lock-name-self', 'lock-name-self-2', 'lock-name-self-label'].forEach(id => { const e = document.getElementById(id); if (e) e.textContent = nameSelf; });
  ['lock-name-other-1', 'lock-name-other-2', 'lock-name-other-label'].forEach(id => { const e = document.getElementById(id); if (e) e.textContent = nameOther; });
  ['lock-pact-name-self', 'lock-pact-name-other'].forEach(id => { const e = document.getElementById(id); if (e) e.textContent = pact.name; });
  ['lock-sigil-self', 'lock-sigil-other'].forEach(id => { const e = document.getElementById(id); if (e) e.innerHTML = pact.sigilSvg || pact.sigil; });
  const crystal = state.crystalProgress || 4;
  const pct = (crystal / 10 * 100) + '%';
  ['lock-crystal-fill-1', 'lock-crystal-fill-2'].forEach(id => { const e = document.getElementById(id); if (e) e.style.width = pct; });
  ['lock-crystal-1', 'lock-crystal-2'].forEach(id => { const e = document.getElementById(id); if (e) e.textContent = `${crystal} / 10 crystals`; });
}

// ============ Study Corner Card ============
function renderStudyCorner() {
  const pact = PACTS[state.selectedPactIdx];
  document.getElementById('corner-sigil').textContent = pact.sigil;
  document.getElementById('corner-title').textContent = pact.name;
  document.getElementById('corner-name-self').textContent = (state.nameSelf || 'YOU').toUpperCase();
  document.getElementById('corner-name-other').textContent = (state.nameOther || 'THEM').toUpperCase();
  document.getElementById('corner-meta-self').textContent = 'studying now';
  document.getElementById('corner-meta-other').textContent = 'studying now too';
  document.getElementById('corner-crystal-fill').style.width = '40%';
  document.getElementById('corner-crystal-progress').textContent = '4 / 10';
}

// ============ Study Question 答题 ============
const studyState = { idx: 0, selected: null, answered: false };
function renderStudyQuestion() {
  const q = QUESTIONS[studyState.idx];
  document.getElementById('q-label').textContent = `Question #${studyState.idx + 1} / ${QUESTIONS.length}`;
  document.getElementById('q-subject').textContent = q.subject;
  document.getElementById('q-text').textContent = q.question;

  const optionsEl = document.getElementById('q-options');
  optionsEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const label = document.createElement('label');
    label.className = 'q-option';
    if (studyState.selected === i) label.classList.add('selected');
    if (studyState.answered) {
      if (i === q.answer) label.classList.add('correct');
      else if (studyState.selected === i) label.classList.add('incorrect');
    }
    const letter = String.fromCharCode(65 + i);
    label.innerHTML = `
      <input type="radio" name="study-q" value="${i}" ${studyState.selected === i ? 'checked' : ''}>
      <span class="option-letter">${letter}.</span>
      <span class="option-text">${opt}</span>
    `;
    label.addEventListener('click', () => {
      if (studyState.answered) return;
      studyState.selected = i;
      renderStudyQuestion();
    });
    optionsEl.appendChild(label);
  });

  const feedbackEl = document.getElementById('q-feedback');
  const btn = document.getElementById('check-btn');
  if (studyState.answered) {
    const isCorrect = studyState.selected === q.answer;
    feedbackEl.style.display = 'block';
    feedbackEl.className = 'q-feedback ' + (isCorrect ? 'correct' : 'incorrect');
    const correctLetter = String.fromCharCode(65 + q.answer);
    feedbackEl.innerHTML = `
      <div class="feedback-headline">
        ${isCorrect ? '✓ Correct!' : `✗ Not quite — the answer is ${correctLetter}.`}
      </div>
      <div class="feedback-explain">${q.explanation}</div>
    `;
    btn.textContent = studyState.idx < QUESTIONS.length - 1 ? 'Next Question →' : 'Restart Quiz ↺';
    btn.disabled = false;
  } else {
    feedbackEl.style.display = 'none';
    btn.textContent = 'Check Answer';
    btn.disabled = studyState.selected === null;
  }
}
function onStudyCheckClick() {
  if (studyState.answered) {
    studyState.idx = (studyState.idx + 1) % QUESTIONS.length;
    studyState.selected = null;
    studyState.answered = false;
  } else {
    if (studyState.selected === null) return;
    studyState.answered = true;
  }
  renderStudyQuestion();
}

// ============ Status View (3 states) ============
function renderStatus() {
  const pact = PACTS[state.selectedPactIdx];
  // 填名字 + sigil 到 3 个状态卡片
  document.getElementById('status-name-self-bonded').textContent = (state.nameSelf || 'YOU').toUpperCase();
  document.getElementById('status-name-other-bonded').textContent = (state.nameOther || 'EMMA').toUpperCase();
  document.getElementById('status-name-self-glowing').textContent = (state.nameSelf || 'YOU').toUpperCase();
  document.getElementById('status-name-other-glowing').textContent = (state.nameOther || 'EMMA').toUpperCase();
  document.getElementById('status-name-self-cracking').textContent = (state.nameSelf || 'YOU').toUpperCase();
  document.getElementById('status-name-other-cracking').textContent = (state.nameOther || 'EMMA').toUpperCase();
  document.getElementById('status-sigil-bonded').textContent = pact.sigil;
  document.getElementById('status-sigil-glowing').textContent = pact.sigil;
  document.getElementById('status-sigil-cracking').textContent = pact.sigil;
  document.getElementById('status-sub-bonded').textContent = pact.name + ' · sealed today';
  document.getElementById('status-sub-glowing').textContent = pact.name + ' · 14 nights together';
  document.getElementById('status-sub-cracking').textContent = pact.name + ' · 7 nights of silence';
  document.getElementById('status-body-cracking').innerHTML =
    `Solvi notes: <em>${pact.broken}</em>`;

  setStatusState(state.statusState);
}

function setStatusState(stateName) {
  state.statusState = stateName;
  document.querySelectorAll('.status-card').forEach(card => {
    card.style.display = card.dataset.state === stateName ? '' : 'none';
  });
  document.querySelectorAll('.status-toggle-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.statusState === stateName);
  });
}

// ============ Helpers ============
function escapeHtml(s) {
  return (s || '').replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'
  })[c]);
}

// ============ Event Bindings ============
function bindEvents() {
  // 主页入口
  document.querySelectorAll('[data-action="enter-pact"]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      showView('entry');
    });
  });

  // Naming inputs
  document.getElementById('input-name-self').addEventListener('input', updateSealButton);
  document.getElementById('input-name-other').addEventListener('input', updateSealButton);

  document.getElementById('seal-btn').addEventListener('click', () => showView('sealing'));

  // Pact → Study Hub (默认从契约书 / Hub 的 primary CTA 进入)
  document.querySelectorAll('[data-action="enter-study"]').forEach(el => {
    el.addEventListener('click', () => {
      if (state.currentView === 'study') showView('ai-study');
      else showView('study');
    });
  });

  // Hub → 3 个 sub-views
  document.querySelectorAll('[data-action="open-diary"]').forEach(el => el.addEventListener('click', () => showView('diary')));
  document.querySelectorAll('[data-action="open-oracle"]').forEach(el => el.addEventListener('click', () => showView('oracle')));
  document.querySelectorAll('[data-action="open-lockscreen"]').forEach(el => el.addEventListener('click', () => showView('lockscreen')));

  // Lockscreen 照片上传：选择文件 → FileReader → 设置 iPhone 背景 + 上传槽预览
  const bindPhotoUpload = (slotKey, ownerLabel) => {
    const input = document.getElementById('photo-input-' + slotKey);
    if (!input) return;
    input.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        // 上传槽内的圆形预览
        const previewEl = document.getElementById('photo-preview-' + slotKey);
        if (previewEl) {
          previewEl.style.backgroundImage = `url(${dataUrl})`;
        }
        // 标记 slot 有照片
        const slot = input.closest('.photo-slot');
        if (slot) slot.classList.add('has-photo');
        // 槽标签 + hint 更新
        const nameEl = document.getElementById('photo-slot-name-' + slotKey);
        const hintEl = slot && slot.querySelector('.photo-slot-hint');
        if (nameEl) nameEl.textContent = (slotKey === 'self' ? 'Your photo' : "Their photo") + ' — uploaded ✓';
        if (hintEl) hintEl.textContent = 'tap to replace';
        // 把照片粘到「对方」的 iPhone 背景：self 照片 → other 手机背景；other 照片 → self 手机背景
        // （这样每个人手机上看到的都是对方）
        const targetPhone = slotKey === 'self' ? 'other' : 'self';
        const bgEl = document.getElementById('iphone-bg-' + targetPhone);
        if (bgEl) {
          bgEl.style.backgroundImage = `url(${dataUrl})`;
          bgEl.classList.add('has-photo');
        }
      };
      reader.readAsDataURL(file);
    });
  };
  bindPhotoUpload('self', 'your selfie');
  bindPhotoUpload('other', "their photo");
  document.querySelectorAll('[data-action="back-hub"]').forEach(el => el.addEventListener('click', () => showView('study')));

  // Oracle 翻页
  document.querySelectorAll('[data-action="oracle-prev"]').forEach(el => el.addEventListener('click', () => {
    if (state.oracleIdx < ORACLE_NOTES.length - 1) { state.oracleIdx++; renderOracle(); }
  }));
  document.querySelectorAll('[data-action="oracle-next"]').forEach(el => el.addEventListener('click', () => {
    if (state.oracleIdx > 0) { state.oracleIdx--; renderOracle(); }
  }));

  // Diary 留言封印
  document.querySelectorAll('[data-action="seal-diary-note"]').forEach(el => el.addEventListener('click', () => {
    const ta = document.getElementById('diary-textarea');
    const cc = document.getElementById('diary-charcount');
    if (!ta || !ta.value.trim()) return;
    DIARY_ENTRIES.push({ author: 'self', text: ta.value.trim(), meta: 'just now · paw on parchment' });
    ta.value = '';
    if (cc) cc.textContent = '0';
    renderDiary();
    setTimeout(() => {
      const timeline = document.getElementById('diary-timeline');
      if (timeline) timeline.scrollTop = timeline.scrollHeight;
    }, 100);
  }));

  // Lockscreen actions
  document.querySelectorAll('[data-action="download-lockscreen"]').forEach(el => el.addEventListener('click', () => {
    alert('📱 Download Tip\n\nThis would generate a wallpaper image of your sigil.\nFor demo: screenshot the phone mockup with Cmd+Shift+4.');
  }));
  document.querySelectorAll('[data-action="send-lockscreen"]').forEach(el => el.addEventListener('click', () => {
    alert('✉️ Send to your bound\n\nIn the real app, this DMs the wallpaper to ' + (state.nameOther || 'them') + '.');
  }));

  // Screenshot
  document.querySelectorAll('[data-action="screenshot"]').forEach(el => {
    el.addEventListener('click', () => {
      alert('📸 Screenshot Tip\n\nMac: Cmd + Shift + 4 (drag to select)\nWindows: Win + Shift + S\n\nCapture this pact and post it.');
    });
  });

  // Study check btn
  const checkBtn = document.getElementById('check-btn');
  if (checkBtn) checkBtn.addEventListener('click', onStudyCheckClick);

  // Status toggle (in-view toggle)
  document.querySelectorAll('#view-status .status-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => setStatusState(btn.dataset.statusState));
  });

  document.querySelectorAll('[data-action="cast-blessing"]').forEach(el => {
    el.addEventListener('click', () => {
      alert('✦ The blessing is cast.\n\n(In the live version, you would write a private note to your bonded one.)');
    });
  });
  document.querySelectorAll('[data-action="restore-pact"]').forEach(el => {
    el.addEventListener('click', () => {
      setStatusState('bonded');
    });
  });

  // ============ Demo Toolbar ============
  const toggle = document.getElementById('toolbar-toggle');
  const panel = document.getElementById('toolbar-panel');
  toggle.addEventListener('click', () => panel.classList.toggle('open'));

  // Jump to screen
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', e => showView(e.currentTarget.dataset.goto));
  });

  // Pick pact
  document.getElementById('pick-pact-select').addEventListener('change', e => {
    if (e.target.value === 'random') {
      state.forcedPactIdx = null;
      state.selectedPactIdx = Math.floor(Math.random() * PACTS.length);
    } else {
      const idx = parseInt(e.target.value, 10);
      state.forcedPactIdx = idx;
      state.selectedPactIdx = idx;
    }
    rerenderCurrent();
  });

  // Name presets
  document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', e => {
      const key = e.currentTarget.dataset.preset;
      if (key === 'custom') {
        const self = prompt('Your name?', state.nameSelf || 'Mira');
        if (self === null) return;
        const other = prompt('Their name?', state.nameOther || 'Theo');
        if (other === null) return;
        state.nameSelf = self;
        state.nameOther = other;
      } else {
        const p = NAME_PRESETS[key];
        state.nameSelf = p.self;
        state.nameOther = p.other;
      }
      // Update naming inputs if visible
      const inSelf = document.getElementById('input-name-self');
      const inOther = document.getElementById('input-name-other');
      if (inSelf) inSelf.value = state.nameSelf;
      if (inOther) inOther.value = state.nameOther;
      updateSealButton();
      rerenderCurrent();
    });
  });

  // Status state buttons (toolbar)
  document.querySelectorAll('.toolbar-panel [data-status-state]').forEach(btn => {
    btn.addEventListener('click', e => {
      state.statusState = e.currentTarget.dataset.statusState;
      if (state.currentView !== 'status') {
        showView('status');
      } else {
        setStatusState(state.statusState);
      }
    });
  });

  // Auto-sign (demo for videos)
  const autoSignBtn = document.querySelector('[data-action="auto-sign"]');
  if (autoSignBtn) autoSignBtn.addEventListener('click', () => {
    if (state.currentView !== 'naming') showView('naming');
    setTimeout(autoSignDemo, 200);
  });

  // Skip sealing
  document.querySelector('[data-action="skip-sealing"]').addEventListener('click', () => {
    showView('pact');
  });

  // Random pact + names
  document.querySelector('[data-action="random-pact"]').addEventListener('click', () => {
    state.selectedPactIdx = Math.floor(Math.random() * PACTS.length);
    const presets = Object.values(NAME_PRESETS).filter(p => p.self !== '____');
    const p = presets[Math.floor(Math.random() * presets.length)];
    state.nameSelf = p.self;
    state.nameOther = p.other;
    showView('pact');
  });

  // Reset everything
  document.querySelector('[data-action="reset-all"]').addEventListener('click', () => {
    state.selectedPactIdx = 0;
    state.forcedPactIdx = null;
    state.nameSelf = '';
    state.nameOther = '';
    state.statusState = 'bonded';
    document.getElementById('pick-pact-select').value = 'random';
    studyState.idx = 0;
    studyState.selected = null;
    studyState.answered = false;
    showView('home');
  });
}

function rerenderCurrent() {
  if (state.currentView === 'naming') renderNaming();
  else if (state.currentView === 'sealing') renderSealing();
  else if (state.currentView === 'pact') renderPact();
  else if (state.currentView === 'study') renderStudyHub();
  else if (state.currentView === 'ai-study') { renderStudyCorner(); renderStudyQuestion(); }
  else if (state.currentView === 'diary') renderDiary();
  else if (state.currentView === 'oracle') renderOracle();
  else if (state.currentView === 'lockscreen') renderLockscreen();
  else if (state.currentView === 'status') renderStatus();
}

function isDebugMode() {
  return window.location.hash.length > 1;
}

// ============ Floating Gold Particles ============
function initParticles() {
  document.querySelectorAll('.gold-particles').forEach(container => {
    if (container.dataset.initialized) return;
    container.dataset.initialized = '1';
    const count = parseInt(container.dataset.particles || '6', 10);
    const types = ['', 'rose', 'moon'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'gold-particle ' + types[i % types.length];
      const left = Math.random() * 100;
      const delay = Math.random() * 20;
      const duration = 18 + Math.random() * 14;
      const size = 2 + Math.random() * 3;
      p.style.left = left + '%';
      p.style.bottom = '-10px';
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.animationDelay = delay + 's';
      p.style.animationDuration = duration + 's';
      container.appendChild(p);
    }
  });
}

// ============ Drifting Words — typewriter BOBOOO 风 ============
const DRIFT_PHRASES = [
  'soul tied to soul', 'across the veil', 'what binds us',
  'witness this bond', 'the ink remembers', 'two flames one ember',
  'between two hearts', 'spoken or unspoken', 'sworn before the moon',
  'sealed by paw and name', 'a thread of light', 'older than memory',
  'whisper it back', 'the page turns for both', 'study at our hour',
  'i am still here', 'mirror souls', 'the anchor holds',
  'lighthouse on', '11pm our hour', 'pact remembers',
  'one ember, one flame', 'do not break it', 'paw on parchment',
  'soul calibration', 'feel the page turn', 'we share a brain'
];
function initDriftingWords() {
  document.querySelectorAll('.drifting-words').forEach(container => {
    if (container.dataset.initialized) return;
    container.dataset.initialized = '1';
    const count = parseInt(container.dataset.drift || '10', 10);
    const colorClasses = ['gold', 'moon', 'rose'];
    const picked = shuffle(DRIFT_PHRASES.slice()).slice(0, count);
    picked.forEach((phrase, i) => {
      const el = document.createElement('span');
      el.className = 'drift-word';
      if (i % 4 === 0) el.classList.add('large');
      else if (i % 3 === 1) el.classList.add('small');
      const colorCls = colorClasses[i % colorClasses.length];
      if (colorCls && colorCls !== 'gold') el.classList.add(colorCls);
      el.textContent = phrase;
      const left = 4 + Math.random() * 84;
      const top = 8 + Math.random() * 80;
      const delay = -Math.random() * 14;
      const duration = 16 + Math.random() * 8;
      el.style.left = left + '%';
      el.style.top = top + '%';
      el.style.setProperty('--delay', delay + 's');
      el.style.setProperty('--duration', duration + 's');
      container.appendChild(el);
    });
  });
}
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

document.addEventListener('DOMContentLoaded', () => {
  bindEvents();
  initParticles();
  initDriftingWords();
  const raw = window.location.hash.replace('#', '');
  if (raw) {
    const [hash, queryStr] = raw.split('?');
    const params = new URLSearchParams(queryStr || window.location.search.replace('?', ''));
    const pactIdx = params.get('pact');
    const self = params.get('self');
    const other = params.get('other');
    const st = params.get('s');
    const autosign = params.get('autosign');
    if (pactIdx !== null) state.selectedPactIdx = parseInt(pactIdx, 10);
    if (self !== null) state.nameSelf = self;
    if (other !== null) state.nameOther = other;
    if (st) state.statusState = st;
    showView(hash);
    if (autosign === '1' && hash === 'naming') {
      setTimeout(autoSignDemo, 400);
    }
  }
});
