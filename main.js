const KEYS = ['ArrowLeft','ArrowDown','ArrowUp','ArrowRight',' '];
const LABELS = ['←','↓','↑','→','SP'];
const JUDGE_X = 120;
const WINDOWS = { perfect: 24, great: 48, good: 80 };
const SPEED = 320;
const NOTE_SIZE = 52;
const HOLD_BASE_SCORE = 300;

const CHARTS = [
  {
    id: 'demo',
    title: 'Demo Song',
    audio: 'music/song1.mp3',
    duration: 36,
    notes: [
      { time: 0.5, key: 'ArrowLeft' },
      { time: 1.5, key: 'ArrowDown' },
      { time: 2.5, key: 'ArrowUp' },
      { time: 3.5, key: 'ArrowRight' },
      { time: 4.5, key: ' ' },
      { time: 5.15, key: 'ArrowLeft' },
      { time: 5.8, key: 'ArrowDown' },
      { time: 6.45, key: 'ArrowUp' },
      { time: 7.1, key: 'ArrowRight' },
      { time: 7.75, key: ' ' },
      { time: 8.4, key: 'ArrowLeft' },
      { time: 9.05, key: 'ArrowDown' },
      { time: 9.4, key: 'ArrowUp' },
      { time: 9.75, key: 'ArrowRight' },
      { time: 10.1, key: 'ArrowLeft' },
      { time: 10.45, key: 'ArrowDown' },
      { time: 11.1, key: 'ArrowUp' },
      { time: 11.75, key: 'ArrowRight' },
      { time: 12.4, key: ' ' },
      { time: 13.0, key: 'ArrowLeft' },
      { time: 13.0, key: 'ArrowDown' },
      { time: 14.0, key: 'ArrowUp', type: 'hold', duration: 1.0 },
      { time: 14.7, key: 'ArrowRight' },
      { time: 15.4, key: 'ArrowLeft' },
      { time: 16.1, key: 'ArrowDown' },
      { time: 16.8, key: 'ArrowUp' },
      { time: 17.3, key: 'ArrowRight' },
      { time: 17.8, key: ' ' },
      { time: 18.3, key: 'ArrowLeft' },
      { time: 18.8, key: 'ArrowDown' },
      { time: 19.35, key: 'ArrowUp' },
      { time: 19.9, key: 'ArrowRight' },
      { time: 20.45, key: ' ' },
      { time: 20.8, key: 'ArrowLeft' },
      { time: 21.15, key: 'ArrowDown' },
      { time: 21.5, key: 'ArrowUp' },
      { time: 21.85, key: 'ArrowRight' },
      { time: 22.2, key: 'ArrowLeft' },
      { time: 22.55, key: 'ArrowDown' },
      { time: 23.2, key: 'ArrowUp' },
      { time: 23.85, key: 'ArrowRight' },
      { time: 24.5, key: ' ' },
      { time: 25.0, key: 'ArrowDown', type: 'hold', duration: 1.2 },
      { time: 25.8, key: 'ArrowUp' },
      { time: 26.4, key: 'ArrowRight' },
      { time: 27.0, key: ' ' },
      { time: 27.6, key: 'ArrowLeft' },
      { time: 28.2, key: 'ArrowDown' },
      { time: 28.8, key: 'ArrowUp' },
      { time: 29.4, key: 'ArrowRight' },
      { time: 30.0, key: ' ' },
      { time: 30.8, key: 'ArrowLeft' },
      { time: 31.6, key: 'ArrowDown' },
      { time: 32.4, key: 'ArrowUp' },
      { time: 33.2, key: 'ArrowRight' },
      { time: 34.0, key: ' ' },
    ]
  },
  {
    id: 'demo-hard',
    title: 'Demo Song Hard',
    audio: 'music/song1.mp3',
    duration: 36,
    notes: [
      { time: 0.5, key: 'ArrowLeft' },
      { time: 1.2, key: 'ArrowDown' },
      { time: 1.9, key: 'ArrowUp' },
      { time: 2.6, key: 'ArrowRight' },
      { time: 3.3, key: ' ' },
      { time: 4.0, key: 'ArrowLeft' },
      { time: 4.7, key: 'ArrowDown' },
      { time: 5.4, key: 'ArrowUp' },
      { time: 6.1, key: 'ArrowRight' },
      { time: 6.5, key: 'ArrowLeft' },
      { time: 6.9, key: 'ArrowDown' },
      { time: 7.3, key: 'ArrowUp' },
      { time: 7.7, key: 'ArrowRight' },
      { time: 8.1, key: ' ' },
      { time: 8.5, key: 'ArrowLeft' },
      { time: 8.9, key: 'ArrowDown' },
      { time: 9.3, key: 'ArrowUp' },
      { time: 9.7, key: 'ArrowRight' },
      { time: 10.1, key: ' ' },
      { time: 10.5, key: 'ArrowLeft' },
      { time: 10.5, key: 'ArrowRight' },
      { time: 11.0, key: 'ArrowDown', type: 'hold', duration: 1.5 },
      { time: 11.5, key: 'ArrowUp' },
      { time: 12.0, key: 'ArrowLeft' },
      { time: 12.5, key: 'ArrowDown' },
      { time: 13.0, key: 'ArrowUp' },
      { time: 13.5, key: 'ArrowRight' },
      { time: 14.0, key: ' ' },
      { time: 14.5, key: 'ArrowLeft' },
      { time: 14.5, key: 'ArrowDown' },
      { time: 15.0, key: 'ArrowUp' },
      { time: 15.5, key: ' ' },
      { time: 16.0, key: 'ArrowRight', type: 'hold', duration: 1.2 },
      { time: 16.7, key: 'ArrowLeft' },
      { time: 17.4, key: 'ArrowDown' },
      { time: 18.1, key: 'ArrowUp' },
      { time: 18.5, key: 'ArrowRight' },
      { time: 18.9, key: 'ArrowLeft' },
      { time: 19.3, key: 'ArrowDown' },
      { time: 19.7, key: 'ArrowUp' },
      { time: 20.1, key: 'ArrowRight' },
      { time: 20.5, key: ' ' },
      { time: 20.9, key: 'ArrowLeft' },
      { time: 21.3, key: 'ArrowDown' },
      { time: 21.7, key: 'ArrowUp' },
      { time: 22.1, key: ' ' },
      { time: 22.5, key: 'ArrowUp', type: 'hold', duration: 1.8 },
      { time: 23.3, key: 'ArrowLeft' },
      { time: 23.8, key: 'ArrowDown' },
      { time: 24.3, key: 'ArrowRight' },
      { time: 24.8, key: ' ' },
      { time: 25.3, key: 'ArrowLeft' },
      { time: 25.8, key: 'ArrowDown' },
      { time: 26.3, key: 'ArrowUp' },
      { time: 26.8, key: 'ArrowRight' },
      { time: 27.3, key: ' ' },
      { time: 27.8, key: 'ArrowLeft' },
      { time: 27.8, key: 'ArrowDown' },
      { time: 28.3, key: 'ArrowUp' },
      { time: 28.8, key: ' ' },
      { time: 29.3, key: ' ', type: 'hold', duration: 1.0 },
      { time: 30.1, key: 'ArrowLeft' },
      { time: 30.7, key: 'ArrowRight' },
      { time: 31.3, key: 'ArrowDown' },
      { time: 31.9, key: 'ArrowUp' },
      { time: 32.5, key: ' ' },
      { time: 33.1, key: 'ArrowLeft' },
      { time: 33.7, key: 'ArrowRight' },
      { time: 34.3, key: 'ArrowDown' },
    ]
  }
];

let audioCtx = null;
function initAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
  }
}
function playHitSound() {
  try {
    initAudio();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, t);
    osc.frequency.exponentialRampToValueAtTime(150, t + 0.06);
    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.start(t); osc.stop(t + 0.08);
  } catch(e) {}
}

const stage = document.getElementById('stage');
const lanesEl = document.getElementById('lanes');
const scoreEl = document.getElementById('score');
const comboEl = document.getElementById('combo');
const maxComboEl = document.getElementById('maxCombo');
const multiplierEl = document.getElementById('multiplier');
const progressFill = document.getElementById('progressFill');
const overlay = document.getElementById('overlay');
const btnStart = document.getElementById('btnStart');
const btnRestart = document.getElementById('btnRestart');
const btnRestart2 = document.getElementById('btnRestart2');
const resultScreen = document.getElementById('resultScreen');
const finalScore = document.getElementById('finalScore');
const finalDetail = document.getElementById('finalDetail');
const rPerfect = document.getElementById('rPerfect');
const rGreat = document.getElementById('rGreat');
const rGood = document.getElementById('rGood');
const rMiss = document.getElementById('rMiss');
const rGrade = document.getElementById('rGrade');
const songAudio = document.getElementById('songAudio');
const songSelect = document.getElementById('songSelect');
const dancer = document.getElementById('dancer');

songAudio.addEventListener('error', () => {
  alert('音乐加载失败，请确认 music/song1.mp3 存在');
});

let notes = [];
let noteId = 0;
let score = 0;
let combo = 0;
let maxCombo = 0;
let perfectCount = 0;
let greatCount = 0;
let goodCount = 0;
let missCount = 0;
let chartNoteIdx = 0;
let leadDist = 0;
let leadTime = 0;
let selectedChart = 0;
let active = false;
let gameOver = false;
let animFrame = null;
let activeHolds = {};

function initLanes() {
  lanesEl.innerHTML = '';
  KEYS.forEach((key, i) => {
    const lane = document.createElement('div');
    lane.className = 'lane';
    const label = document.createElement('div');
    label.className = 'lane-label';
    label.textContent = LABELS[i];
    lane.appendChild(label);
    lanesEl.appendChild(lane);
  });
  document.querySelector('.judge-line').style.left = JUDGE_X + 'px';
}
initLanes();

songSelect.addEventListener('click', (e) => {
  const btn = e.target.closest('.song-btn');
  if (!btn) return;
  document.querySelectorAll('.song-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selectedChart = parseInt(btn.dataset.index);
});

function spawnNoteAt(idx, x, targetTime, type, duration) {
  const laneH = stage.offsetHeight / KEYS.length;
  const top = (idx * laneH + laneH / 2 - NOTE_SIZE / 2) + 'px';
  if (type === 'hold') {
    const head = document.createElement('div');
    head.className = 'note note-head';
    head.textContent = LABELS[idx];
    head.dataset.id = noteId;
    head.dataset.lane = idx;
    head.style.top = top;
    head.style.left = (x - NOTE_SIZE / 2) + 'px';
    stage.appendChild(head);
    const tail = document.createElement('div');
    tail.className = 'note-tail';
    tail.style.width = (SPEED * duration) + 'px';
    tail.style.top = (idx * laneH + laneH / 2 - 7) + 'px';
    tail.style.left = x + 'px';
    stage.appendChild(tail);
    const obj = {
      el: head, tailEl: tail, lane: idx, id: noteId, type: 'hold',
      duration: duration, alive: true, targetTime: targetTime, x: x,
      judged: false, holding: false, holdStartTime: 0
    };
    notes.push(obj);
  } else {
    const note = document.createElement('div');
    note.className = 'note';
    note.textContent = LABELS[idx];
    note.dataset.id = noteId;
    note.dataset.lane = idx;
    note.style.top = top;
    note.style.left = (x - NOTE_SIZE / 2) + 'px';
    stage.appendChild(note);
    const obj = {
      el: note, lane: idx, id: noteId, type: 'tap',
      alive: true, targetTime: targetTime, x: x, judged: false
    };
    notes.push(obj);
  }
  noteId++;
}

function spawnChartNotes(songTime) {
  if (!active || gameOver) return;
  const chart = CHARTS[selectedChart];
  while (chartNoteIdx < chart.notes.length && songTime >= chart.notes[chartNoteIdx].time - leadTime) {
    const nd = chart.notes[chartNoteIdx];
    const idx = KEYS.indexOf(nd.key);
    if (idx !== -1) {
      const x = JUDGE_X + SPEED * (nd.time - songTime);
      spawnNoteAt(idx, x, nd.time, nd.type || 'tap', nd.duration || 0);
    }
    chartNoteIdx++;
  }
}

function updateNotes(songTime) {
  for (let i = notes.length - 1; i >= 0; i--) {
    const n = notes[i];
    if (!n.alive) continue;
    n.x = JUDGE_X + SPEED * (n.targetTime - songTime);
    n.el.style.left = (n.x - NOTE_SIZE / 2) + 'px';
    if (n.tailEl) n.tailEl.style.left = n.x + 'px';
    if (n.holding) {
      if (songTime >= n.targetTime + n.duration) {
        n.holding = false;
        n.judged = true;
        combo++;
        if (combo > maxCombo) maxCombo = combo;
        const mult = 1 + Math.floor(combo / 10) * 0.5;
        score += Math.round(HOLD_BASE_SCORE * mult);
        perfectCount++;
        updateUI();
        playHitSound();
        triggerDancerHit('perfect');
        showPopup('perfect');
        if (n.tailEl) n.tailEl.style.background = 'rgba(255,204,0,0.3)';
        setTimeout(() => removeNote(n.id), 200);
        if (activeHolds[n.lane] === n) delete activeHolds[n.lane];
        continue;
      }
      if (n.tailEl) n.tailEl.classList.add('hold-active');
    } else if (!n.judged && n.x < JUDGE_X - WINDOWS.good) {
      n.judged = true;
      missCount++;
      combo = 0;
      updateUI();
      triggerDancerMiss();
      showPopup('miss');
      removeNote(n.id);
      if (activeHolds[n.lane] === n) delete activeHolds[n.lane];
    }
  }
}

function removeNote(id) {
  const idx = notes.findIndex(n => n.id === id);
  if (idx !== -1) {
    notes[idx].alive = false;
    if (notes[idx].el.parentNode) notes[idx].el.remove();
    if (notes[idx].tailEl && notes[idx].tailEl.parentNode) notes[idx].tailEl.remove();
    notes.splice(idx, 1);
  }
}

function showPopup(result) {
  const p = document.createElement('div');
  p.className = 'judge-popup judge-' + result;
  p.textContent = { perfect: 'Perfect', great: 'Great', good: 'Good', miss: 'Miss' }[result];
  stage.appendChild(p);
  setTimeout(() => p.remove(), 650);
}

function judge(obj) {
  if (obj.judged) return;
  obj.judged = true;
  const diff = Math.abs(obj.x - JUDGE_X);
  const result = diff <= WINDOWS.perfect ? 'perfect' : diff <= WINDOWS.great ? 'great' : 'good';
  if (result === 'perfect') perfectCount++;
  else if (result === 'great') greatCount++;
  else goodCount++;
  combo++;
  if (combo > maxCombo) maxCombo = combo;
  const mult = 1 + Math.floor(combo / 10) * 0.5;
  const base = result === 'perfect' ? 100 : result === 'great' ? 60 : 30;
  score += Math.round(base * mult);
  updateUI();
  playHitSound();
  triggerDancerHit(result);
  showPopup(result);
  const f = document.createElement('div');
  f.className = 'note-flash';
  f.style.top = obj.el.style.top;
  f.style.left = JUDGE_X + 'px';
  f.style.background = result === 'perfect' ? '#ffcc00' : result === 'great' ? '#44ff88' : '#66bbff';
  stage.appendChild(f);
  setTimeout(() => f.remove(), 350);
  removeNote(obj.id);
}

function triggerDancerHit(result) {
  dancer.classList.remove('miss');
  dancer.classList.add('hit');
  const b = dancer.querySelector('.dancer-body');
  if (result === 'perfect') b.style.boxShadow = '0 0 20px rgba(255,204,0,0.7)';
  else if (result === 'great') b.style.boxShadow = '0 0 20px rgba(68,255,136,0.7)';
  else b.style.boxShadow = '0 0 20px rgba(102,187,255,0.7)';
  setTimeout(() => { dancer.classList.remove('hit'); b.style.boxShadow = ''; }, 300);
}
function triggerDancerMiss() {
  dancer.classList.remove('hit');
  dancer.classList.add('miss');
  setTimeout(() => dancer.classList.remove('miss'), 300);
}

function computeHitRate() {
  const total = perfectCount + greatCount + goodCount + missCount;
  if (total === 0) return 0;
  return (perfectCount + greatCount + goodCount) / total;
}

function computeGrade(hitRate) {
  if (hitRate >= 0.90) return 'S';
  if (hitRate >= 0.75) return 'A';
  if (hitRate >= 0.60) return 'B';
  return 'C';
}

function updateUI() {
  scoreEl.textContent = score;
  comboEl.textContent = combo;
  maxComboEl.textContent = maxCombo;
  const mult = 1 + Math.floor(combo / 10) * 0.5;
  multiplierEl.textContent = 'x' + mult.toFixed(1);
  if (combo >= 30) { dancer.classList.add('energetic', 'hype'); }
  else if (combo >= 10) { dancer.classList.add('energetic'); dancer.classList.remove('hype'); }
  else { dancer.classList.remove('energetic', 'hype'); }
}

function processKeyDown(idx) {
  const holdNote = activeHolds[idx];
  if (holdNote) return;
  const hNotes = notes.filter(n => n.alive && parseInt(n.el.dataset.lane) === idx && !n.judged && n.type === 'hold');
  if (hNotes.length) {
    const closest = hNotes.reduce((a, b) => Math.abs(a.x - JUDGE_X) < Math.abs(b.x - JUDGE_X) ? a : b);
    if (Math.abs(closest.x - JUDGE_X) <= WINDOWS.good) {
      closest.holding = true;
      closest.holdStartTime = songAudio.currentTime;
      activeHolds[idx] = closest;
      return 'hold';
    }
  }
  const laneNotes = notes.filter(n => n.alive && parseInt(n.el.dataset.lane) === idx && !n.judged && n.type !== 'hold');
  if (!laneNotes.length) return 'miss';
  const closest = laneNotes.reduce((a, b) => Math.abs(a.x - JUDGE_X) < Math.abs(b.x - JUDGE_X) ? a : b);
  if (Math.abs(closest.x - JUDGE_X) <= WINDOWS.good) {
    judge(closest);
    return 'hit';
  }
  return 'miss';
}

function processKeyUp(idx) {
  const holdNote = activeHolds[idx];
  if (!holdNote) return;
  const heldTime = songAudio.currentTime - holdNote.holdStartTime;
  if (heldTime >= holdNote.duration - 0.1) {
    holdNote.holding = false;
    holdNote.judged = true;
    combo++;
    if (combo > maxCombo) maxCombo = combo;
    const mult = 1 + Math.floor(combo / 10) * 0.5;
    score += Math.round(HOLD_BASE_SCORE * mult);
    perfectCount++;
    updateUI();
    playHitSound();
    triggerDancerHit('perfect');
    showPopup('perfect');
    if (holdNote.tailEl) holdNote.tailEl.style.background = 'rgba(255,204,0,0.3)';
    setTimeout(() => removeNote(holdNote.id), 200);
  } else {
    holdNote.holding = false;
    holdNote.judged = true;
    missCount++;
    combo = 0;
    updateUI();
    triggerDancerMiss();
    showPopup('miss');
    removeNote(holdNote.id);
  }
  delete activeHolds[idx];
}

document.addEventListener('keydown', (e) => {
  if (!active || gameOver) return;
  const idx = KEYS.indexOf(e.key);
  if (idx === -1) return;
  e.preventDefault();
  const res = processKeyDown(idx);
  if (res === 'miss') {
    missCount++;
    combo = 0; updateUI();
    triggerDancerMiss();
    showPopup('miss');
  }
});

document.addEventListener('keyup', (e) => {
  const idx = KEYS.indexOf(e.key);
  if (idx === -1) return;
  if (!active || gameOver) return;
  processKeyUp(idx);
});

window.addEventListener('keydown', (e) => {
  if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key)) e.preventDefault();
}, { passive: false });

function gameLoop() {
  if (!active) return;
  const chart = CHARTS[selectedChart];
  const songTime = songAudio.currentTime;
  if (songTime >= chart.duration || songAudio.ended) {
    endGame();
    return;
  }
  progressFill.style.width = (songTime / chart.duration * 100) + '%';
  spawnChartNotes(songTime);
  updateNotes(songTime);
  animFrame = requestAnimationFrame(gameLoop);
}

function startGame() {
  notes.forEach(n => { if (n.el.parentNode) n.el.remove(); if (n.tailEl && n.tailEl.parentNode) n.tailEl.remove(); });
  notes = [];
  score = 0; combo = 0; maxCombo = 0;
  perfectCount = 0; greatCount = 0; goodCount = 0; missCount = 0;
  noteId = 0; chartNoteIdx = 0; gameOver = false;
  activeHolds = {};
  dancer.classList.remove('idle', 'hit', 'miss', 'energetic', 'hype');
  dancer.classList.add('playing');
  updateUI();
  overlay.classList.add('hide');
  btnRestart.classList.add('show');
  resultScreen.classList.remove('show');
  const chart = CHARTS[selectedChart];
  progressFill.style.width = '0%';
  const spawnX = stage.offsetWidth + 60;
  leadDist = spawnX - JUDGE_X;
  leadTime = leadDist / SPEED;
  active = true;
  songAudio.currentTime = 0;
  songAudio.play().catch(function(e) {
    alert('无法播放音乐: ' + e.message);
    active = false;
  });
  if (animFrame) cancelAnimationFrame(animFrame);
  spawnChartNotes(0);
  animFrame = requestAnimationFrame(gameLoop);
}

function endGame() {
  Object.values(activeHolds).forEach(h => {
    if (h && h.alive && !h.judged) missCount++;
  });
  activeHolds = {};
  gameOver = true; active = false;
  if (animFrame) { cancelAnimationFrame(animFrame); animFrame = null; }
  if (!songAudio.paused) songAudio.pause();
  dancer.classList.remove('playing', 'hit', 'miss', 'energetic', 'hype');
  dancer.classList.add('idle');
  notes.forEach(n => { if (n.el.parentNode) n.el.remove(); if (n.tailEl && n.tailEl.parentNode) n.tailEl.remove(); });
  notes = [];
  overlay.classList.remove('hide');
  resultScreen.classList.add('show');
  finalScore.textContent = score;
  const hit = perfectCount + greatCount + goodCount;
  const total = perfectCount + greatCount + goodCount + missCount;
  const pct = total > 0 ? Math.round(hit / total * 100) : 0;
  finalDetail.textContent = '命中率 ' + pct + '% | 最高连击 ' + maxCombo + ' | 总计 ' + total + ' 个音符';
  rPerfect.textContent = perfectCount;
  rGreat.textContent = greatCount;
  rGood.textContent = goodCount;
  rMiss.textContent = missCount;
  const hitRate = computeHitRate();
  rGrade.textContent = computeGrade(hitRate);
  btnRestart.classList.remove('show');
}

btnStart.addEventListener('click', startGame);
btnRestart.addEventListener('click', startGame);
btnRestart2.addEventListener('click', () => { resultScreen.classList.remove('show'); startGame(); });
