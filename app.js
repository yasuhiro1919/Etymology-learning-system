/* ============================================================
   app.js — アプリケーションロジック
   ============================================================ */

/* ── STATE ── */
let knownWords  = new Set(JSON.parse(localStorage.getItem('knownWords') || '[]'));
let currentCat  = 'all';
let fcCards     = [], fcIndex = 0, fcFlipped = false, fcKnown = 0;
let quizQuestions = [], quizIndex = 0, quizScore = 0;
let quizSettings  = { type: 'en2jp', count: 10 };

/* ============================================================
   TAB NAVIGATION
   ============================================================ */
function showTab(n) {
  document.querySelectorAll('.panel').forEach((p, i) => p.classList.toggle('active', i === n));
  document.querySelectorAll('.nav-tab').forEach((t, i) => t.classList.toggle('active', i === n));
  if (n === 5) renderProgress();
}

/* ============================================================
   UTILITY
   ============================================================ */
function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

function getAllWords() {
  return ROOTS.flatMap(r => r.words.map(w => ({ ...w, rootId: r.id, rootRoot: r.root, rootMeaning: r.meaning })));
}

function exHtml(w) {
  return w.ex
    .replace(/<w>/g, '<span class="ex-highlight">')
    .replace(/<\/w>/g, '</span>');
}

/* ============================================================
   ROOTS GRID (Tab 1)
   ============================================================ */
function renderRoots(roots) {
  const grid = document.getElementById('rootsGrid');
  grid.innerHTML = roots.map(r => `
    <div class="root-card" id="rc-${r.id}" data-cat="${r.category}">
      <div class="root-header" onclick="toggleRoot('${r.id}')">
        <div class="root-label">
          <span class="root-name">${r.root}</span>
          <span class="root-meaning">${r.meaning}（${r.en}）</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="root-count">${r.words.length}語</span>
          <span class="toggle-icon">▼</span>
        </div>
      </div>
      <div class="root-body">
        <ul class="word-list">
          ${r.words.map(w => `
            <li class="word-item">
              <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="word-en">${w.en}</span>
                  <span class="word-pos">${w.pos}</span>
                </div>
                <div class="word-jp">${w.jp}</div>
                <div class="word-analysis">[ ${w.analysis} ]</div>
                <div class="word-example">${exHtml(w)}</div>
              </div>
              <button onclick="toggleKnown('${w.en}')" id="kbtn-${w.en}" class="know-btn ${knownWords.has(w.en) ? 'known' : ''}">
                ${knownWords.has(w.en) ? '✓ 習得' : '覚えた'}
              </button>
            </li>`).join('')}
        </ul>
      </div>
    </div>`).join('');
}

function toggleRoot(id) {
  document.getElementById('rc-' + id).classList.toggle('open');
}

function filterRoots() {
  const q = document.getElementById('rootSearch').value.toLowerCase();
  const filtered = ROOTS.filter(r => {
    const catOk = currentCat === 'all' || r.category === currentCat;
    if (!q) return catOk;
    return catOk && (r.root.toLowerCase().includes(q) || r.words.some(w => w.en.includes(q) || w.jp.includes(q)));
  });
  renderRoots(filtered);
}

function filterCat(btn, cat) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentCat = cat;
  filterRoots();
}

function toggleKnown(word) {
  knownWords.has(word) ? knownWords.delete(word) : knownWords.add(word);
  localStorage.setItem('knownWords', JSON.stringify([...knownWords]));
  const btn = document.getElementById('kbtn-' + word);
  if (btn) {
    btn.classList.toggle('known', knownWords.has(word));
    btn.textContent = knownWords.has(word) ? '✓ 習得' : '覚えた';
  }
}

/* ============================================================
   PREFIXES / SUFFIXES (Tab 2)
   ============================================================ */
function renderAffixes() {
  document.getElementById('prefixGrid').innerHTML = PREFIXES.map(p => `
    <div class="affix-card">
      <div class="affix-key">${p.key}</div>
      <div class="affix-meaning">${p.meaning}</div>
      <div class="affix-examples">${p.examples.map(e => `<span class="affix-example">${e}</span>`).join('')}</div>
    </div>`).join('');

  document.getElementById('suffixGrid').innerHTML = SUFFIXES.map(s => `
    <div class="affix-card suffix">
      <div class="affix-key">${s.key}</div>
      <div class="affix-meaning">${s.meaning}</div>
      <div class="affix-examples">${s.examples.map(e => `<span class="affix-example">${e}</span>`).join('')}</div>
    </div>`).join('');

  document.getElementById('posTable').innerHTML = POS_TABLE.map((r, i) => `
    <tr style="background:${i % 2 === 0 ? 'white' : 'var(--paper)'};">
      <td class="pos-root">${r.root}</td>
      <td>${r.v || '—'}</td>
      <td>${r.n || '—'}</td>
      <td>${r.adj || '—'}</td>
      <td style="color:var(--ink-3);">${r.adv || '—'}</td>
    </tr>`).join('');
}

/* ============================================================
   FLASHCARD (Tab 3)
   ============================================================ */
function populateFcFilter() {
  const sel = document.getElementById('fcRootFilter');
  ROOTS.forEach(r => {
    const opt = document.createElement('option');
    opt.value = r.id;
    opt.textContent = `${r.root}（${r.meaning}）`;
    sel.appendChild(opt);
  });
}

function initFlashcard() {
  const filter = document.getElementById('fcRootFilter').value;
  let words = getAllWords();
  if (filter !== 'all') words = words.filter(w => w.rootId === filter);
  fcCards = shuffle([...words]);
  fcIndex = 0; fcKnown = 0; fcFlipped = false;
  updateFcCard();
  document.getElementById('flashcard').classList.remove('flipped');
}

function updateFcCard() {
  if (!fcCards.length) return;
  const card = fcCards[fcIndex];
  const mode = document.getElementById('fcMode').value;
  const pct  = Math.round((fcIndex / fcCards.length) * 100);
  document.getElementById('fcProgressFill').style.width = pct + '%';
  document.getElementById('fcCounter').textContent = `${fcIndex + 1} / ${fcCards.length}`;
  document.getElementById('fcScore').textContent   = `✓ ${fcKnown}`;

  if (mode === 'en2jp') {
    document.getElementById('cardFrontMain').textContent = card.en;
    document.getElementById('cardFrontSub').textContent  = card.analysis;
    document.getElementById('cardBackMain').textContent  = card.jp;
    document.getElementById('cardBackSub').textContent   = '[' + card.pos + '] ' + card.analysis;
  } else {
    document.getElementById('cardFrontMain').textContent = card.jp;
    document.getElementById('cardFrontSub').textContent  = card.rootRoot + ' = ' + card.rootMeaning;
    document.getElementById('cardBackMain').textContent  = card.en;
    document.getElementById('cardBackSub').textContent   = '[' + card.pos + '] ' + card.analysis;
  }
  document.getElementById('cardEx').innerHTML = exHtml(card);
  fcFlipped = false;
  document.getElementById('flashcard').classList.remove('flipped');
}

function flipCard() {
  fcFlipped = !fcFlipped;
  document.getElementById('flashcard').classList.toggle('flipped', fcFlipped);
}

function markCard(known) {
  if (known) {
    fcKnown++;
    knownWords.add(fcCards[fcIndex].en);
    localStorage.setItem('knownWords', JSON.stringify([...knownWords]));
  }
  if (fcIndex < fcCards.length - 1) {
    fcIndex++;
  } else {
    fcCards = shuffle(getAllWords().filter(c => !knownWords.has(c.en)));
    if (!fcCards.length) fcCards = getAllWords();
    fcIndex = 0;
  }
  updateFcCard();
}

function prevCard() {
  if (fcIndex > 0) { fcIndex--; updateFcCard(); }
}

/* ============================================================
   QUIZ (Tab 4)
   ============================================================ */
function selectOpt(el, group, val) {
  el.closest('.quiz-opt-grid').querySelectorAll('.quiz-opt').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  if (group === 'type')  quizSettings.type  = val;
  if (group === 'count') quizSettings.count = parseInt(val);
}

function startQuiz() {
  const words = shuffle(getAllWords()).slice(0, quizSettings.count);
  quizQuestions = words.map(w => buildQuestion(w));
  quizIndex = 0; quizScore = 0;
  document.getElementById('quizSetup').style.display  = 'none';
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizActive').style.display = 'block';
  renderQuestion();
}

function buildQuestion(card) {
  const allWords = getAllWords();
  const type = quizSettings.type;
  let question, sub, correct, choices;
  if (type === 'en2jp') {
    question = card.en;
    sub      = '次の単語の意味は？';
    correct  = card.jp;
    choices  = shuffle([correct, ...shuffle(allWords.filter(w => w.jp !== correct)).slice(0, 3).map(w => w.jp)]);
  } else if (type === 'root') {
    const r  = ROOTS.find(x => x.id === card.rootId);
    question = `"${r.root}" の意味は？`;
    sub      = '語根の意味を選んでください';
    correct  = r.meaning;
    const others = shuffle(ROOTS.filter(x => x.id !== r.id)).slice(0, 3).map(x => x.meaning);
    choices  = shuffle([correct, ...others]);
  } else if (type === 'analysis') {
    question = card.en;
    sub      = 'この単語の語根分析は？';
    correct  = card.analysis;
    const others = shuffle(allWords.filter(w => w.en !== card.en)).slice(0, 3).map(w => w.analysis);
    choices  = shuffle([correct, ...others]);
  } else {
    const r  = ROOTS.find(x => x.id === card.rootId);
    question = `この単語が含む語根は？→ "${card.en}"`;
    sub      = '語根を選んでください';
    correct  = r.root.split('/')[0].trim();
    const others = shuffle(ROOTS.filter(x => x.id !== r.id)).slice(0, 3).map(x => x.root.split('/')[0].trim());
    choices  = shuffle([correct, ...others]);
  }
  return { question, sub, correct, choices, card };
}

function renderQuestion() {
  const q   = quizQuestions[quizIndex];
  const pct = (quizIndex / quizQuestions.length) * 100;
  document.getElementById('qProgressFill').style.width = pct + '%';
  document.getElementById('qNum').textContent      = `問 ${quizIndex + 1} / ${quizQuestions.length}`;
  document.getElementById('qQuestion').textContent = q.question;
  document.getElementById('qSub').textContent      = q.sub;
  document.getElementById('qFeedback').style.display  = 'none';
  document.getElementById('qNextBtn').style.display   = 'none';
  document.getElementById('qChoices').innerHTML = q.choices.map(c =>
    `<button class="choice-btn" onclick="checkAnswer(this, ${JSON.stringify(c)})">${c}</button>`
  ).join('');
}

function checkAnswer(btn, chosen) {
  const q = quizQuestions[quizIndex];
  document.querySelectorAll('.choice-btn').forEach(b => { b.disabled = true; });
  const fb = document.getElementById('qFeedback');
  if (chosen === q.correct) {
    btn.classList.add('correct'); quizScore++;
    fb.className = 'quiz-feedback correct';
    fb.innerHTML = `✓ 正解！　<strong>${q.card.en}</strong> — ${q.card.jp}<br><em style="font-size:13px;">${q.card.analysis}</em>`;
  } else {
    btn.classList.add('wrong');
    document.querySelectorAll('.choice-btn').forEach(b => { if (b.textContent.trim() === q.correct) b.classList.add('correct'); });
    fb.className = 'quiz-feedback wrong';
    fb.innerHTML = `✗ 不正解。正解は <strong>${q.correct}</strong>　（${q.card.en}: ${q.card.analysis}）`;
  }
  fb.style.display = 'block';
  document.getElementById('qNextBtn').style.display = 'inline-block';
}

function nextQuestion() {
  quizIndex++;
  quizIndex >= quizQuestions.length ? showResult() : renderQuestion();
}

function showResult() {
  document.getElementById('quizActive').style.display = 'none';
  document.getElementById('quizResult').style.display = 'block';
  const pct = Math.round(quizScore / quizQuestions.length * 100);
  document.getElementById('resultScore').textContent = `${pct}%`;
  const msgs = [
    [90, '🏆 完璧！語源マスターです。'],
    [70, '✨ 優秀です！引き続き復習しましょう。'],
    [50, '📚 あと一息！フラッシュカードで弱点を補強しましょう。'],
    [0,  '💪 まだ伸び代があります。語根辞典から復習を！'],
  ];
  document.getElementById('resultMsg').textContent = msgs.find(m => pct >= m[0])[1] + ` (${quizScore}/${quizQuestions.length}問正解)`;
}

function resetQuiz() {
  document.getElementById('quizActive').style.display = 'none';
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizSetup').style.display  = 'block';
}

/* ============================================================
   PROGRESS DASHBOARD (Tab 5)
   ============================================================ */
function renderProgress() {
  const totalWords = getAllWords().length;
  const known      = [...knownWords].filter(w => getAllWords().find(x => x.en === w)).length;
  const knownRoots = ROOTS.filter(r => r.words.some(w => knownWords.has(w.en))).length;
  const pct        = Math.round(known / totalWords * 100);

  document.getElementById('statKnown').textContent = known;
  document.getElementById('statTotal').textContent = totalWords;
  document.getElementById('statRoots').textContent = knownRoots;
  document.getElementById('progPct').textContent   = pct + '%';
  document.getElementById('progFill').style.width  = pct + '%';

  document.getElementById('masteryGrid').innerHTML = ROOTS.map(r => {
    const done = r.words.filter(w => knownWords.has(w.en)).length;
    return `<div class="mastery-item">
      <div class="mastery-dot ${done > 0 ? 'known' : 'unseen'}"></div>
      <div>
        <div class="mastery-root">${r.root}</div>
        <div class="mastery-count">${done}/${r.words.length} 語習得</div>
      </div>
    </div>`;
  }).join('');
}

function resetProgress() {
  if (confirm('学習記録をすべてリセットしますか？')) {
    localStorage.removeItem('knownWords');
    knownWords = new Set();
    renderProgress();
    renderRoots(ROOTS);
  }
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderRoots(ROOTS);
  renderAffixes();
  populateFcFilter();
  initFlashcard();
});
