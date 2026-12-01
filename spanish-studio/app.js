const {
  BUILTIN_DECKS,
  FILL_BLANK_EXERCISES,
  PRONOUNS,
  TENSE_META,
  VERB_CONJUGATIONS,
  GRAMMAR_GUIDES
} = window.SPANISH_DATA;

const STORAGE_KEY = 'aprobado_spanish_studio_v1';

// ==================== STATE & PERSISTENCE ====================
const defaultState = {
  customDecks: [],
  progress: {}, // cardId -> 'learning' | 'familiar' | 'mastered'
  stats: {
    answered: 0,
    correct: 0,
    streak: 0,
    lastStudyDate: null
  },
  theme: 'light'
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      stats: { ...defaultState.stats, ...(parsed.stats || {}) }
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function recordStudyActivity() {
  const today = new Date().toISOString().slice(0, 10);
  const last = state.stats.lastStudyDate;
  if (last === today) return;

  if (last) {
    const prevDate = new Date(last + 'T00:00:00');
    const currDate = new Date(today + 'T00:00:00');
    const diffDays = Math.round((currDate - prevDate) / 86400000);
    state.stats.streak = diffDays === 1 ? state.stats.streak + 1 : 1;
  } else {
    state.stats.streak = 1;
  }
  state.stats.lastStudyDate = today;
  saveState();
  renderTopbar();
}

function getAllDecks() {
  return [...state.customDecks, ...BUILTIN_DECKS];
}

function getDeckById(id) {
  return getAllDecks().find((d) => d.id === id) || getAllDecks()[0];
}

function getAllCards() {
  return getAllDecks().flatMap((d) => d.cards);
}

// ==================== UTILITIES ====================
function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeText(str) {
  return str
    .trim()
    .toLowerCase()
    .replace(/[¡!¿?.,;:"'()]/g, '')
    .replace(/\s+/g, ' ');
}

function stripAccents(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
}

function speakSpanish(text) {
  if (!('speechSynthesis' in window)) {
    showToast('Speech synthesis is not supported in this browser.');
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'es-ES';
  utter.rate = 0.92;
  const voices = window.speechSynthesis.getVoices();
  const esVoice = voices.find((v) => v.lang.toLowerCase().startsWith('es'));
  if (esVoice) utter.voice = esVoice;
  window.speechSynthesis.speak(utter);
}

function insertCharAtCursor(input, char) {
  if (!input) return;
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? input.value.length;
  input.value = input.value.slice(0, start) + char + input.value.slice(end);
  input.focus();
  input.setSelectionRange(start + char.length, start + char.length);
}

// ==================== NAVIGATION & THEME ====================
let currentView = 'dashboard';

function switchView(viewName) {
  currentView = viewName;
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  document.getElementById(`view-${viewName}`)?.classList.add('active');

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  if (viewName === 'dashboard') renderDashboard();
  if (viewName === 'flashcards') {
    populateDeckSelects();
    loadFlashcardDeck();
  }
  if (viewName === 'quiz') {
    populateDeckSelects();
  }
  if (viewName === 'conjugator') {
    if (!conjState.current) nextConjQuestion();
  }
  if (viewName === 'grammar') {
    renderGrammarGuides();
  }
  if (viewName === 'decks') {
    renderMyDecksSidebar();
    renderDeckEditor();
  }
}

function applyTheme() {
  const isDark = state.theme === 'dark';
  document.body.classList.toggle('dark', isDark);
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) toggleBtn.textContent = isDark ? '☀' : '☾';
}

function renderTopbar() {
  document.getElementById('streak-count').textContent = state.stats.streak;
}

// ==================== DASHBOARD ====================
function renderDashboard() {
  const allDecks = getAllDecks();
  const allCards = getAllCards();
  const masteredCount = allCards.filter((c) => state.progress[c.id] === 'mastered').length;
  const accuracy =
    state.stats.answered > 0
      ? Math.round((state.stats.correct / state.stats.answered) * 100) + '%'
      : '—';

  document.getElementById('stat-mastered').textContent = masteredCount;
  document.getElementById('stat-total-cards').textContent = allCards.length;
  document.getElementById('stat-accuracy').textContent = accuracy;
  document.getElementById('stat-quizzes').textContent = state.stats.answered;

  const grid = document.getElementById('dashboard-decks-grid');
  grid.innerHTML = allDecks
    .map((deck) => {
      const total = deck.cards.length;
      const mastered = deck.cards.filter((c) => state.progress[c.id] === 'mastered').length;
      const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
      const badgeClass = deck.builtin ? 'deck-cat' : 'deck-cat custom';
      const badgeText = deck.builtin ? deck.category : 'Custom List';

      return `
        <article class="deck-card">
          <div>
            <div class="deck-card-top">
              <span class="${badgeClass}">${escapeHtml(badgeText)}</span>
              <span class="muted-text" style="font-size:0.8rem">${total} cards</span>
            </div>
            <h3>${escapeHtml(deck.title)}</h3>
            <p>${escapeHtml(deck.description || 'Custom vocabulary list for Spanish class.')}</p>
          </div>
          <div>
            <div class="deck-progress-mini">
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              <span>${pct}% mastered</span>
            </div>
          </div>
          <div class="deck-card-actions">
            <button class="btn btn-primary btn-sm" data-open-fc="${deck.id}">Flashcards</button>
            <button class="btn btn-outline btn-sm" data-open-quiz="${deck.id}">Quiz</button>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-open-fc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      fcState.deckId = btn.dataset.openFc;
      switchView('flashcards');
    });
  });

  grid.querySelectorAll('[data-open-quiz]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizState.mode = 'multiple-choice';
      quizState.deckId = btn.dataset.openQuiz;
      switchView('quiz');
      syncQuizModeUI();
      document.getElementById('quiz-deck-select').value = quizState.deckId;
      startQuiz();
    });
  });
}

// ==================== DECK SELECTS ====================
function populateDeckSelects() {
  const decks = getAllDecks();
  const optionsHtml = decks
    .map(
      (d) =>
        `<option value="${escapeHtml(d.id)}">${d.builtin ? '' : '★ '}${escapeHtml(d.title)} (${d.cards.length})</option>`
    )
    .join('');

  const fcSelect = document.getElementById('fc-deck-select');
  const quizSelect = document.getElementById('quiz-deck-select');

  fcSelect.innerHTML = optionsHtml;
  quizSelect.innerHTML = optionsHtml;

  if (decks.some((d) => d.id === fcState.deckId)) {
    fcSelect.value = fcState.deckId;
  } else if (decks.length) {
    fcState.deckId = decks[0].id;
    fcSelect.value = fcState.deckId;
  }

  if (decks.some((d) => d.id === quizState.deckId)) {
    quizSelect.value = quizState.deckId;
  } else if (decks.length) {
    quizState.deckId = decks[0].id;
    quizSelect.value = quizState.deckId;
  }
}

// ==================== FLASHCARDS ENGINE ====================
const fcState = {
  deckId: BUILTIN_DECKS[0].id,
  filter: 'all',
  direction: 'es-en', // or 'en-es'
  cards: [],
  index: 0,
  flipped: false
};

function loadFlashcardDeck() {
  const deck = getDeckById(fcState.deckId);
  let cards = deck ? [...deck.cards] : [];

  if (fcState.filter === 'learning') {
    cards = cards.filter((c) => state.progress[c.id] !== 'mastered');
  } else if (fcState.filter === 'mastered') {
    cards = cards.filter((c) => state.progress[c.id] === 'mastered');
  }

  fcState.cards = cards;
  fcState.index = 0;
  fcState.flipped = false;
  renderFlashcard();
}

function renderFlashcard() {
  const stage = document.getElementById('fc-stage');
  const empty = document.getElementById('fc-empty');

  if (!fcState.cards.length) {
    stage.classList.add('hidden');
    empty.classList.remove('hidden');
    return;
  }

  stage.classList.remove('hidden');
  empty.classList.add('hidden');

  const card = fcState.cards[fcState.index];
  const cardEl = document.getElementById('flashcard');
  cardEl.classList.toggle('flipped', fcState.flipped);

  const isEsFirst = fcState.direction === 'es-en';
  document.getElementById('fc-front-lang').textContent = isEsFirst ? 'Español' : 'English';
  document.getElementById('fc-back-lang').textContent = isEsFirst ? 'English' : 'Español';
  document.getElementById('fc-front-text').textContent = isEsFirst ? card.es : card.en;
  document.getElementById('fc-back-text').textContent = isEsFirst ? card.en : card.es;

  const tag = card.tag || '';
  const tagEl = document.getElementById('fc-tag');
  const backTagEl = document.getElementById('fc-back-tag');
  tagEl.textContent = tag;
  backTagEl.textContent = tag;
  tagEl.classList.toggle('hidden', !tag);
  backTagEl.classList.toggle('hidden', !tag);

  const exampleEl = document.getElementById('fc-example');
  exampleEl.textContent = card.example ? `“${card.example}”` : '';

  document.getElementById('fc-counter').textContent = `Card ${fcState.index + 1} of ${fcState.cards.length}`;
  const pct = ((fcState.index + 1) / fcState.cards.length) * 100;
  document.getElementById('fc-progress-bar').style.width = `${pct}%`;

  const status = state.progress[card.id] || 'new';
  const badge = document.getElementById('fc-mastery-badge');
  badge.className = `status-chip ${status}`;
  badge.textContent =
    status === 'mastered'
      ? 'Mastered'
      : status === 'familiar'
      ? 'Getting It'
      : status === 'learning'
      ? 'Still Learning'
      : 'New';
}

function flipFlashcard() {
  if (!fcState.cards.length) return;
  fcState.flipped = !fcState.flipped;
  document.getElementById('flashcard').classList.toggle('flipped', fcState.flipped);
}

function stepFlashcard(delta) {
  if (!fcState.cards.length) return;
  fcState.index = (fcState.index + delta + fcState.cards.length) % fcState.cards.length;
  fcState.flipped = false;
  renderFlashcard();
}

function rateFlashcard(rating) {
  if (!fcState.cards.length) return;
  const card = fcState.cards[fcState.index];
  state.progress[card.id] = rating;
  saveState();
  recordStudyActivity();

  const labels = {
    learning: 'Marked: Still Learning',
    familiar: 'Marked: Getting It',
    mastered: 'Marked: Mastered ✓'
  };
  showToast(labels[rating]);

  if (fcState.index < fcState.cards.length - 1) {
    stepFlashcard(1);
  } else {
    fcState.flipped = false;
    renderFlashcard();
  }
}

// ==================== QUIZ & FILL-IN-THE-BLANK ENGINE ====================
const quizState = {
  mode: 'fill-blank', // 'fill-blank' | 'multiple-choice' | 'type-vocab'
  grammarTopic: 'all',
  deckId: BUILTIN_DECKS[0].id,
  direction: 'en-es',
  length: '10',
  questions: [],
  index: 0,
  score: 0,
  answered: false,
  history: [] // { prompt, userAnswer, expected, correct }
};

function populateGrammarTopics() {
  const select = document.getElementById('quiz-grammar-topic');
  const topics = [...new Set(FILL_BLANK_EXERCISES.map((q) => q.topic))];
  select.innerHTML =
    `<option value="all">All Spanish 3–4 Topics (${FILL_BLANK_EXERCISES.length})</option>` +
    topics
      .map((t) => {
        const count = FILL_BLANK_EXERCISES.filter((q) => q.topic === t).length;
        return `<option value="${escapeHtml(t)}">${escapeHtml(t)} (${count})</option>`;
      })
      .join('');
}

function syncQuizModeUI() {
  document.querySelectorAll('.mode-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.quizMode === quizState.mode);
  });

  const isFill = quizState.mode === 'fill-blank';
  const isMatch = quizState.mode === 'match-sprint';
  document.getElementById('quiz-topic-wrap').classList.toggle('hidden', !isFill);
  document.getElementById('quiz-deck-wrap').classList.toggle('hidden', isFill);
  document.getElementById('quiz-dir-wrap').classList.toggle('hidden', isFill || isMatch);
  document.getElementById('quiz-length').closest('.toolbar-group').classList.toggle('hidden', isMatch);
  document.getElementById('match-stage').classList.add('hidden');
}

function buildQuizQuestions(customSubset = null) {
  const maxCount = quizState.length === 'all' ? 999 : parseInt(quizState.length, 10);

  if (customSubset) {
    return shuffle(customSubset);
  }

  if (quizState.mode === 'fill-blank') {
    let pool = FILL_BLANK_EXERCISES;
    if (quizState.grammarTopic !== 'all') {
      pool = pool.filter((q) => q.topic === quizState.grammarTopic);
    }
    return shuffle(pool)
      .slice(0, maxCount)
      .map((q) => ({ type: 'fill-blank', ...q }));
  }

  const deck = getDeckById(quizState.deckId);
  if (!deck || deck.cards.length === 0) return [];

  const allPool = getAllCards();
  const dir = quizState.direction;

  return shuffle(deck.cards)
    .slice(0, maxCount)
    .map((card) => {
      const prompt = dir === 'en-es' ? card.en : card.es;
      const answer = dir === 'en-es' ? card.es : card.en;

      if (quizState.mode === 'multiple-choice') {
        const distractorPool = shuffle(
          allPool.filter((c) => c.id !== card.id && (dir === 'en-es' ? c.es : c.en) !== answer)
        );
        const distractors = distractorPool
          .slice(0, 3)
          .map((c) => (dir === 'en-es' ? c.es : c.en));
        const options = shuffle([answer, ...distractors]);
        return {
          type: 'multiple-choice',
          topic: deck.title,
          prompt,
          answer,
          example: card.example,
          options,
          dir
        };
      }

      return {
        type: 'type-vocab',
        topic: deck.title,
        prompt,
        answers: [answer],
        example: card.example,
        hint: `Starts with "${answer.slice(0, 2)}..." (${answer.length} chars)`,
        dir
      };
    });
}

function startQuiz(subset = null) {
  if (quizState.mode === 'match-sprint') {
    startMatchSprint();
    return;
  }
  document.getElementById('match-stage').classList.add('hidden');
  const questions = buildQuizQuestions(subset);
  if (!questions.length) {
    showToast('This deck has no cards yet. Add some cards in My Lists!');
    return;
  }

  quizState.questions = questions;
  quizState.index = 0;
  quizState.score = 0;
  quizState.answered = false;
  quizState.history = [];

  document.getElementById('quiz-summary').classList.add('hidden');
  document.getElementById('quiz-active').classList.remove('hidden');
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const q = quizState.questions[quizState.index];
  quizState.answered = false;

  document.getElementById('quiz-progress-text').textContent = `Question ${quizState.index + 1} of ${quizState.questions.length}`;
  document.getElementById('quiz-topic-badge').textContent = q.topic;
  document.getElementById('quiz-score-pill').textContent = `Score: ${quizState.score}`;
  document.getElementById('quiz-progress-bar').style.width = `${(quizState.index / quizState.questions.length) * 100}%`;

  const promptArea = document.getElementById('quiz-prompt-area');
  const typeArea = document.getElementById('quiz-type-area');
  const mcArea = document.getElementById('quiz-mc-area');
  const feedbackEl = document.getElementById('quiz-feedback');
  const nextBtn = document.getElementById('quiz-next-btn');
  const hintText = document.getElementById('quiz-hint-text');

  feedbackEl.classList.add('hidden');
  nextBtn.classList.add('hidden');
  hintText.classList.add('hidden');
  hintText.textContent = '';

  if (q.type === 'fill-blank') {
    promptArea.innerHTML = `
      <p class="sentence-prompt">
        ${escapeHtml(q.before)}<span id="live-blank-slot" class="blank-slot">_____</span>${escapeHtml(q.after)}
      </p>
      <p class="prompt-sub">English meaning: ${escapeHtml(q.translation)}</p>
    `;
    typeArea.classList.remove('hidden');
    mcArea.classList.add('hidden');
    const input = document.getElementById('quiz-text-input');
    input.value = '';
    input.disabled = false;
    input.placeholder = 'Type the missing Spanish word...';
    document.getElementById('quiz-check-btn').disabled = false;
    document.getElementById('quiz-hint-btn').classList.remove('hidden');
    input.focus();
  } else if (q.type === 'type-vocab') {
    const label = q.dir === 'en-es' ? 'Translate into Spanish:' : 'Translate into English:';
    promptArea.innerHTML = `
      <p class="prompt-sub">${label}</p>
      <p class="sentence-prompt">${escapeHtml(q.prompt)}</p>
    `;
    typeArea.classList.remove('hidden');
    mcArea.classList.add('hidden');
    const input = document.getElementById('quiz-text-input');
    input.value = '';
    input.disabled = false;
    input.placeholder = q.dir === 'en-es' ? 'Type the Spanish term...' : 'Type the English meaning...';
    document.getElementById('quiz-check-btn').disabled = false;
    document.getElementById('quiz-hint-btn').classList.remove('hidden');
    input.focus();
  } else {
    const label = q.dir === 'en-es' ? 'Choose the Spanish translation:' : 'Choose the English meaning:';
    promptArea.innerHTML = `
      <p class="prompt-sub">${label}</p>
      <p class="sentence-prompt">${escapeHtml(q.prompt)}</p>
    `;
    typeArea.classList.add('hidden');
    mcArea.classList.remove('hidden');
    mcArea.innerHTML = q.options
      .map(
        (opt, i) =>
          `<button type="button" class="mc-option" data-mc-idx="${i}">${escapeHtml(opt)}</button>`
      )
      .join('');

    mcArea.querySelectorAll('.mc-option').forEach((btn) => {
      btn.addEventListener('click', () => handleMultipleChoice(btn, q));
    });
  }
}

function handleMultipleChoice(clickedBtn, q) {
  if (quizState.answered) return;
  quizState.answered = true;

  const chosen = q.options[parseInt(clickedBtn.dataset.mcIdx, 10)];
  const isCorrect = chosen === q.answer;

  document.querySelectorAll('.mc-option').forEach((btn) => {
    btn.disabled = true;
    const val = q.options[parseInt(btn.dataset.mcIdx, 10)];
    if (val === q.answer) btn.classList.add('correct');
    else if (btn === clickedBtn && !isCorrect) btn.classList.add('wrong');
  });

  finalizeQuizAnswer({
    q,
    userAnswer: chosen,
    expected: q.answer,
    isCorrect,
    accentOnlyMiss: false
  });
}

function handleTypedAnswer() {
  if (quizState.answered) return;
  const input = document.getElementById('quiz-text-input');
  const rawUser = input.value.trim();
  if (!rawUser) {
    input.focus();
    return;
  }

  const q = quizState.questions[quizState.index];
  quizState.answered = true;
  input.disabled = true;
  document.getElementById('quiz-check-btn').disabled = true;

  const userNorm = normalizeText(rawUser);
  const exactMatch = q.answers.some((ans) => normalizeText(ans) === userNorm);
  const accentMatch =
    !exactMatch &&
    q.answers.some((ans) => stripAccents(normalizeText(ans)) === stripAccents(userNorm));

  const primaryExpected = q.answers[0];
  const blankSlot = document.getElementById('live-blank-slot');
  if (blankSlot) {
    blankSlot.textContent = primaryExpected;
    blankSlot.classList.add(exactMatch ? 'correct' : 'wrong');
  }

  finalizeQuizAnswer({
    q,
    userAnswer: rawUser,
    expected: primaryExpected,
    isCorrect: exactMatch,
    accentOnlyMiss: accentMatch
  });
}

function finalizeQuizAnswer({ q, userAnswer, expected, isCorrect, accentOnlyMiss }) {
  state.stats.answered += 1;
  if (isCorrect) {
    quizState.score += 1;
    state.stats.correct += 1;
  }
  saveState();
  recordStudyActivity();

  quizState.history.push({
    questionObj: q,
    label: q.type === 'fill-blank' ? `${q.before}____${q.after}` : q.prompt,
    userAnswer,
    expected,
    correct: isCorrect
  });

  document.getElementById('quiz-score-pill').textContent = `Score: ${quizState.score}`;

  const feedbackEl = document.getElementById('quiz-feedback');
  feedbackEl.classList.remove('hidden', 'wrong', 'almost');

  if (isCorrect) {
    feedbackEl.innerHTML = `
      <strong>¡Correcto!</strong>
      ${q.explanation ? `<span>${escapeHtml(q.explanation)}</span>` : ''}
      ${q.example ? `<span>Example: <em>${escapeHtml(q.example)}</em></span>` : ''}
    `;
  } else if (accentOnlyMiss) {
    feedbackEl.classList.add('almost');
    feedbackEl.innerHTML = `
      <strong>Almost! Watch the accent mark → <u>${escapeHtml(expected)}</u></strong>
      <span>You wrote “${escapeHtml(userAnswer)}”. ${q.explanation ? escapeHtml(q.explanation) : ''}</span>
    `;
  } else {
    feedbackEl.classList.add('wrong');
    feedbackEl.innerHTML = `
      <strong>Answer: ${escapeHtml(expected)}</strong>
      ${q.explanation ? `<span>${escapeHtml(q.explanation)}</span>` : ''}
      ${q.example ? `<span>Example: <em>${escapeHtml(q.example)}</em></span>` : ''}
    `;
  }

  const nextBtn = document.getElementById('quiz-next-btn');
  nextBtn.textContent =
    quizState.index === quizState.questions.length - 1 ? 'See Results →' : 'Next Question →';
  nextBtn.classList.remove('hidden');
}

function showQuizSummary() {
  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-summary').classList.remove('hidden');

  const total = quizState.questions.length;
  const pct = Math.round((quizState.score / total) * 100);
  document.getElementById('summary-percent').textContent = `${pct}%`;

  const heading =
    pct === 100
      ? '¡Perfecto! 100%'
      : pct >= 80
      ? '¡Excelente trabajo!'
      : pct >= 60
      ? '¡Buen progreso!'
      : 'Keep practicing — you’ve got this!';

  document.getElementById('summary-heading').textContent = heading;
  document.getElementById('summary-sub').textContent = `You got ${quizState.score} out of ${total} right.`;

  const list = document.getElementById('summary-review-list');
  list.innerHTML = quizState.history
    .map(
      (item) => `
      <div class="review-item ${item.correct ? '' : 'missed'}">
        <div>
          <div style="font-weight:600">${escapeHtml(item.label)}</div>
          <div class="muted-text" style="font-size:0.82rem">
            ${item.correct ? `✓ ${escapeHtml(item.expected)}` : `Your answer: ${escapeHtml(item.userAnswer)} · Correct: <strong>${escapeHtml(item.expected)}</strong>`}
          </div>
        </div>
        <span>${item.correct ? '✓' : '✕'}</span>
      </div>
    `
    )
    .join('');

  const missed = quizState.history.filter((h) => !h.correct);
  document.getElementById('summary-retry-missed-btn').classList.toggle('hidden', missed.length === 0);
}

// ==================== CUSTOM DECKS / MY LISTS ====================
let activeCustomDeckId = null;
let lastFocusedEditorInput = null;

function createNewCustomDeck() {
  const id = 'custom-' + Date.now();
  const newDeck = {
    id,
    title: `Spanish Class List ${state.customDecks.length + 1}`,
    description: 'Custom vocab list',
    builtin: false,
    cards: []
  };
  state.customDecks.unshift(newDeck);
  activeCustomDeckId = id;
  saveState();
  renderMyDecksSidebar();
  renderDeckEditor();
  populateDeckSelects();
  showToast('Created new custom list!');
  document.getElementById('edit-deck-title').focus();
}

function renderMyDecksSidebar() {
  const list = document.getElementById('my-decks-list');
  if (!state.customDecks.length) {
    list.innerHTML = `<p class="muted-text small-copy" style="margin:0.5rem 0">No custom lists yet. Click <strong>+ New List</strong> to add your class vocab!</p>`;
    return;
  }

  if (!activeCustomDeckId || !state.customDecks.some((d) => d.id === activeCustomDeckId)) {
    activeCustomDeckId = state.customDecks[0].id;
  }

  list.innerHTML = state.customDecks
    .map(
      (deck) => `
      <button type="button" class="deck-list-item ${deck.id === activeCustomDeckId ? 'active' : ''}" data-select-deck="${deck.id}">
        <div>
          <strong>${escapeHtml(deck.title || 'Untitled List')}</strong>
          <span>${deck.cards.length} card${deck.cards.length === 1 ? '' : 's'}</span>
        </div>
        <span>›</span>
      </button>
    `
    )
    .join('');

  list.querySelectorAll('[data-select-deck]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCustomDeckId = btn.dataset.selectDeck;
      renderMyDecksSidebar();
      renderDeckEditor();
    });
  });
}

function renderDeckEditor() {
  const deck = state.customDecks.find((d) => d.id === activeCustomDeckId);
  const empty = document.getElementById('editor-empty');
  const content = document.getElementById('editor-content');

  if (!deck) {
    empty.classList.remove('hidden');
    content.classList.add('hidden');
    return;
  }

  empty.classList.add('hidden');
  content.classList.remove('hidden');

  document.getElementById('edit-deck-title').value = deck.title;
  document.getElementById('edit-deck-desc').value = deck.description || '';
  document.getElementById('editor-card-count').textContent = deck.cards.length;

  const cardsList = document.getElementById('editor-cards-list');
  if (!deck.cards.length) {
    cardsList.innerHTML = `<p class="muted-text small-copy">No cards in this list yet. Add one above or use <strong>Bulk Paste</strong>.</p>`;
    return;
  }

  cardsList.innerHTML = deck.cards
    .map(
      (c) => `
      <div class="editor-card-row">
        <div>
          <div><span class="term-es">${escapeHtml(c.es)}</span> — <span class="term-en">${escapeHtml(c.en)}</span></div>
          ${c.example ? `<div class="term-ex">“${escapeHtml(c.example)}”</div>` : ''}
        </div>
        <button type="button" class="btn btn-danger-ghost btn-sm" data-del-card="${c.id}" title="Remove card">✕</button>
      </div>
    `
    )
    .join('');

  cardsList.querySelectorAll('[data-del-card]').forEach((btn) => {
    btn.addEventListener('click', () => {
      deck.cards = deck.cards.filter((c) => c.id !== btn.dataset.delCard);
      saveState();
      renderMyDecksSidebar();
      renderDeckEditor();
      populateDeckSelects();
    });
  });
}

function handleBulkImport() {
  const deck = state.customDecks.find((d) => d.id === activeCustomDeckId);
  if (!deck) return;

  const raw = document.getElementById('bulk-textarea').value.trim();
  if (!raw) return;

  const lines = raw.split(/\r?\n/).filter((l) => l.trim());
  let added = 0;

  lines.forEach((line, idx) => {
    const parts = line.split(/\t|\s+-\s+|\s+=\s+|,/).map((s) => s.trim());
    if (parts.length >= 2 && parts[0] && parts[1]) {
      deck.cards.push({
        id: `c-${Date.now()}-${idx}`,
        es: parts[0],
        en: parts[1],
        example: parts[2] || ''
      });
      added++;
    }
  });

  if (added === 0) {
    showToast('Could not parse lines. Use format: Spanish - English');
    return;
  }

  saveState();
  document.getElementById('bulk-textarea').value = '';
  document.getElementById('bulk-import-box').classList.add('hidden');
  renderMyDecksSidebar();
  renderDeckEditor();
  populateDeckSelects();
  showToast(`Imported ${added} card${added === 1 ? '' : 's'}!`);
}

function exportBackup() {
  const payload = {
    app: 'aprobado-spanish-studio',
    version: 1,
    exportedAt: new Date().toISOString(),
    customDecks: state.customDecks
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'spanish-study-lists-backup.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Backup downloaded!');
}

function importBackup(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const decks = Array.isArray(parsed.customDecks) ? parsed.customDecks : [];
      if (!decks.length) {
        showToast('No custom lists found in that file.');
        return;
      }
      const existingIds = new Set(state.customDecks.map((d) => d.id));
      let count = 0;
      decks.forEach((d) => {
        if (d && d.title && Array.isArray(d.cards)) {
          const id = existingIds.has(d.id) ? 'custom-' + Date.now() + '-' + count : d.id;
          state.customDecks.unshift({ ...d, id, builtin: false });
          count++;
        }
      });
      saveState();
      renderMyDecksSidebar();
      renderDeckEditor();
      populateDeckSelects();
      showToast(`Imported ${count} list${count === 1 ? '' : 's'}!`);
    } catch {
      showToast('Invalid JSON backup file.');
    }
  };
  reader.readAsText(file);
}

// ==================== EVENT WIRING ====================
function initEvents() {
  // Navigation
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.jump));
  });
  document.getElementById('brand-home').addEventListener('click', () => switchView('dashboard'));

  // Theme
  document.getElementById('theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  // Flashcards controls
  document.getElementById('fc-deck-select').addEventListener('change', (e) => {
    fcState.deckId = e.target.value;
    loadFlashcardDeck();
  });
  document.getElementById('fc-filter').addEventListener('change', (e) => {
    fcState.filter = e.target.value;
    loadFlashcardDeck();
  });
  document.getElementById('fc-direction-btn').addEventListener('click', (e) => {
    fcState.direction = fcState.direction === 'es-en' ? 'en-es' : 'es-en';
    e.target.textContent = fcState.direction === 'es-en' ? 'ES → EN' : 'EN → ES';
    fcState.flipped = false;
    renderFlashcard();
  });
  document.getElementById('fc-shuffle-btn').addEventListener('click', () => {
    fcState.cards = shuffle(fcState.cards);
    fcState.index = 0;
    fcState.flipped = false;
    renderFlashcard();
    showToast('Deck shuffled!');
  });
  document.getElementById('flashcard').addEventListener('click', (e) => {
    if (e.target.closest('.speak-btn')) return;
    flipFlashcard();
  });
  document.getElementById('fc-speak-btn').addEventListener('click', () => {
    const card = fcState.cards[fcState.index];
    if (card) speakSpanish(card.es);
  });
  document.getElementById('fc-speak-back-btn').addEventListener('click', () => {
    const card = fcState.cards[fcState.index];
    if (card) speakSpanish(card.es);
  });
  document.getElementById('fc-prev-btn').addEventListener('click', () => stepFlashcard(-1));
  document.getElementById('fc-next-btn').addEventListener('click', () => stepFlashcard(1));
  document.querySelectorAll('[data-rate]').forEach((btn) => {
    btn.addEventListener('click', () => rateFlashcard(btn.dataset.rate));
  });
  document.getElementById('fc-reset-filter-btn').addEventListener('click', () => {
    fcState.filter = 'all';
    document.getElementById('fc-filter').value = 'all';
    loadFlashcardDeck();
  });

  // Quiz mode switcher & config
  document.querySelectorAll('.mode-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizState.mode = btn.dataset.quizMode;
      syncQuizModeUI();
      document.getElementById('quiz-active').classList.add('hidden');
      document.getElementById('quiz-summary').classList.add('hidden');
    });
  });
  document.getElementById('quiz-grammar-topic').addEventListener('change', (e) => {
    quizState.grammarTopic = e.target.value;
  });
  document.getElementById('quiz-deck-select').addEventListener('change', (e) => {
    quizState.deckId = e.target.value;
  });
  document.getElementById('quiz-direction').addEventListener('change', (e) => {
    quizState.direction = e.target.value;
  });
  document.getElementById('quiz-length').addEventListener('change', (e) => {
    quizState.length = e.target.value;
  });
  document.getElementById('quiz-start-btn').addEventListener('click', () => startQuiz());

  document.getElementById('quiz-check-btn').addEventListener('click', handleTypedAnswer);
  document.getElementById('quiz-text-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (quizState.answered) {
        document.getElementById('quiz-next-btn').click();
      } else {
        handleTypedAnswer();
      }
    }
  });
  document.getElementById('quiz-hint-btn').addEventListener('click', () => {
    const q = quizState.questions[quizState.index];
    if (!q || !q.hint) return;
    const el = document.getElementById('quiz-hint-text');
    el.textContent = q.hint;
    el.classList.remove('hidden');
  });
  document.getElementById('quiz-next-btn').addEventListener('click', () => {
    if (quizState.index < quizState.questions.length - 1) {
      quizState.index += 1;
      renderQuizQuestion();
    } else {
      showQuizSummary();
    }
  });
  document.getElementById('quiz-quit-btn').addEventListener('click', () => {
    document.getElementById('quiz-active').classList.add('hidden');
  });
  document.getElementById('summary-retry-btn').addEventListener('click', () => startQuiz());
  document.getElementById('summary-retry-missed-btn').addEventListener('click', () => {
    const missedQs = quizState.history.filter((h) => !h.correct).map((h) => h.questionObj);
    startQuiz(missedQs);
  });

  // Accent keyboard (Quiz)
  document.getElementById('quiz-accent-bar').addEventListener('click', (e) => {
    const key = e.target.closest('.accent-key');
    if (!key) return;
    insertCharAtCursor(document.getElementById('quiz-text-input'), key.dataset.char);
  });

  // Custom decks
  document.getElementById('new-deck-btn').addEventListener('click', createNewCustomDeck);
  document.getElementById('empty-new-deck-btn').addEventListener('click', createNewCustomDeck);

  document.getElementById('edit-deck-title').addEventListener('input', (e) => {
    const deck = state.customDecks.find((d) => d.id === activeCustomDeckId);
    if (!deck) return;
    deck.title = e.target.value;
    saveState();
    renderMyDecksSidebar();
    populateDeckSelects();
  });

  document.getElementById('edit-deck-desc').addEventListener('input', (e) => {
    const deck = state.customDecks.find((d) => d.id === activeCustomDeckId);
    if (!deck) return;
    deck.description = e.target.value;
    saveState();
  });

  document.getElementById('study-this-deck-btn').addEventListener('click', () => {
    const deck = state.customDecks.find((d) => d.id === activeCustomDeckId);
    if (!deck || !deck.cards.length) {
      showToast('Add at least one card before studying!');
      return;
    }
    fcState.deckId = deck.id;
    switchView('flashcards');
  });

  document.getElementById('delete-deck-btn').addEventListener('click', () => {
    const deck = state.customDecks.find((d) => d.id === activeCustomDeckId);
    if (!deck) return;
    if (!confirm(`Delete "${deck.title}" and all ${deck.cards.length} cards?`)) return;
    state.customDecks = state.customDecks.filter((d) => d.id !== deck.id);
    activeCustomDeckId = state.customDecks[0]?.id || null;
    saveState();
    renderMyDecksSidebar();
    renderDeckEditor();
    populateDeckSelects();
    showToast('List deleted.');
  });

  // Track active input in card form for accent bar
  ['new-card-es', 'new-card-en', 'new-card-ex'].forEach((id) => {
    document.getElementById(id).addEventListener('focus', (e) => {
      lastFocusedEditorInput = e.target;
    });
  });
  document.getElementById('editor-accent-bar').addEventListener('click', (e) => {
    const key = e.target.closest('.accent-key');
    if (!key) return;
    const target = lastFocusedEditorInput || document.getElementById('new-card-es');
    insertCharAtCursor(target, key.dataset.char);
  });

  document.getElementById('add-card-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const deck = state.customDecks.find((d) => d.id === activeCustomDeckId);
    if (!deck) return;
    const es = document.getElementById('new-card-es').value.trim();
    const en = document.getElementById('new-card-en').value.trim();
    const ex = document.getElementById('new-card-ex').value.trim();
    if (!es || !en) return;

    deck.cards.unshift({
      id: 'c-' + Date.now(),
      es,
      en,
      example: ex
    });
    saveState();
    e.target.reset();
    document.getElementById('new-card-es').focus();
    renderMyDecksSidebar();
    renderDeckEditor();
    populateDeckSelects();
    showToast('Card added!');
  });

  document.getElementById('toggle-bulk-btn').addEventListener('click', () => {
    document.getElementById('bulk-import-box').classList.toggle('hidden');
  });
  document.getElementById('bulk-cancel-btn').addEventListener('click', () => {
    document.getElementById('bulk-import-box').classList.add('hidden');
  });
  document.getElementById('bulk-add-btn').addEventListener('click', handleBulkImport);

  document.getElementById('export-data-btn').addEventListener('click', exportBackup);
  document.getElementById('import-data-input').addEventListener('change', (e) => {
    importBackup(e.target.files?.[0]);
    e.target.value = '';
  });

  // Global keyboard shortcuts for Flashcards
  document.addEventListener('keydown', (e) => {
    if (currentView !== 'flashcards') return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.code === 'Space') {
      e.preventDefault();
      flipFlashcard();
    } else if (e.key === 'ArrowRight') {
      stepFlashcard(1);
    } else if (e.key === 'ArrowLeft') {
      stepFlashcard(-1);
    } else if (e.key === '1') {
      rateFlashcard('learning');
    } else if (e.key === '2') {
      rateFlashcard('familiar');
    } else if (e.key === '3') {
      rateFlashcard('mastered');
    }
  });
}

// ==================== VERB CONJUGATOR ENGINE ====================
const conjState = {
  tense: 'subjunctive',
  group: 'all',
  vosotros: false,
  current: null, // { verb, tenseKey, pronounIdx, answer }
  answered: false,
  streak: 0,
  correct: 0,
  total: 0
};

function nextConjQuestion() {
  const pool = VERB_CONJUGATIONS.filter((v) => conjState.group === 'all' || v.group === conjState.group);
  const verb = pool[Math.floor(Math.random() * pool.length)] || VERB_CONJUGATIONS[0];
  const tenseKeys = Object.keys(TENSE_META);
  const tenseKey = conjState.tense === 'all' ? tenseKeys[Math.floor(Math.random() * tenseKeys.length)] : conjState.tense;
  const pronounChoices = conjState.vosotros ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 5];
  const pronounIdx = pronounChoices[Math.floor(Math.random() * pronounChoices.length)];
  const answer = verb.forms[tenseKey][pronounIdx];

  conjState.current = { verb, tenseKey, pronounIdx, answer };
  conjState.answered = false;

  document.getElementById('conj-tense-badge').textContent = TENSE_META[tenseKey].label;
  document.getElementById('conj-infinitive').textContent = verb.infinitive;
  document.getElementById('conj-meaning').textContent = `(${verb.meaning})`;
  document.getElementById('conj-pronoun').textContent = PRONOUNS[pronounIdx];
  document.getElementById('conj-score').textContent = `Session: ${conjState.correct} / ${conjState.total}`;
  document.getElementById('conj-streak').textContent = `Streak: ${conjState.streak}`;

  const inp = document.getElementById('conj-input');
  inp.value = '';
  inp.disabled = false;
  document.getElementById('conj-check-btn').classList.remove('hidden');
  document.getElementById('conj-next-btn').classList.add('hidden');
  document.getElementById('conj-feedback').classList.add('hidden');
  document.getElementById('conj-full-table').classList.add('hidden');
  inp.focus();
}

function checkConjAnswer() {
  if (conjState.answered || !conjState.current) return;
  const inp = document.getElementById('conj-input');
  const raw = inp.value.trim();
  if (!raw) return inp.focus();

  const { verb, tenseKey, pronounIdx, answer } = conjState.current;
  conjState.answered = true;
  conjState.total += 1;
  inp.disabled = true;

  const exact = normalizeText(raw) === normalizeText(answer);
  const accentOnly = !exact && stripAccents(normalizeText(raw)) === stripAccents(normalizeText(answer));

  state.stats.answered += 1;
  if (exact) {
    conjState.correct += 1;
    conjState.streak += 1;
    state.stats.correct += 1;
  } else {
    conjState.streak = 0;
  }
  saveState();
  recordStudyActivity();

  const fb = document.getElementById('conj-feedback');
  fb.classList.remove('hidden', 'wrong', 'almost');
  if (exact) {
    fb.innerHTML = `<strong>¡Correcto! ${escapeHtml(PRONOUNS[pronounIdx])} ${escapeHtml(answer)}</strong><span>${escapeHtml(verb.infinitive)} (${escapeHtml(TENSE_META[tenseKey].label)})</span>`;
  } else if (accentOnly) {
    fb.classList.add('almost');
    fb.innerHTML = `<strong>Almost! Watch the accent → <u>${escapeHtml(answer)}</u></strong><span>You wrote “${escapeHtml(raw)}”.</span>`;
  } else {
    fb.classList.add('wrong');
    fb.innerHTML = `<strong>Correct form: ${escapeHtml(answer)}</strong><span>Full ${escapeHtml(TENSE_META[tenseKey].label)} table below for review.</span>`;
  }

  const table = document.getElementById('conj-full-table');
  const forms = verb.forms[tenseKey];
  table.innerHTML = PRONOUNS.map(
    (p, idx) => `
      <div class="conj-cell ${idx === pronounIdx ? 'highlight' : ''}">
        <span class="muted-text">${escapeHtml(p)}</span>
        <strong>${escapeHtml(forms[idx])}</strong>
      </div>
    `
  ).join('');
  table.classList.remove('hidden');

  document.getElementById('conj-score').textContent = `Session: ${conjState.correct} / ${conjState.total}`;
  document.getElementById('conj-streak').textContent = `Streak: ${conjState.streak}`;
  document.getElementById('conj-check-btn').classList.add('hidden');
  document.getElementById('conj-next-btn').classList.remove('hidden');
}

// ==================== MATCH SPRINT ENGINE ====================
const matchState = {
  timerId: null,
  startMs: 0,
  selected: null,
  matchedPairs: 0,
  totalPairs: 0,
  bestTimes: {}
};

function startMatchSprint() {
  clearInterval(matchState.timerId);
  const deck = getDeckById(quizState.deckId);
  if (!deck || deck.cards.length < 3) {
    showToast('Pick a deck with at least 3 cards for Match Sprint!');
    return;
  }

  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-summary').classList.add('hidden');
  document.getElementById('match-stage').classList.remove('hidden');
  document.getElementById('match-deck-label').textContent = `Match Sprint · ${deck.title}`;

  const best = matchState.bestTimes[deck.id];
  document.getElementById('match-best').textContent = best ? `Best: ${best.toFixed(1)}s` : 'Best: —';

  const picked = shuffle(deck.cards).slice(0, Math.min(6, deck.cards.length));
  matchState.totalPairs = picked.length;
  matchState.matchedPairs = 0;
  matchState.selected = null;

  const tiles = shuffle([
    ...picked.map((c) => ({ pairId: c.id, lang: 'es', text: c.es })),
    ...picked.map((c) => ({ pairId: c.id, lang: 'en', text: c.en }))
  ]);

  const grid = document.getElementById('match-grid');
  grid.innerHTML = tiles
    .map(
      (t, i) =>
        `<button type="button" class="match-tile" data-idx="${i}" data-pair="${escapeHtml(t.pairId)}" data-lang="${t.lang}">${escapeHtml(t.text)}</button>`
    )
    .join('');

  matchState.startMs = performance.now();
  const timerEl = document.getElementById('match-timer');
  timerEl.textContent = '0.0s';
  matchState.timerId = setInterval(() => {
    timerEl.textContent = `${((performance.now() - matchState.startMs) / 1000).toFixed(1)}s`;
  }, 100);

  grid.querySelectorAll('.match-tile').forEach((btn) => {
    btn.addEventListener('click', () => handleMatchClick(btn, deck.id));
  });
}

function handleMatchClick(btn, deckId) {
  if (btn.classList.contains('matched') || btn === matchState.selected) return;

  if (!matchState.selected) {
    matchState.selected = btn;
    btn.classList.add('selected');
    return;
  }

  const first = matchState.selected;
  matchState.selected = null;

  const isMatch = first.dataset.pair === btn.dataset.pair && first.dataset.lang !== btn.dataset.lang;
  if (isMatch) {
    first.classList.remove('selected');
    first.classList.add('matched');
    btn.classList.add('matched');
    first.disabled = true;
    btn.disabled = true;
    matchState.matchedPairs += 1;

    if (matchState.matchedPairs === matchState.totalPairs) {
      clearInterval(matchState.timerId);
      const elapsed = (performance.now() - matchState.startMs) / 1000;
      document.getElementById('match-timer').textContent = `${elapsed.toFixed(1)}s ✓`;
      if (!matchState.bestTimes[deckId] || elapsed < matchState.bestTimes[deckId]) {
        matchState.bestTimes[deckId] = elapsed;
        document.getElementById('match-best').textContent = `Best: ${elapsed.toFixed(1)}s`;
      }
      recordStudyActivity();
      showToast(`¡Terminado en ${elapsed.toFixed(1)}s!`);
    }
  } else {
    first.classList.remove('selected');
    first.classList.add('mismatch');
    btn.classList.add('mismatch');
    setTimeout(() => {
      first.classList.remove('mismatch');
      btn.classList.remove('mismatch');
    }, 380);
  }
}

// ==================== GRAMMAR GUIDE ====================
function renderGrammarGuides(filterText = '') {
  const q = filterText.trim().toLowerCase();
  const grid = document.getElementById('grammar-grid');
  const items = GRAMMAR_GUIDES.filter((g) => {
    if (!q) return true;
    return (
      g.title.toLowerCase().includes(q) ||
      g.badge.toLowerCase().includes(q) ||
      g.summary.toLowerCase().includes(q) ||
      g.points.some((p) => p.label.toLowerCase().includes(q) || p.text.toLowerCase().includes(q))
    );
  });

  grid.innerHTML = items
    .map(
      (g) => `
      <article class="grammar-card">
        <div>
          <span class="topic-tag">${escapeHtml(g.badge)}</span>
          <h3>${escapeHtml(g.title)}</h3>
        </div>
        <p class="grammar-summary">${escapeHtml(g.summary)}</p>
        <ul class="grammar-points">
          ${g.points.map((p) => `<li><strong>${escapeHtml(p.label)}:</strong> ${escapeHtml(p.text)}</li>`).join('')}
        </ul>
      </article>
    `
    )
    .join('');
}

function initExtraEvents() {
  document.getElementById('conj-tense').addEventListener('change', (e) => {
    conjState.tense = e.target.value;
    nextConjQuestion();
  });
  document.getElementById('conj-group').addEventListener('change', (e) => {
    conjState.group = e.target.value;
    nextConjQuestion();
  });
  document.getElementById('conj-vosotros').addEventListener('change', (e) => {
    conjState.vosotros = e.target.checked;
    nextConjQuestion();
  });
  document.getElementById('conj-check-btn').addEventListener('click', checkConjAnswer);
  document.getElementById('conj-next-btn').addEventListener('click', nextConjQuestion);
  document.getElementById('conj-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      conjState.answered ? nextConjQuestion() : checkConjAnswer();
    }
  });
  document.getElementById('conj-speak-btn').addEventListener('click', () => {
    if (conjState.current) speakSpanish(conjState.current.verb.infinitive);
  });
  document.getElementById('conj-accent-bar').addEventListener('click', (e) => {
    const key = e.target.closest('.accent-key');
    if (!key) return;
    insertCharAtCursor(document.getElementById('conj-input'), key.dataset.char);
  });

  document.getElementById('match-restart-btn').addEventListener('click', startMatchSprint);
  document.getElementById('grammar-search').addEventListener('input', (e) => {
    renderGrammarGuides(e.target.value);
  });
}

// ==================== BOOT ====================
applyTheme();
renderTopbar();
populateGrammarTopics();
populateDeckSelects();
syncQuizModeUI();
renderDashboard();
initEvents();
initExtraEvents();
