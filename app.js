/**
 * Zombie Survival Quiz — Prototype
 * Data-driven; questions and config in data/*.json
 */

(function () {
  const PERSONALITY_LABELS = {
    hoarder: 'Hoarder',
    runner: 'Runner',
    bunkerer: 'Bunkerer',
    hider: 'Hider',
    lone_wolf: 'Lone Wolf',
    team_player: 'Team Player',
    follower: 'Follower',
    back_stabber: 'Back-Stabber',
    medic: 'Medic',
    fighter: 'Fighter',
    looter: 'Looter',
    strategist: 'Strategist'
  };

  let config = null;
  let questions = [];
  let state = {
    phaseOrder: [],
    questionsByPhase: {},
    currentPhaseIndex: 0,
    questionIndexInPhase: 0,
    branchQueue: [],
    hasGroup: false,
    personality: {},
    morale: 50,
    risk: 0,
    practicality: 50
  };

  const $ = (id) => document.getElementById(id);
  const screenStart = $('screen-start');
  const screenQuiz = $('screen-quiz');
  const screenResults = $('screen-results');
  const btnStart = $('btn-start');
  const phaseName = $('phase-name');
  const progress = $('progress');
  const questionText = $('question-text');
  const optionsList = $('options');
  const longevityEl = $('longevity');
  const personalityEl = $('personality');
  const btnRestart = $('btn-restart');
  const choiceFeedback = $('choice-feedback');

  function showScreen(screen) {
    [screenStart, screenQuiz, screenResults].forEach(el => {
      el.hidden = true;
      el.classList.remove('screen--active');
    });
    screen.hidden = false;
    screen.classList.add('screen--active');
  }

  function initPersonality() {
    const dims = config.personalityDimensions || { A: [], B: [], C: [] };
    const types = [...dims.A, ...dims.B, ...dims.C];
    types.forEach(t => { state.personality[t] = 0; });
  }

  function getOrderedPhases() {
    const phases = (config.phases || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    return phases.map(p => p.id);
  }

  function buildQuestionsByPhase() {
    const order = getOrderedPhases();
    const byPhase = {};
    order.forEach(id => { byPhase[id] = []; });
    questions.filter(q => !q.branch && order.includes(q.phase)).forEach(q => {
      if (byPhase[q.phase]) byPhase[q.phase].push(q);
    });
    state.phaseOrder = order;
    state.questionsByPhase = byPhase;
  }

  function getQuestionById(id) {
    return questions.find(q => q.id === id) || null;
  }

  function getCurrentQuestion() {
    const phaseId = state.phaseOrder[state.currentPhaseIndex];
    if (!phaseId) return null;
    const list = state.questionsByPhase[phaseId] || [];
    return list[state.questionIndexInPhase] || null;
  }

  function getResolvedCurrentQuestion() {
    if (state.branchQueue.length > 0) {
      const q = getQuestionById(state.branchQueue[0]);
      if (q) return q;
    }
    return getCurrentQuestion();
  }

  function getCurrentPhaseInfo() {
    if (state.branchQueue.length > 0 && config.branches) {
      const firstId = state.branchQueue[0];
      const q = getQuestionById(firstId);
      const branchId = q && q.branch;
      const branch = branchId && config.branches[branchId];
      if (branch && branch.name) return { id: branchId, name: branch.name };
    }
    const phaseId = state.phaseOrder[state.currentPhaseIndex];
    const phases = config.phases || [];
    return phases.find(p => p.id === phaseId) || { id: phaseId, name: phaseId };
  }

  function getTotalQuestionCount() {
    return state.phaseOrder.reduce((sum, id) => sum + (state.questionsByPhase[id] || []).length, 0);
  }

  function getAnsweredCount() {
    let count = 0;
    for (let pi = 0; pi < state.phaseOrder.length; pi++) {
      const list = state.questionsByPhase[state.phaseOrder[pi]] || [];
      if (pi < state.currentPhaseIndex) count += list.length;
      else if (pi === state.currentPhaseIndex) count += state.questionIndexInPhase;
      else break;
    }
    return count;
  }

  function applyEffects(effects) {
    if (!effects) return;
    const stats = config.initialStats || {};
    ['morale', 'risk', 'practicality'].forEach(stat => {
      if (effects[stat] != null) {
        if (stat === 'morale') state.morale = Math.max(0, Math.min(100, state.morale + effects[stat]));
        if (stat === 'risk') state.risk = Math.max(0, state.risk + effects[stat]);
        if (stat === 'practicality') state.practicality = Math.max(0, Math.min(100, state.practicality + effects[stat]));
      }
    });
    Object.keys(effects).forEach(key => {
      if (state.personality[key] != null) state.personality[key] += effects[key];
    });
  }

  function advanceMain() {
    const phaseId = state.phaseOrder[state.currentPhaseIndex];
    const list = state.questionsByPhase[phaseId] || [];
    if (state.questionIndexInPhase + 1 < list.length) {
      state.questionIndexInPhase++;
      renderQuestion();
      return;
    }
    state.questionIndexInPhase = 0;
    state.currentPhaseIndex++;
    if (state.currentPhaseIndex < state.phaseOrder.length) {
      renderQuestion();
    } else {
      showResults();
    }
  }

  function advance() {
    advanceMain();
  }

  function getResolvedQuestionVariant(q) {
    if (!q) return null;
    const useSolo = !state.hasGroup;
    return {
      text: (useSolo && q.textSolo) ? q.textSolo : q.text,
      options: (useSolo && q.optionsSolo) ? q.optionsSolo : (q.options || [])
    };
  }

  function renderQuestion() {
    const q = getResolvedCurrentQuestion();
    if (!q) {
      showResults();
      return;
    }
    const variant = getResolvedQuestionVariant(q);
    const text = variant.text;
    const opts = variant.options;
    const phaseInfo = getCurrentPhaseInfo();
    phaseName.textContent = phaseInfo.name || phaseInfo.id;
    const total = getTotalQuestionCount();
    const answered = getAnsweredCount();
    progress.textContent = state.branchQueue.length > 0 ? `— / ${total}` : `${answered + 1} / ${total}`;
    questionText.textContent = text;
    optionsList.innerHTML = '';
    choiceFeedback.hidden = true;
    choiceFeedback.textContent = '';
    opts.forEach(opt => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        const currentQ = getResolvedCurrentQuestion();
        applyEffects(opt.effects);
        if (opt.addToGroup) state.hasGroup = true;
        function step() {
          if (currentQ.branch) {
            state.branchQueue.shift();
            renderQuestion();
          } else {
            if (opt.branchId && config.branches && config.branches[opt.branchId]) {
              advanceMain();
              state.branchQueue = config.branches[opt.branchId].questionIds.slice();
              renderQuestion();
            } else {
              advanceMain();
            }
          }
        }
        if (opt.feedback) {
          choiceFeedback.textContent = opt.feedback;
          choiceFeedback.hidden = false;
          setTimeout(step, 1500);
        } else {
          step();
        }
      });
      li.appendChild(btn);
      optionsList.appendChild(li);
    });
  }

  function combinedSurvivalScore() {
    const m = state.morale;
    const p = state.practicality;
    const r = state.risk;
    const raw = m + p - r;
    return Math.round(Math.max(0, Math.min(100, (raw / 2))));
  }

  function getLongevityBand(score) {
    const bands = config.simpleLongevityBands || config.longevityBands || [];
    const band = bands.find(b => b.minScore != null && score >= b.minScore && score <= b.maxScore);
    return band || bands[bands.length - 1];
  }

  function getDominantType(dimensionKey) {
    const types = (config.personalityDimensions && config.personalityDimensions[dimensionKey]) || [];
    let best = null;
    let bestScore = -1;
    types.forEach(t => {
      const s = state.personality[t] || 0;
      if (s > bestScore) {
        bestScore = s;
        best = t;
      }
    });
    return best || types[0];
  }

  function showResults() {
    const score = combinedSurvivalScore();
    const band = getLongevityBand(score);
    longevityEl.textContent = `Survival: ${band.display}`;
    const a = getDominantType('A');
    const b = getDominantType('B');
    const c = getDominantType('C');
    const labelA = PERSONALITY_LABELS[a] || a;
    const labelB = PERSONALITY_LABELS[b] || b;
    const labelC = PERSONALITY_LABELS[c] || c;
    personalityEl.innerHTML = `
      <p class="personality-sentence">You are a <strong>${labelA}</strong> who acts as a <strong>${labelB}</strong> and fills the <strong>${labelC}</strong> role.</p>
    `;
    showScreen(screenResults);
  }

  function resetState() {
    const initial = config.initialStats || {};
    state.currentPhaseIndex = 0;
    state.questionIndexInPhase = 0;
    state.branchQueue = [];
    state.hasGroup = false;
    state.morale = initial.morale ?? 50;
    state.risk = initial.risk ?? 0;
    state.practicality = initial.practicality ?? 50;
    initPersonality();
  }

  async function loadData() {
    const [configRes, questionsRes] = await Promise.all([
      fetch('data/config.json'),
      fetch('data/questions.json')
    ]);
    if (!configRes.ok || !questionsRes.ok) throw new Error('Failed to load data');
    config = await configRes.json();
    questions = await questionsRes.json();
  }

  function startQuiz() {
    resetState();
    buildQuestionsByPhase();
    renderQuestion();
    showScreen(screenQuiz);
  }

  async function init() {
    try {
      await loadData();
      btnStart.addEventListener('click', startQuiz);
      btnRestart.addEventListener('click', startQuiz);
    } catch (e) {
      document.body.innerHTML = '<p style="color:#c44;padding:1rem;">Failed to load quiz data. Check that data/config.json and data/questions.json exist.</p>';
    }
  }

  init();
})();
