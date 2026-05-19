'use strict';

const STORAGE_KEY = 'atg_tracker_v1';
const DEFAULT_BW = 75;

const DEFAULT_EXERCISES = [
  // WORKOUT A
  { name: 'ATG Split Squat', category: 'lower_strength', workout: 'A',
    standardValue: 18.75, standardUnit: 'kg_per_hand', standardDescription: 'Author: 25% BW (~19 kg) pro Hand × 8 Reps',
    repRange: [8,12], progressionIncrement: 1, currentWeight: 15,
    bodyweightExercise: false, bwScaleFactor: 0.25, notes: 'Author-Standard: DB per Hand. Goblet-Variante = anderer Wert' },
  { name: 'Slant Board Squat', category: 'lower_strength', workout: 'A',
    standardValue: 18.75, standardUnit: 'kg_per_hand', standardDescription: 'Author: 25% BW (~19 kg) hinter Rücken × 20 Reps',
    repRange: [10,20], progressionIncrement: 1, currentWeight: 0,
    bodyweightExercise: false, bwScaleFactor: 0.25, notes: 'Article: 25% BW behind back × 20 reps' },
  { name: 'Tibialis Raise', category: 'lower_mobility', workout: 'A',
    standardValue: 25, standardUnit: 'kg', standardDescription: 'Kettlebell-Variante ~25 kg × 15 Reps (Tib-Bar wäre 20% BW = 15 kg)',
    repRange: [15,25], progressionIncrement: 2.5, currentWeight: 25,
    bodyweightExercise: false, bwScaleFactor: 0.33, notes: 'Höher als Article-Standard wegen Kettlebell-Hebelarm' },
  { name: 'Calf Raise (single leg)', category: 'lower_mobility', workout: 'A',
    standardValue: 18.75, standardUnit: 'kg', standardDescription: 'Author: 25% BW (~19 kg) in Hand × 10 Reps single leg',
    repRange: [8,12], progressionIncrement: 2.5, currentWeight: 20,
    bodyweightExercise: false, bwScaleFactor: 0.25, notes: 'Zusatzgewicht in Hand, single leg' },
  { name: 'Incline Bench Press (DB)', category: 'upper_push', workout: 'A',
    standardValue: 28.125, standardUnit: 'kg_per_hand', standardDescription: 'Author: 37.5% BW (~28 kg) pro Hand × 8 Reps @ 30°',
    repRange: [6,10], progressionIncrement: 2, currentWeight: 24,
    bodyweightExercise: false, bwScaleFactor: 0.375, notes: '' },
  { name: 'Overhead Press (DB)', category: 'upper_push', workout: 'both',
    standardValue: 27, standardUnit: 'kg_per_hand', standardDescription: '27 kg pro Hand (kein Article-Standard, eigenes Ziel)',
    repRange: [8,10], progressionIncrement: 1, currentWeight: 15,
    bodyweightExercise: false, bwScaleFactor: null, notes: 'Nicht im ATG-Article' },
  { name: 'Dumbbell External Rotation', category: 'prehab', workout: 'A',
    standardValue: 10, standardUnit: 'kg', standardDescription: '10 kg × 12-15 Reps (eigenes Ziel)',
    repRange: [12,15], progressionIncrement: 1, currentWeight: 4,
    bodyweightExercise: false, bwScaleFactor: null, notes: 'Nicht im ATG-Article' },
  { name: 'Trap 3 Raise', category: 'prehab', workout: 'A',
    standardValue: 8, standardUnit: 'kg', standardDescription: '8 kg × 12 (eigenes Ziel)',
    repRange: [12,15], progressionIncrement: 1, currentWeight: 3,
    bodyweightExercise: false, bwScaleFactor: null, notes: 'Nicht im ATG-Article' },

  // WORKOUT B
  { name: 'Chin Ups', category: 'upper_pull', workout: 'B',
    standardValue: 10, standardUnit: 'reps', standardDescription: 'Author: ≥10 saubere Reps BW (Pull Up Standard)',
    repRange: [5,10], progressionIncrement: 1, currentWeight: 5,
    bodyweightExercise: true, bwScaleFactor: null, notes: 'currentWeight = max BW-Reps. Bei 10+ → Zusatzgewicht überlegen' },
  { name: 'Seated Row', category: 'upper_pull', workout: 'B',
    standardValue: 75, standardUnit: 'kg', standardDescription: '75 kg (eigenes Ziel, nicht im Article)',
    repRange: [8,12], progressionIncrement: 2.5, currentWeight: 45,
    bodyweightExercise: false, bwScaleFactor: null, notes: '' },
  { name: 'Lying Leg Curl', category: 'lower_strength', workout: 'B',
    standardValue: 60, standardUnit: 'kg', standardDescription: '60 kg Maschine (Article-Ziel wäre Nordic: 5 saubere Reps BW)',
    repRange: [8,12], progressionIncrement: 2.5, currentWeight: 40,
    bodyweightExercise: false, bwScaleFactor: null, notes: 'Author-Standard wäre Nordic Curl-Progression statt Maschine' },
  { name: 'Back Extension', category: 'lower_strength', workout: 'B',
    standardValue: 18.75, standardUnit: 'kg', standardDescription: 'Author: 25% BW (~19 kg) × 20 Reps',
    repRange: [15,20], progressionIncrement: 2.5, currentWeight: 16,
    bodyweightExercise: false, bwScaleFactor: 0.25, notes: 'Zusatzgewicht in Hand/auf Brust' },
  { name: 'Jefferson Curl', category: 'lower_mobility', workout: 'B',
    standardValue: 75, standardUnit: 'kg', standardDescription: 'BW × 8 Reps (eigenes Ziel, nicht im Article)',
    repRange: [8,10], progressionIncrement: 1, currentWeight: 20,
    bodyweightExercise: false, bwScaleFactor: 1.0, notes: 'vorsichtige Progression!' },
  { name: 'Dips', category: 'upper_push', workout: 'B',
    standardValue: 10, standardUnit: 'reps', standardDescription: '10 saubere Reps BW (analog zu Pull Up)',
    repRange: [6,12], progressionIncrement: 1, currentWeight: 5,
    bodyweightExercise: true, bwScaleFactor: null, notes: 'currentWeight = max BW-Reps. Bei 10+ → Zusatzgewicht überlegen' },
  { name: 'Hanging Leg Raises', category: 'core', workout: 'B',
    standardValue: 10, standardUnit: 'reps', standardDescription: '10 Reps Toes-to-Bar',
    repRange: [4,10], progressionIncrement: 1, currentWeight: 4,
    bodyweightExercise: true, bwScaleFactor: null, notes: 'currentWeight = max Reps' },
  { name: 'Reverse Fly Machine', category: 'prehab', workout: 'B',
    standardValue: 15, standardUnit: 'kg', standardDescription: '15 kg (eigenes Ziel, nicht im Article)',
    repRange: [12,15], progressionIncrement: 2.5, currentWeight: 7.5,
    bodyweightExercise: false, bwScaleFactor: null, notes: '' },
];

const PREHAB_NAMES = new Set(['Dumbbell External Rotation','Trap 3 Raise','Reverse Fly Machine']);

// ===== STATE =====
let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (!s.bodyweightHistory) {
        s.bodyweightHistory = [{ date: new Date().toISOString(), weight: s.bodyweight || DEFAULT_BW }];
      }
      return s;
    }
  } catch (e) { console.warn('load fail', e); }
  return defaultState();
}

function defaultState() {
  return {
    bodyweight: DEFAULT_BW,
    bodyweightHistory: [{ date: new Date().toISOString(), weight: DEFAULT_BW }],
    timerDefault: 90,
    exercises: structuredClone(DEFAULT_EXERCISES),
    sessions: [],
    progressionHistory: {},
    lastWorkout: null,
    floorHistory: []
  };
}

function logBodyweight(weight) {
  if (!state.bodyweightHistory) state.bodyweightHistory = [];
  state.bodyweightHistory.push({ date: new Date().toISOString(), weight });
  state.bodyweight = weight;
  state.exercises.forEach(ex => {
    if (ex.bwScaleFactor != null) {
      ex.standardValue = +(weight * ex.bwScaleFactor).toFixed(2);
    }
  });
  saveState();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ===== PROGRESS / FLOOR =====
function progressOf(ex) {
  const bw = state.bodyweight;
  if (ex.standardUnit === 'reps') {
    return ex.standardValue > 0 ? (ex.currentWeight / ex.standardValue) * 100 : 0;
  }
  if (ex.bodyweightExercise && ex.standardUnit === 'kg_added') {
    return ((bw + ex.currentWeight) / (bw + 0.5 * bw)) * 100;
  }
  if (ex.standardValue <= 0) return 0;
  return (ex.currentWeight / ex.standardValue) * 100;
}

function floorFromMin(min) {
  return Math.floor(min / 10) * 10 + 10;
}

function currentFloor() {
  const progs = state.exercises.map(progressOf);
  if (!progs.length) return 10;
  const min = Math.min(...progs);
  return floorFromMin(min);
}

function weakestExercise() {
  let weakest = null;
  let lowest = Infinity;
  state.exercises.forEach(ex => {
    const p = progressOf(ex);
    if (p < lowest) { lowest = p; weakest = ex; }
  });
  return { exercise: weakest, progress: lowest };
}

function exercisesUnderFloor(floor) {
  return state.exercises.filter(ex => progressOf(ex) < floor);
}

function barColor(p) {
  if (p >= 100) return 'var(--accent-amber)';
  if (p >= 70) return 'var(--good)';
  if (p >= 30) return 'var(--warn)';
  return 'var(--danger)';
}

// ===== WORKOUT BUILD =====
function buildWorkout(type) {
  const floor = currentFloor();

  let list = state.exercises.filter(ex => ex.workout === type || ex.workout === 'both');

  list = list.map(ex => ({
    ex,
    progress: progressOf(ex),
    sets: progressOf(ex) < floor ? 3 : 2
  }));

  list.sort((a, b) => {
    const aPre = PREHAB_NAMES.has(a.ex.name) ? 1 : 0;
    const bPre = PREHAB_NAMES.has(b.ex.name) ? 1 : 0;
    if (aPre !== bPre) return aPre - bPre;
    return a.progress - b.progress;
  });

  // Jefferson Curl not pos 1 or 2
  const jcIdx = list.findIndex(x => x.ex.name === 'Jefferson Curl');
  if (jcIdx >= 0 && jcIdx < 2 && list.length >= 3) {
    const [jc] = list.splice(jcIdx, 1);
    list.splice(2, 0, jc);
  }

  return { type, floor, items: list };
}

function nextWorkoutType() {
  if (!state.lastWorkout) return 'A';
  return state.lastWorkout === 'A' ? 'B' : 'A';
}

// ===== PROGRESSION =====
function processProgression(session) {
  const result = [];
  session.entries.forEach(entry => {
    const ex = state.exercises.find(e => e.name === entry.exerciseName);
    if (!ex) return;
    const completedSets = entry.sets.filter(s => s.completed);
    if (!completedSets.length) {
      result.push({ name: ex.name, action: 'skipped', delta: 0, before: ex.currentWeight });
      return;
    }
    const [minR, maxR] = ex.repRange;
    const allAtMax = completedSets.every(s => s.reps >= maxR);
    const allAboveMin = completedSets.every(s => s.reps >= minR);
    const anyBelowMin = completedSets.some(s => s.reps < minR);

    // history
    if (!state.progressionHistory[ex.name]) state.progressionHistory[ex.name] = [];
    const hist = state.progressionHistory[ex.name];
    hist.push({ date: session.date, allMax: allAtMax, anyBelowMin });
    if (hist.length > 10) hist.shift();

    const before = ex.currentWeight;
    const progressPct = progressOf(ex);

    // Bodyweight special: ≥12 reps all sets → suggest adding weight (for currentWeight=0)
    if (ex.bodyweightExercise && ex.standardUnit === 'kg_added' && ex.currentWeight === 0) {
      if (completedSets.every(s => s.reps >= 12)) {
        ex.currentWeight = ex.progressionIncrement;
        result.push({ name: ex.name, action: 'add_weight', delta: ex.progressionIncrement, before, after: ex.currentWeight });
        return;
      }
    }
    // Reps-based progression (HLR, BW Chin Ups, BW Dips, etc.)
    if (ex.standardUnit === 'reps') {
      const maxReps = Math.max(...completedSets.map(s => s.reps));
      if (maxReps > ex.currentWeight) {
        const after = maxReps;
        ex.currentWeight = after;
        result.push({ name: ex.name, action: 'up', delta: after - before, before, after });
      } else {
        result.push({ name: ex.name, action: 'hold', delta: 0, before, after: before });
      }
      return;
    }

    // Conservative rule for ≥100%: need 2 consecutive allMax
    if (progressPct >= 100) {
      const last2 = hist.slice(-2);
      if (last2.length === 2 && last2.every(h => h.allMax)) {
        ex.currentWeight = +(ex.currentWeight + ex.progressionIncrement).toFixed(2);
        result.push({ name: ex.name, action: 'up', delta: ex.progressionIncrement, before, after: ex.currentWeight, note: 'conservative' });
      } else {
        result.push({ name: ex.name, action: 'hold', delta: 0, before, after: before });
      }
      return;
    }

    // Deload: 2 consecutive below-min
    const last2 = hist.slice(-2);
    if (last2.length === 2 && last2.every(h => h.anyBelowMin)) {
      ex.currentWeight = Math.max(0, +(ex.currentWeight - ex.progressionIncrement).toFixed(2));
      result.push({ name: ex.name, action: 'down', delta: -ex.progressionIncrement, before, after: ex.currentWeight });
      return;
    }

    if (allAtMax) {
      ex.currentWeight = +(ex.currentWeight + ex.progressionIncrement).toFixed(2);
      result.push({ name: ex.name, action: 'up', delta: ex.progressionIncrement, before, after: ex.currentWeight });
    } else if (allAboveMin) {
      result.push({ name: ex.name, action: 'hold', delta: 0, before, after: before });
    } else {
      result.push({ name: ex.name, action: 'hold', delta: 0, before, after: before, note: 'unter min' });
    }
  });
  return result;
}

// ===== NAV =====
function nav(target) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + target);
  if (el) el.classList.add('active');
  window.scrollTo(0, 0);
  if (target === 'home') renderHome();
  if (target === 'workout') renderWorkout();
  if (target === 'stats') renderStats();
  if (target === 'settings') renderSettings();
}

document.addEventListener('click', e => {
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) nav(navBtn.dataset.nav);
});

// ===== HOME =====
function renderHome() {
  document.getElementById('homeBwInput').value = state.bodyweight;
  const floor = currentFloor();
  const { exercise: weakest, progress: lowest } = weakestExercise();
  const remaining = state.exercises.filter(ex => progressOf(ex) < floor).length;

  document.getElementById('floorValue').textContent = floor + '%';
  document.getElementById('floorWeakest').innerHTML = weakest
    ? `Schwächstes Glied: <strong>${escapeHtml(weakest.name)}</strong> bei ${lowest.toFixed(1)}%`
    : '—';
  document.getElementById('floorRemaining').innerHTML = remaining > 0
    ? `Bis Level-Up: <strong>${remaining}</strong> Übung${remaining===1?'':'en'} unter ${floor}%`
    : `<strong>Alle Übungen über Floor!</strong>`;

  // last session
  const last = state.sessions[state.sessions.length - 1];
  document.getElementById('statLast').textContent = last
    ? `${last.workoutType} · ${formatDate(last.date)}`
    : '—';
  document.getElementById('statStreak').textContent = calcStreak();

  // list
  const list = document.getElementById('exerciseList');
  const sorted = [...state.exercises].map(ex => ({ ex, p: progressOf(ex) }))
    .sort((a, b) => a.p - b.p);
  const scaleMax = Math.max(100, floor + 10);
  const floorLeft = (floor / scaleMax) * 100;
  list.innerHTML = sorted.map(({ex, p}) => {
    const w = Math.max(0, Math.min(scaleMax, p)) / scaleMax * 100;
    const cls = p >= 100 ? 'pct maxed' : 'pct';
    const fillColor = barColor(p);
    return `
      <div class="exercise-row">
        <div class="top">
          <span class="name">${escapeHtml(ex.name)}</span>
          <span class="${cls}">${p.toFixed(1)}%</span>
          <button class="info-btn" data-info="${escapeAttr(ex.name)}" aria-label="Info">i</button>
        </div>
        <div class="meta">
          <span>${escapeHtml(currentDisplay(ex))}</span>
          <span class="target">→ ${escapeHtml(nextSessionTarget(ex))}</span>
        </div>
        <div class="bar-wrap">
          <div class="bar-fill" style="width:${w}%;background:${fillColor}"></div>
          <div class="bar-floor-line" style="left:${floorLeft}%"></div>
        </div>
      </div>`;
  }).join('');
}

document.getElementById('exerciseList').addEventListener('click', e => {
  const btn = e.target.closest('[data-info]');
  if (btn) { e.stopPropagation(); openInfoModal(btn.dataset.info); }
});

function nextSessionTarget(ex) {
  const maxR = ex.repRange[1];
  if (ex.standardUnit === 'reps') {
    const target = ex.currentWeight + 1;
    return ex.bodyweightExercise ? `${target}+ Reps BW` : `${target}+ Reps`;
  }
  if (ex.bodyweightExercise && ex.standardUnit === 'kg_added' && ex.currentWeight === 0) {
    return `12+ Reps BW`;
  }
  if (ex.standardUnit === 'kg_per_hand') {
    return `${maxR}×${ex.currentWeight} kg/H`;
  }
  if (ex.bodyweightExercise && ex.standardUnit === 'kg_added') {
    return `${maxR}×(BW+${ex.currentWeight} kg)`;
  }
  return `${maxR}×${ex.currentWeight} kg`;
}

function currentDisplay(ex) {
  if (ex.standardUnit === 'reps') {
    return ex.bodyweightExercise ? `${ex.currentWeight} Reps BW` : `${ex.currentWeight} Reps`;
  }
  if (ex.bodyweightExercise && ex.standardUnit === 'kg_added') {
    return ex.currentWeight === 0 ? 'BW' : `BW + ${ex.currentWeight} kg`;
  }
  if (ex.standardUnit === 'kg_per_hand') return `${ex.currentWeight} kg/Hand`;
  return `${ex.currentWeight} ${ex.standardUnit || 'kg'}`;
}

function calcStreak() {
  if (!state.sessions.length) return 0;
  const days = new Set(state.sessions.map(s => s.date.slice(0,10)));
  let streak = 0;
  let d = new Date();
  for (let i = 0; i < 365; i++) {
    const key = d.toISOString().slice(0,10);
    if (days.has(key)) { streak++; }
    else if (streak > 0) break;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

document.getElementById('btnStartWorkout').addEventListener('click', () => {
  currentWorkoutType = nextWorkoutType();
  nav('workout');
});

document.querySelectorAll('[data-bw-step]').forEach(b => {
  b.addEventListener('click', () => {
    const el = document.getElementById('homeBwInput');
    const cur = parseFloat(el.value) || state.bodyweight;
    const step = parseFloat(b.dataset.bwStep);
    el.value = +(cur + step).toFixed(1);
  });
});

document.getElementById('btnHomeBwSave').addEventListener('click', () => {
  const v = parseFloat(document.getElementById('homeBwInput').value);
  if (!v || v <= 0) return;
  logBodyweight(v);
  renderHome();
});

// ===== WORKOUT =====
let currentWorkoutType = 'A';
let currentWorkoutDraft = null; // { type, entries: { exName -> { sets:[{w,r,c}], notes } } }

function renderWorkout() {
  if (!currentWorkoutDraft || currentWorkoutDraft.type !== currentWorkoutType) {
    initWorkoutDraft(currentWorkoutType);
  }
  const built = buildWorkout(currentWorkoutType);
  document.getElementById('workoutTitle').textContent = 'Workout ' + currentWorkoutType + ' · Floor ' + built.floor + '%';
  document.querySelectorAll('.tog-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.wt === currentWorkoutType);
  });

  const container = document.getElementById('workoutExercises');
  container.innerHTML = built.items.map((it, idx) => {
    const ex = it.ex;
    const draft = currentWorkoutDraft.entries[ex.name];
    const setsHtml = draft.sets.map((s, si) => `
      <div class="set-row" data-ex="${escapeAttr(ex.name)}" data-si="${si}">
        <div class="lbl">${si+1}</div>
        <div class="input-stepper">
          <button data-act="w-">−</button>
          <input type="number" inputmode="decimal" step="${ex.progressionIncrement}" value="${s.weight}" data-field="weight">
          <button data-act="w+">+</button>
        </div>
        <div class="input-stepper">
          <button data-act="r-">−</button>
          <input type="number" inputmode="numeric" step="1" value="${s.reps}" data-field="reps">
          <button data-act="r+">+</button>
        </div>
        <button class="check-btn ${s.completed?'done':''}" data-act="check">${s.completed?'✓':'○'}</button>
      </div>
    `).join('');

    const unit = ex.standardUnit === 'reps' ? 'reps'
      : ex.bodyweightExercise && ex.standardUnit === 'kg_added' ? 'kg Zusatz'
      : ex.standardUnit === 'kg_per_hand' ? 'kg/Hand'
      : ex.standardUnit || 'kg';

    return `
      <div class="wo-ex ${idx<3?'open':''}" data-ex="${escapeAttr(ex.name)}">
        <div class="wo-ex-head" data-act="toggle">
          <span class="num">${idx+1}</span>
          <div class="title">
            <div class="n">${escapeHtml(ex.name)}</div>
            <div class="s">${it.progress.toFixed(0)}% · <span class="target-inline">→ ${escapeHtml(nextSessionTarget(ex))}</span></div>
          </div>
          <button class="info-btn" data-info="${escapeAttr(ex.name)}" aria-label="Info">i</button>
          <span class="badge ${it.sets===3?'build':''}">${it.sets} Sätze</span>
        </div>
        <div class="wo-ex-body">
          <div class="wo-ex-target">
            <strong>${currentDisplay(ex)}</strong> × ${ex.repRange[0]}-${ex.repRange[1]} Reps · ${unit}
          </div>
          ${setsHtml}
          <textarea class="notes-input" placeholder="Notizen…" data-ex="${escapeAttr(ex.name)}" data-field="notes">${escapeHtml(draft.notes || '')}</textarea>
        </div>
      </div>`;
  }).join('');
}

function initWorkoutDraft(type) {
  const built = buildWorkout(type);
  const entries = {};
  built.items.forEach(it => {
    const ex = it.ex;
    const isReps = ex.standardUnit === 'reps';
    const initW = isReps ? 0 : ex.currentWeight;
    const initR = isReps ? ex.currentWeight : Math.round((ex.repRange[0] + ex.repRange[1]) / 2);
    entries[ex.name] = {
      sets: Array.from({length: it.sets}, () => ({ weight: initW, reps: initR, completed: false })),
      notes: ''
    };
  });
  currentWorkoutDraft = { type, entries };
}

document.querySelectorAll('.tog-btn').forEach(b => {
  b.addEventListener('click', () => {
    currentWorkoutType = b.dataset.wt;
    currentWorkoutDraft = null;
    renderWorkout();
  });
});

document.getElementById('workoutExercises').addEventListener('click', e => {
  const infoBtn = e.target.closest('[data-info]');
  if (infoBtn) { e.stopPropagation(); openInfoModal(infoBtn.dataset.info); return; }
  const setRow = e.target.closest('.set-row');
  const head = e.target.closest('.wo-ex-head');
  if (head && !setRow) {
    head.parentElement.classList.toggle('open');
    return;
  }
  if (!setRow) return;
  const exName = setRow.dataset.ex;
  const si = +setRow.dataset.si;
  const draft = currentWorkoutDraft.entries[exName];
  if (!draft) return;
  const set = draft.sets[si];
  const act = e.target.dataset.act;
  const ex = state.exercises.find(x => x.name === exName);
  if (!act) return;
  if (act === 'check') {
    set.completed = !set.completed;
    e.target.classList.toggle('done', set.completed);
    e.target.textContent = set.completed ? '✓' : '○';
    if (set.completed) startTimer(state.timerDefault);
    return;
  }
  const step = ex ? ex.progressionIncrement : 1;
  if (act === 'w+') { set.weight = +(set.weight + step).toFixed(2); setRow.querySelector('[data-field=weight]').value = set.weight; }
  if (act === 'w-') { set.weight = Math.max(0, +(set.weight - step).toFixed(2)); setRow.querySelector('[data-field=weight]').value = set.weight; }
  if (act === 'r+') { set.reps = set.reps + 1; setRow.querySelector('[data-field=reps]').value = set.reps; }
  if (act === 'r-') { set.reps = Math.max(0, set.reps - 1); setRow.querySelector('[data-field=reps]').value = set.reps; }
});

document.getElementById('workoutExercises').addEventListener('input', e => {
  const el = e.target;
  const setRow = el.closest('.set-row');
  if (setRow) {
    const draft = currentWorkoutDraft.entries[setRow.dataset.ex];
    const si = +setRow.dataset.si;
    const field = el.dataset.field;
    if (field === 'weight') draft.sets[si].weight = parseFloat(el.value) || 0;
    if (field === 'reps') draft.sets[si].reps = parseInt(el.value) || 0;
  }
  if (el.dataset.field === 'notes') {
    const draft = currentWorkoutDraft.entries[el.dataset.ex];
    if (draft) draft.notes = el.value;
  }
});

document.getElementById('btnFinishWorkout').addEventListener('click', () => {
  if (!currentWorkoutDraft) return;
  const floorBefore = currentFloor();
  const entries = Object.entries(currentWorkoutDraft.entries).map(([name, d]) => ({
    exerciseName: name,
    sets: d.sets,
    notes: d.notes
  }));
  const session = {
    date: new Date().toISOString(),
    workoutType: currentWorkoutDraft.type,
    entries
  };
  state.sessions.push(session);
  state.lastWorkout = session.workoutType;
  const progResult = processProgression(session);
  const floorAfter = currentFloor();
  state.floorHistory.push({ date: session.date, floor: floorAfter });
  saveState();
  showSummary(session, progResult, floorBefore, floorAfter);
  currentWorkoutDraft = null;
});

function showSummary(session, progResult, floorBefore, floorAfter) {
  const banner = floorAfter > floorBefore
    ? `<div class="banner-up">🎉 Floor-Level-Up: ${floorBefore}% → ${floorAfter}%</div>`
    : `<div style="font-size:14px;color:var(--text-dim);margin-bottom:12px;">Floor blieb bei ${floorAfter}%</div>`;
  const lines = progResult.map(r => {
    let cls = 'hold', sym = '·', txt = 'gehalten';
    if (r.action === 'up' || r.action === 'add_weight') { cls = 'up'; sym = '↑'; txt = `+${r.delta} → ${r.after}`; }
    if (r.action === 'down') { cls = 'down'; sym = '↓'; txt = `${r.delta} → ${r.after}`; }
    if (r.action === 'skipped') { txt = 'übersprungen'; }
    return `<div class="summary-line"><span class="name">${escapeHtml(r.name)}</span><span class="delta ${cls}">${sym} ${txt}</span></div>`;
  }).join('');
  document.getElementById('summaryTitle').textContent = `Session gespeichert · ${session.workoutType}`;
  document.getElementById('summaryBody').innerHTML = banner + lines;
  document.getElementById('summaryModal').classList.remove('hidden');
}

document.getElementById('btnSummaryClose').addEventListener('click', () => {
  document.getElementById('summaryModal').classList.add('hidden');
  nav('home');
});

// ===== TIMER =====
let timerInterval = null;
let timerRemaining = 0;
let timerTotal = 0;
let timerPaused = false;

function startTimer(seconds) {
  timerTotal = seconds;
  timerRemaining = seconds;
  timerPaused = false;
  document.getElementById('timerOverlay').classList.remove('hidden');
  updateTimerUI();
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (timerPaused) return;
    timerRemaining--;
    if (timerRemaining <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerRemaining = 0;
      updateTimerUI();
      timerDone();
      return;
    }
    updateTimerUI();
  }, 1000);
}

function updateTimerUI() {
  document.getElementById('timerDigits').textContent = timerRemaining;
  const c = 2 * Math.PI * 90;
  const frac = timerTotal > 0 ? timerRemaining / timerTotal : 0;
  document.getElementById('timerArc').setAttribute('stroke-dashoffset', c * (1 - frac));
}

function timerDone() {
  if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 400]);
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      const ctx = new AC();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.value = 880;
      g.gain.value = 0.3;
      o.start();
      setTimeout(() => { o.stop(); ctx.close(); }, 500);
    }
  } catch(e) {}
}

document.getElementById('btnTimer').addEventListener('click', () => startTimer(state.timerDefault));
document.querySelectorAll('.timer-presets button').forEach(b => {
  b.addEventListener('click', () => startTimer(+b.dataset.sec));
});
document.getElementById('btnTimerPause').addEventListener('click', e => {
  timerPaused = !timerPaused;
  e.target.textContent = timerPaused ? 'Weiter' : 'Pause';
});
document.getElementById('btnTimerReset').addEventListener('click', () => {
  timerRemaining = timerTotal;
  updateTimerUI();
});
document.getElementById('btnTimerClose').addEventListener('click', () => {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
  document.getElementById('timerOverlay').classList.add('hidden');
});

// ===== STATS =====
let chartRefs = {};

function renderStats() {
  // bodyweight history
  destroyChart('bw');
  const bwHist = state.bodyweightHistory || [];
  chartRefs.bw = new Chart(document.getElementById('chartBw'), {
    type: 'line',
    data: {
      labels: bwHist.map(h => formatDate(h.date)),
      datasets: [{
        label: 'BW (kg)',
        data: bwHist.map(h => h.weight),
        borderColor: '#f5b840',
        backgroundColor: 'rgba(245,184,64,0.12)',
        tension: 0.2,
        fill: true
      }]
    },
    options: chartOpts({})
  });

  // floor history
  destroyChart('floor');
  const floorData = state.floorHistory.map(h => ({ x: formatDate(h.date), y: h.floor }));
  if (floorData.length) {
    chartRefs.floor = new Chart(document.getElementById('chartFloor'), {
      type: 'line',
      data: {
        labels: floorData.map(d => d.x),
        datasets: [{
          label: 'Floor %',
          data: floorData.map(d => d.y),
          borderColor: '#f5b840',
          backgroundColor: 'rgba(245,184,64,0.12)',
          stepped: true,
          fill: true
        }]
      },
      options: chartOpts({})
    });
  }

  // progress bars
  destroyChart('progress');
  const sorted = [...state.exercises].map(ex => ({ name: ex.name, p: progressOf(ex) }))
    .sort((a,b) => a.p - b.p);
  const floor = currentFloor();
  const floorLinePlugin = {
    id: 'floorLine',
    afterDatasetsDraw(chart) {
      const x = chart.scales.x.getPixelForValue(floor);
      const top = chart.chartArea.top;
      const bottom = chart.chartArea.bottom;
      const ctx = chart.ctx;
      ctx.save();
      ctx.strokeStyle = '#fafafa';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, bottom);
      ctx.stroke();
      ctx.restore();
    }
  };
  const chartMax = Math.max(150, floor + 20);
  chartRefs.progress = new Chart(document.getElementById('chartProgress'), {
    type: 'bar',
    data: {
      labels: sorted.map(x => x.name),
      datasets: [{
        label: 'Progress %',
        data: sorted.map(x => Math.min(chartMax, x.p)),
        backgroundColor: sorted.map(x => x.p >= 100 ? '#f5b840' : x.p >= 70 ? '#65a30d' : x.p >= 30 ? '#d97706' : '#dc2626'),
        borderRadius: 2,
        borderSkipped: false
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { min: 0, max: chartMax, grid: { color: '#26262b' }, ticks: { color: '#71717a' } },
        y: { grid: { color: '#26262b' }, ticks: { color: '#a1a1aa', font: { size: 10 } } }
      }
    },
    plugins: [floorLinePlugin]
  });

  // volume per week
  destroyChart('volume');
  const weekly = computeWeeklyVolume();
  chartRefs.volume = new Chart(document.getElementById('chartVolume'), {
    type: 'bar',
    data: {
      labels: weekly.map(w => w.week),
      datasets: [{
        label: 'Volumen (Sätze)',
        data: weekly.map(w => w.sets),
        backgroundColor: '#f5b840',
        borderRadius: 2
      }]
    },
    options: chartOpts({})
  });

  // floor time list
  const fl = computeFloorTime();
  document.getElementById('floorTimeList').innerHTML = fl.map(f =>
    `<div class="floor-time-row"><span>${f.level}%</span><span>${f.weeks.toFixed(1)} Wochen</span></div>`
  ).join('') || '<div style="color:var(--text-dim)">Noch keine Daten</div>';

  // per exercise selector
  const sel = document.getElementById('exerciseChartSelect');
  sel.innerHTML = state.exercises.map(ex =>
    `<option value="${escapeAttr(ex.name)}">${escapeHtml(ex.name)}</option>`
  ).join('');
  renderExerciseChart(sel.value);
}

document.getElementById('exerciseChartSelect').addEventListener('change', e => {
  renderExerciseChart(e.target.value);
});

function renderExerciseChart(name) {
  destroyChart('exercise');
  const ex = state.exercises.find(x => x.name === name);
  const isReps = ex && ex.standardUnit === 'reps';
  const points = [];
  state.sessions.forEach(s => {
    const entry = s.entries.find(en => en.exerciseName === name);
    if (entry && entry.sets.length) {
      const done = entry.sets.filter(x => x.completed);
      if (!done.length) return;
      const v = isReps
        ? Math.max(...done.map(x => x.reps || 0), 0)
        : Math.max(...done.map(x => x.weight || 0), 0);
      points.push({ label: formatDate(s.date), v });
    }
  });
  chartRefs.exercise = new Chart(document.getElementById('chartExercise'), {
    type: 'line',
    data: {
      labels: points.map(p => p.label),
      datasets: [{
        label: name,
        data: points.map(p => p.v),
        borderColor: '#f5b840',
        backgroundColor: 'rgba(245,184,64,0.12)',
        fill: true,
        tension: 0.2
      }]
    },
    options: chartOpts({})
  });
}

function destroyChart(key) {
  if (chartRefs[key]) { chartRefs[key].destroy(); chartRefs[key] = null; }
}

function chartOpts({ yMax }) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#a1a1aa', font: { size: 11 } } } },
    scales: {
      x: { grid: { color: '#26262b' }, ticks: { color: '#71717a', font: { size: 10 } } },
      y: { min: 0, max: yMax, grid: { color: '#26262b' }, ticks: { color: '#71717a', font: { size: 10 } } }
    }
  };
}

function computeWeeklyVolume() {
  const map = {};
  state.sessions.forEach(s => {
    const wk = weekKey(s.date);
    let count = 0;
    s.entries.forEach(en => { count += en.sets.filter(x => x.completed).length; });
    map[wk] = (map[wk] || 0) + count;
  });
  return Object.entries(map).sort().map(([week, sets]) => ({ week, sets }));
}

function weekKey(iso) {
  const d = new Date(iso);
  const onejan = new Date(d.getFullYear(), 0, 1);
  const week = Math.ceil((((d - onejan) / 86400000) + onejan.getDay() + 1) / 7);
  return `${d.getFullYear()}-W${String(week).padStart(2,'0')}`;
}

function computeFloorTime() {
  if (!state.floorHistory.length) return [];
  const map = {};
  for (let i = 0; i < state.floorHistory.length; i++) {
    const cur = state.floorHistory[i];
    const next = state.floorHistory[i+1];
    const startMs = new Date(cur.date).getTime();
    const endMs = next ? new Date(next.date).getTime() : Date.now();
    const weeks = (endMs - startMs) / (1000*60*60*24*7);
    map[cur.floor] = (map[cur.floor] || 0) + weeks;
  }
  return Object.entries(map).sort((a,b) => +a[0]-+b[0]).map(([level, weeks]) => ({ level: +level, weeks }));
}

// ===== SETTINGS =====
function renderSettings() {
  document.getElementById('setBodyweight').value = state.bodyweight;
  document.getElementById('setTimer').value = state.timerDefault;
  const list = document.getElementById('exerciseEditList');
  list.innerHTML = state.exercises.map((ex, idx) => `
    <div class="exercise-edit-row" data-idx="${idx}">
      <div class="info">
        <div class="n">${escapeHtml(ex.name)}</div>
        <div class="m">${escapeHtml(currentDisplay(ex))} / ${escapeHtml(ex.standardDescription)}</div>
      </div>
      <span class="tag">${ex.workout}</span>
    </div>
  `).join('');
}

document.getElementById('btnSaveBodyweight').addEventListener('click', () => {
  const v = parseFloat(document.getElementById('setBodyweight').value);
  if (!v || v <= 0) return;
  const oldBw = state.bodyweight;
  logBodyweight(v);
  alert(`BW ${oldBw} → ${v} kg. Standards skaliert, Eintrag in Historie.`);
  renderSettings();
});

document.getElementById('btnSaveTimer').addEventListener('click', () => {
  const v = parseInt(document.getElementById('setTimer').value);
  if (v > 0) { state.timerDefault = v; saveState(); }
});

document.getElementById('exerciseEditList').addEventListener('click', e => {
  const row = e.target.closest('.exercise-edit-row');
  if (!row) return;
  openEditModal(+row.dataset.idx);
});

document.getElementById('btnAddExercise').addEventListener('click', () => openEditModal(-1));

let editIdx = -1;
function openEditModal(idx) {
  editIdx = idx;
  const ex = idx >= 0 ? state.exercises[idx] : {
    name: '', category: 'lower_strength', workout: 'A',
    standardValue: 0, standardUnit: 'kg', standardDescription: '',
    repRange: [8,12], progressionIncrement: 2.5, currentWeight: 0,
    bodyweightExercise: false, bwScaleFactor: null, notes: ''
  };
  document.getElementById('editModalTitle').textContent = idx >= 0 ? 'Übung bearbeiten' : 'Neue Übung';
  document.getElementById('btnEditDelete').style.display = idx >= 0 ? '' : 'none';
  const body = document.getElementById('editModalBody');
  body.innerHTML = `
    <div class="field"><label>Name</label><input id="ed-name" type="text" value="${escapeAttr(ex.name)}"></div>
    <div class="field-row">
      <div class="field"><label>Kategorie</label>
        <select id="ed-category">
          ${['lower_strength','lower_mobility','upper_push','upper_pull','core','prehab']
            .map(c => `<option value="${c}" ${c===ex.category?'selected':''}>${c}</option>`).join('')}
        </select>
      </div>
      <div class="field"><label>Workout</label>
        <select id="ed-workout">
          ${['A','B','both'].map(c => `<option value="${c}" ${c===ex.workout?'selected':''}>${c}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="field-row">
      <div class="field"><label>Standard-Wert</label><input id="ed-stdv" type="number" step="0.5" value="${ex.standardValue}"></div>
      <div class="field"><label>Unit</label>
        <select id="ed-unit">
          ${['kg','kg_per_hand','kg_added','BW%','reps'].map(c => `<option value="${c}" ${c===ex.standardUnit?'selected':''}>${c}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="field"><label>Standard-Beschreibung</label><input id="ed-stddesc" type="text" value="${escapeAttr(ex.standardDescription)}"></div>
    <div class="field-row">
      <div class="field"><label>Rep min</label><input id="ed-rmin" type="number" value="${ex.repRange[0]}"></div>
      <div class="field"><label>Rep max</label><input id="ed-rmax" type="number" value="${ex.repRange[1]}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Progression Inkrement</label><input id="ed-inc" type="number" step="0.5" value="${ex.progressionIncrement}"></div>
      <div class="field"><label>Current Weight</label><input id="ed-cw" type="number" step="0.5" value="${ex.currentWeight}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>BW Übung?</label>
        <select id="ed-bw">
          <option value="false" ${!ex.bodyweightExercise?'selected':''}>Nein</option>
          <option value="true" ${ex.bodyweightExercise?'selected':''}>Ja</option>
        </select>
      </div>
      <div class="field"><label>BW Skalierfaktor (leer = aus)</label>
        <input id="ed-bwf" type="number" step="0.05" value="${ex.bwScaleFactor ?? ''}">
      </div>
    </div>
    <div class="field"><label>Notizen</label><textarea id="ed-notes" rows="2">${escapeHtml(ex.notes || '')}</textarea></div>
  `;
  document.getElementById('editModal').classList.remove('hidden');
}

document.getElementById('btnEditCancel').addEventListener('click', () => {
  document.getElementById('editModal').classList.add('hidden');
});
document.getElementById('btnEditDelete').addEventListener('click', () => {
  if (editIdx < 0) return;
  if (!confirm('Übung wirklich löschen?')) return;
  state.exercises.splice(editIdx, 1);
  saveState();
  document.getElementById('editModal').classList.add('hidden');
  renderSettings();
});
document.getElementById('btnEditSave').addEventListener('click', () => {
  const get = id => document.getElementById(id).value;
  const obj = {
    name: get('ed-name').trim(),
    category: get('ed-category'),
    workout: get('ed-workout'),
    standardValue: parseFloat(get('ed-stdv')) || 0,
    standardUnit: get('ed-unit'),
    standardDescription: get('ed-stddesc'),
    repRange: [parseInt(get('ed-rmin'))||0, parseInt(get('ed-rmax'))||0],
    progressionIncrement: parseFloat(get('ed-inc')) || 1,
    currentWeight: parseFloat(get('ed-cw')) || 0,
    bodyweightExercise: get('ed-bw') === 'true',
    bwScaleFactor: get('ed-bwf') === '' ? null : parseFloat(get('ed-bwf')),
    notes: get('ed-notes')
  };
  if (!obj.name) { alert('Name fehlt'); return; }
  if (editIdx >= 0) state.exercises[editIdx] = obj;
  else state.exercises.push(obj);
  saveState();
  document.getElementById('editModal').classList.add('hidden');
  renderSettings();
});

document.getElementById('btnExport').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `atg-tracker-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('importFile').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data.exercises || !Array.isArray(data.exercises)) throw new Error('invalid');
      if (!confirm('Aktuelle Daten überschreiben?')) return;
      state = data;
      saveState();
      renderSettings();
      alert('Import OK');
    } catch (err) {
      alert('Import fehlgeschlagen: ' + err.message);
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

document.getElementById('btnReset').addEventListener('click', () => {
  if (!confirm('Wirklich alles auf Initialdaten zurücksetzen? Alle Sessions gehen verloren!')) return;
  state = defaultState();
  saveState();
  renderSettings();
});

// ===== INFO MODAL =====
function infoForExercise(ex) {
  const floor = currentFloor();
  const p = progressOf(ex);
  const inc = ex.progressionIncrement;
  const [minR, maxR] = ex.repRange;
  const bw = state.bodyweight;
  const isReps = ex.standardUnit === 'reps';
  const isBwAdded = ex.bodyweightExercise && ex.standardUnit === 'kg_added';
  const unit = isReps ? 'reps'
    : ex.standardUnit === 'kg_per_hand' ? 'kg/Hand'
    : isBwAdded ? 'kg Zusatz'
    : ex.standardUnit || 'kg';

  // Aktuell-Text
  const currentText = currentDisplay(ex);
  const goalText = ex.standardDescription;

  // Was tun für nächstes Level (= nächste Progressionsstufe)
  let nextStepText;
  if (isReps) {
    nextStepText = `Schaffe ${ex.currentWeight + 1}+ saubere Reps in einem Satz → wird neuer Wert. Ziel ${ex.standardValue} Reps.`;
  } else if (isBwAdded && ex.currentWeight === 0) {
    nextStepText = `Erst 12+ Reps in ALLEN Sätzen schaffen → automatisch +${inc} kg Zusatz beim nächsten Mal.`;
  } else if (p >= 100) {
    nextStepText = `Über 100% Standard. Konservativer Modus: ${maxR} Reps in allen Sätzen in ZWEI Workouts in Folge → +${inc} ${unit}. Floor steigt weiter (110, 120, …) — kein Ende.`;
  } else {
    nextStepText = `Ziel: ${maxR} Reps in ALLEN Sätzen mit aktuellem Gewicht → +${inc} ${unit} nächstes Mal. Wenn weniger als ${minR} Reps zweimal in Folge → Deload (−${inc} ${unit}).`;
  }

  // Lücke zum Floor
  let gapText;
  if (p >= floor) {
    const overStd = p >= 100 ? ' (auch über 100% Standard)' : '';
    gapText = `Über aktuellem Floor (${floor}%)${overStd}. Geparkt auf 2 Sätzen bis Rest aufholt.`;
  } else {
    if (isReps) {
      const repsNeeded = Math.max(1, Math.ceil((floor/100) * ex.standardValue) - ex.currentWeight);
      gapText = `${(floor-p).toFixed(1)} Punkte unter Floor (${floor}%). Brauchst noch ~${repsNeeded} Reps mehr.`;
    } else if (isBwAdded) {
      const cwNeeded = (floor/100) * 1.5 * bw - bw;
      const delta = Math.max(0, cwNeeded - ex.currentWeight);
      gapText = `${(floor-p).toFixed(1)} Punkte unter Floor (${floor}%). Brauchst noch ~+${delta.toFixed(1)} kg Zusatz.`;
    } else {
      const targetW = (floor/100) * ex.standardValue;
      const delta = Math.max(0, targetW - ex.currentWeight);
      gapText = `${(floor-p).toFixed(1)} Punkte unter Floor (${floor}%). Brauchst noch ~+${delta.toFixed(1)} ${unit}.`;
    }
  }

  // Workouts bis 100%
  let workoutsTo100;
  if (p >= 100) {
    workoutsTo100 = 'Schon dort. Weiter konservativ progressieren für Sicherheitsmarge.';
  } else if (isReps) {
    const repsLeft = Math.max(0, ex.standardValue - ex.currentWeight);
    workoutsTo100 = `~${repsLeft} Workouts (best case, +1 Rep pro Workout).`;
  } else if (isBwAdded) {
    const cwGoal = 0.5 * bw;
    const cwLeft = Math.max(0, cwGoal - ex.currentWeight);
    workoutsTo100 = `~${Math.ceil(cwLeft / inc)} Workouts (best case, +${inc} kg pro Workout).`;
  } else {
    const delta = Math.max(0, ex.standardValue - ex.currentWeight);
    workoutsTo100 = `~${Math.ceil(delta / inc)} Workouts (best case, +${inc} ${unit} pro Workout).`;
  }

  return { currentText, goalText, nextStepText, gapText, workoutsTo100, progress: p, floor, unit };
}

function openInfoModal(name) {
  const ex = state.exercises.find(x => x.name === name);
  if (!ex) return;
  const info = infoForExercise(ex);
  document.getElementById('infoTitle').textContent = ex.name + ' · ' + info.progress.toFixed(1) + '%';
  document.getElementById('infoBody').innerHTML = `
    <div class="info-section">
      <div class="label">Aktuell</div>
      <div class="val">${escapeHtml(info.currentText)} × ${ex.repRange[0]}-${ex.repRange[1]} Reps</div>
    </div>
    <div class="info-section">
      <div class="label">Ziel (100% Standard)</div>
      <div class="val">${escapeHtml(info.goalText)}</div>
    </div>
    <div class="info-section highlight">
      <div class="label">Was du als nächstes erreichen musst</div>
      <div class="val">${escapeHtml(info.nextStepText)}</div>
    </div>
    <div class="info-section">
      <div class="label">Floor-Status</div>
      <div class="val">${escapeHtml(info.gapText)}</div>
    </div>
    <div class="info-section">
      <div class="label">Workouts bis 100%</div>
      <div class="val">${escapeHtml(info.workoutsTo100)}</div>
    </div>
    ${ex.notes ? `<div class="info-section"><div class="label">Notizen</div><div class="val">${escapeHtml(ex.notes)}</div></div>` : ''}
  `;
  document.getElementById('infoModal').classList.remove('hidden');
}

document.getElementById('btnInfoClose').addEventListener('click', () => {
  document.getElementById('infoModal').classList.add('hidden');
});

// ===== UTILS =====
function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function escapeAttr(s) { return escapeHtml(s); }
function formatDate(iso) {
  try { return new Date(iso).toLocaleDateString('de-DE', { day:'2-digit', month:'2-digit' }); }
  catch (e) { return iso; }
}

// ===== INIT =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

renderHome();
