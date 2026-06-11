/* ─────────────────────────────────────────────────────────────
   HUMAN_OR_BOT.exe — game.js
   100 levels. Cursor particle bursts. Code rain. Typewriter.
   ───────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  /* ── Code symbols for cursor effects ──────────────────────── */
  const CODE_CHARS = [
    'fn','{}','[]','()','&&','||','!=','==','=>','::', '/*','*/',
    'if','let','var','for','do','++','--','??','<<','>>','0x',
    '/**','try','//','!!','|>','**','::','%%','~~','^^','&=',
    'new','get','set','use','map','#!','$_','@_','</','/>',
  ];

  /* ── Palette ───────────────────────────────────────────────── */
  const MINT   = '#00FF9C';
  const HUMAN  = '#FF2D78';
  const BOT    = '#7B61FF';
  const YELLOW = '#FFE000';
  const RED    = '#FF3B3B';
  const DIM    = '#1a2a1a';

  /* ── DOM ───────────────────────────────────────────────────── */
  const $ = id => document.getElementById(id);
  const cursorDot   = $('cursorDot');
  const cursorRing  = $('cursorRing');
  const pCanvas     = $('particleCanvas');
  const rCanvas     = $('rainCanvas');
  const pCtx        = pCanvas.getContext('2d');
  const rCtx        = rCanvas.getContext('2d');

  /* ── Screens ───────────────────────────────────────────────── */
  const screens = {
    boot:   $('screen-boot'),
    game:   $('screen-game'),
    result: $('screen-result'),
  };

  function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
  }

  /* ═══════════════════════════════════════════════════════════
     CURSOR & PARTICLE SYSTEM
  ═══════════════════════════════════════════════════════════ */
  let mx = 0, my = 0;
  let particles = [];
  let hoverParticles = [];

  function resizeCanvases() {
    pCanvas.width  = rCanvas.width  = window.innerWidth;
    pCanvas.height = rCanvas.height = window.innerHeight;
  }
  resizeCanvases();
  window.addEventListener('resize', resizeCanvases);

  /* Cursor follow */
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursorDot.style.left  = mx + 'px';
    cursorDot.style.top   = my + 'px';
    cursorRing.style.left = mx + 'px';
    cursorRing.style.top  = my + 'px';

    // Spawn hover flow particles (subtle)
    if (Math.random() < .25) {
      hoverParticles.push({
        x: mx + (Math.random()-0.5)*30,
        y: my + (Math.random()-0.5)*30,
        vx: (Math.random()-0.5)*.8,
        vy: -0.4 - Math.random()*0.6,
        life: 1,
        decay: .025 + Math.random()*.02,
        token: CODE_CHARS[Math.floor(Math.random()*CODE_CHARS.length)],
        size: 8 + Math.random()*3,
        color: Math.random() < .5 ? MINT : `rgba(0,255,156,0.3)`,
      });
    }
  });

  /* Click burst */
  document.addEventListener('click', e => {
    spawnBurst(e.clientX, e.clientY, 18);
    cursorRing.classList.add('clicking');
    setTimeout(() => cursorRing.classList.remove('clicking'), 200);
  });

  /* Hover state for buttons */
  document.addEventListener('mouseover', e => {
    if (e.target.matches('button, .choice-btn, .btn-primary, .btn-ghost, .btn-next')) {
      cursorRing.classList.add('hovering');
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.matches('button, .choice-btn, .btn-primary, .btn-ghost, .btn-next')) {
      cursorRing.classList.remove('hovering');
    }
  });

  function spawnBurst(x, y, count) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i / count) + Math.random() * .5;
      const speed = 2 + Math.random() * 5;
      const colors = [MINT, YELLOW, HUMAN, BOT, '#00FFD1', '#fff'];
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: .022 + Math.random() * .025,
        token: CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)],
        size: 9 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        spin: (Math.random() - .5) * .2,
        angle: 0,
      });
    }
  }

  /* Particle render loop */
  function renderParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);

    // Click burst particles
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      p.vy += .12;
      p.vx *= .98;
      p.life -= p.decay;
      p.angle += p.spin;
      pCtx.save();
      pCtx.globalAlpha = Math.max(0, p.life);
      pCtx.translate(p.x, p.y);
      pCtx.rotate(p.angle);
      pCtx.fillStyle = p.color;
      pCtx.font = `600 ${p.size}px 'JetBrains Mono', monospace`;
      pCtx.textAlign = 'center';
      pCtx.textBaseline = 'middle';
      pCtx.fillText(p.token, 0, 0);
      pCtx.restore();
    });

    // Hover flow particles
    hoverParticles = hoverParticles.filter(p => p.life > 0);
    hoverParticles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      p.life -= p.decay;
      pCtx.globalAlpha = Math.max(0, p.life * .5);
      pCtx.fillStyle = p.color;
      pCtx.font = `400 ${p.size}px 'JetBrains Mono', monospace`;
      pCtx.textAlign = 'center';
      pCtx.textBaseline = 'middle';
      pCtx.fillText(p.token, p.x, p.y);
    });

    pCtx.globalAlpha = 1;
    requestAnimationFrame(renderParticles);
  }
  renderParticles();

  /* ═══════════════════════════════════════════════════════════
     CODE RAIN (background)
  ═══════════════════════════════════════════════════════════ */
  const RAIN_COLS = Math.ceil(window.innerWidth / 22);
  let rainDrops = Array.from({ length: RAIN_COLS }, () => Math.random() * -40);
  const RAIN_TOKENS = ['0','1','{','}','[',']','(',')',';',':','=','+','-','*','/','&','|','!','<','>','#','$','@','~','^','%','?','\\','_','fn','if','do','//'];

  function drawRain() {
    rCtx.fillStyle = 'rgba(5,5,8,.08)';
    rCtx.fillRect(0, 0, rCanvas.width, rCanvas.height);
    rCtx.font = '12px JetBrains Mono, monospace';
    rCtx.textAlign = 'center';

    rainDrops.forEach((y, i) => {
      const token = RAIN_TOKENS[Math.floor(Math.random() * RAIN_TOKENS.length)];
      const x = i * 22 + 11;
      // head brighter
      rCtx.fillStyle = `rgba(0,255,156,0.8)`;
      rCtx.fillText(token, x, y * 16);
      // trail
      rCtx.fillStyle = `rgba(0,153,85,0.25)`;
      rCtx.fillText(RAIN_TOKENS[Math.floor(Math.random()*RAIN_TOKENS.length)], x, (y-1)*16);

      if (y * 16 > rCanvas.height && Math.random() > .975) {
        rainDrops[i] = 0;
      }
      rainDrops[i] += .35 + Math.random() * .2;
    });
  }
  setInterval(drawRain, 50);

  /* ═══════════════════════════════════════════════════════════
     BOOT SEQUENCE
  ═══════════════════════════════════════════════════════════ */
  const BOOT_LINES = [
    { text: '> HUMAN_OR_BOT.exe v3.1.4', delay: 0 },
    { text: '> loading pattern_engine... <span class="ok">OK</span>', delay: 300 },
    { text: '> importing sentence_corpus... <span class="ok">OK</span>', delay: 600 },
    { text: '> calibrating detection_model... <span class="ok">OK</span>', delay: 900 },
    { text: '> compiling 100 levels... <span class="ok">OK</span>', delay: 1200 },
    { text: '> initializing ui_renderer... <span class="ok">OK</span>', delay: 1500 },
    { text: '> checking highscore_table... <span class="ok">OK</span>', delay: 1700 },
    { text: '> WARNING: some patterns are <span class="warn">deceptive</span>', delay: 2000 },
    { text: '> all systems nominal. standing by...', delay: 2400 },
  ];

  const bootLog   = $('boot-log');
  const bootReady = $('boot-ready');

  function runBoot() {
    bootLog.innerHTML = '';
    let best = parseInt(localStorage.getItem('hob_best') || '0', 10);
    $('hs-val').textContent = best;
    $('tb-best').textContent = pad4(best);

    BOOT_LINES.forEach(({ text, delay }) => {
      setTimeout(() => {
        const div = document.createElement('div');
        div.className = 'boot-log-line';
        div.innerHTML = text;
        bootLog.appendChild(div);
      }, delay);
    });
    setTimeout(() => {
      bootReady.style.display = 'flex';
    }, 2800);
  }

  $('btn-boot').addEventListener('click', startGame);
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && screens.boot.classList.contains('active')) startGame();
  });

  /* ═══════════════════════════════════════════════════════════
     GAME STATE
  ═══════════════════════════════════════════════════════════ */
  let score, best, level, streak, maxStreak;
  let correct, wrong, history;
  let currentSentence, answered, timerVal, timerInterval;
  let usedIndices = new Set();
  let typeTimeout = null;

  function startGame() {
    score = 0; level = 1; streak = 0; maxStreak = 0;
    correct = 0; wrong = 0; history = [];
    usedIndices.clear();
    best = parseInt(localStorage.getItem('hob_best') || '0', 10);
    showScreen('game');
    updateTopBar();
    buildDiffBars();
    nextLevel();
  }

  /* ── Level flow ────────────────────────────────────────────── */
  function nextLevel() {
    if (level > 100) { endGame(); return; }
    answered = false;

    $('feedback-zone').style.display = 'none';
    $('btn-human').disabled = false;
    $('btn-bot').disabled   = false;

    // Pick sentence for this level
    const pool = SENTENCES.filter(s =>
      Math.abs(s.level - level) <= 8 && !usedIndices.has(SENTENCES.indexOf(s))
    );
    const candidates = pool.length ? pool : SENTENCES.filter(s => !usedIndices.has(SENTENCES.indexOf(s)));
    if (!candidates.length) usedIndices.clear();
    const finalPool = pool.length ? pool : SENTENCES;
    currentSentence = finalPool[Math.floor(Math.random() * finalPool.length)];
    usedIndices.add(SENTENCES.indexOf(currentSentence));

    updateTopBar();
    updateSidePanel();

    $('pattern-num').textContent = String(level).padStart(3, '0');
    $('stage-tag').textContent   = `LEVEL_${String(level).padStart(2, '0')}`;
    $('lvl-num').textContent     = String(level).padStart(2, '0');
    $('level-bar').style.width   = (level / 100 * 100) + '%';

    $('penalty-preview').textContent = `−${getPenalty(level)} pts`;

    // Clue hints
    updateClues();

    // Typewriter
    typewriteSentence(currentSentence.text, () => {
      $('hint-dot').classList.add('on');
      $('hint-text').textContent = 'make your choice...';
      startTimer();
    });
  }

  /* ── Typewriter ────────────────────────────────────────────── */
  function typewriteSentence(text, onDone) {
    const el = $('sentence-text');
    const cursor = $('type-cursor');
    el.innerHTML = '';
    cursor.style.display = 'inline-block';
    $('hint-dot').classList.remove('on');
    $('hint-text').textContent = 'receiving pattern...';
    clearTimeout(typeTimeout);

    let i = 0;
    const speed = Math.max(18, 40 - level * 0.3);

    function next() {
      if (i < text.length) {
        const span = document.createElement('span');
        span.className = 'char';
        span.style.animationDelay = '0ms';
        span.textContent = text[i];
        el.appendChild(span);
        i++;
        typeTimeout = setTimeout(next, speed + Math.random() * 10);
      } else {
        cursor.style.display = 'none';
        onDone && onDone();
      }
    }
    next();
  }

  /* ── Timer ─────────────────────────────────────────────────── */
  function startTimer() {
    clearInterval(timerInterval);
    timerVal = getTimer(level);
    if (timerVal >= 999) { $('tb-timer').textContent = '∞'; return; }

    $('tb-timer').textContent = timerVal;
    timerInterval = setInterval(() => {
      timerVal--;
      $('tb-timer').textContent = timerVal;
      if (timerVal <= 5) $('tb-timer').classList.add('danger');
      if (timerVal <= 0) {
        clearInterval(timerInterval);
        onTimeout();
      }
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerInterval);
    $('tb-timer').textContent = '--';
    $('tb-timer').classList.remove('danger');
  }

  function onTimeout() {
    if (answered) return;
    answered = true;
    const pen = getPenalty(level);
    score = Math.max(0, score - pen);
    streak = 0;
    wrong++;
    history.push({ level, result: 'timeout', pts: -pen });
    showFeedback(false, 'TIME_OUT', `Ran out of time! The answer was: ${currentSentence.author.toUpperCase()}`, -pen);
    $('btn-human').disabled = true;
    $('btn-bot').disabled   = true;
    updateTopBar();
    updateHistory();
  }

  /* ── Answer ────────────────────────────────────────────────── */
  $('btn-human').addEventListener('click', () => answer('human'));
  $('btn-bot').addEventListener('click',   () => answer('bot'));

  document.addEventListener('keydown', e => {
    if (!screens.game.classList.contains('active')) return;
    if (e.key === 'h' || e.key === 'H') { if (!answered) answer('human'); }
    if (e.key === 'b' || e.key === 'B') { if (!answered) answer('bot'); }
    if ((e.key === 'Enter' || e.key === 'n' || e.key === 'N') && answered) advance();
    if (e.key === ' ') e.preventDefault();
  });

  $('btn-next').addEventListener('click', advance);

  function answer(choice) {
    if (answered) return;
    answered = true;
    stopTimer();
    clearTimeout(typeTimeout);
    $('type-cursor').style.display = 'none';
    $('btn-human').disabled = true;
    $('btn-bot').disabled   = true;

    const isCorrect = choice === currentSentence.author;
    const pts = isCorrect ? getPoints(level) : -getPenalty(level);
    score = Math.max(0, score + pts);

    if (isCorrect) {
      correct++;
      streak++;
      if (streak > maxStreak) maxStreak = streak;
      if (score > best) {
        best = score;
        localStorage.setItem('hob_best', best);
      }
      spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 12);
    } else {
      wrong++;
      streak = 0;
      $('sentence-frame').classList.add(isCorrect ? 'flash-correct' : 'flash-wrong');
      setTimeout(() => $('sentence-frame').classList.remove('flash-correct','flash-wrong'), 500);
    }

    history.push({ level, result: isCorrect ? 'correct' : 'wrong', choice, pts });

    const label = isCorrect
      ? `✓ CORRECT — it was ${currentSentence.author.toUpperCase()}`
      : `✗ WRONG — it was ${currentSentence.author.toUpperCase()}, you chose ${choice.toUpperCase()}`;

    showFeedback(isCorrect, label, currentSentence.explain, pts);
    updateTopBar();
    updateHistory();
  }

  function advance() {
    if (!answered) return;
    level++;
    nextLevel();
  }

  /* ── Feedback ──────────────────────────────────────────────── */
  function showFeedback(correct, label, explain, pts) {
    const fz = $('feedback-zone');
    const fr = $('fb-result');
    const fe = $('fb-explain');
    const fp = $('fb-pts');

    fr.textContent = label;
    fr.className   = 'fb-result ' + (correct ? 'correct' : 'wrong');
    fe.textContent = explain;
    fp.textContent = (pts >= 0 ? '+' : '') + pts + ' pts  |  score: ' + score;
    fp.className   = 'fb-pts ' + (pts >= 0 ? 'pos' : 'neg');

    fz.style.display = 'flex';
  }

  /* ── Top bar ───────────────────────────────────────────────── */
  function updateTopBar() {
    $('tb-score').textContent  = pad4(score);
    $('tb-streak').textContent = 'x' + streak;
    $('tb-best').textContent   = pad4(best);
    $('stat-correct').textContent = correct;
    $('stat-wrong').textContent   = wrong;
    const total = correct + wrong;
    $('stat-acc').textContent  = total ? Math.round(correct / total * 100) + '%' : '--%';
  }

  /* ── Side panel ────────────────────────────────────────────── */
  function updateSidePanel() {
    const pen = getPenalty(level);
    $('penalty-preview').textContent = `−${pen} pts`;
  }

  function updateClues() {
    const clueEl = $('clue-list');
    let pool;
    if (level <= 20) pool = CLUES.easy;
    else if (level <= 50) pool = CLUES.medium;
    else if (level <= 80) pool = CLUES.hard;
    else pool = CLUES.expert;

    const picked = [...pool].sort(() => .5 - Math.random()).slice(0, 3);
    clueEl.innerHTML = picked.map((c, i) =>
      `<div class="clue-item${i === 0 ? ' hot' : ''}">${c}</div>`
    ).join('');
  }

  function updateHistory() {
    const el = $('history-list');
    const recent = [...history].reverse().slice(0, 6);
    el.innerHTML = recent.map(h => {
      const tag = h.result === 'correct' ? '✓' : h.result === 'wrong' ? '✗' : '⌛';
      const cls = h.result === 'correct' ? 'correct' : 'wrong';
      return `<div class="hist-item ${cls}"><span>${tag} L${h.level}</span><span>${h.pts > 0 ? '+' : ''}${h.pts}</span></div>`;
    }).join('');
  }

  function buildDiffBars() {
    const el = $('diff-bars');
    el.innerHTML = Array.from({ length: 20 }, (_, i) =>
      `<div class="diff-bar" id="db-${i}" style="height:${8 + i * 2}px"></div>`
    ).join('');
  }

  /* Watch level for diff bar updates */
  let lastLevelForBar = 0;
  const origNextLevel = nextLevel;

  /* ── End game ──────────────────────────────────────────────── */
  function endGame() {
    clearInterval(timerInterval);
    const total  = correct + wrong;
    const acc    = total ? Math.round(correct / total * 100) : 0;
    const isNew  = score >= best;

    let grade, title, sub;
    if (acc >= 90 && level >= 90)     { grade = 'S+'; title = 'PATTERN_TRANSCENDENT'; sub = 'You see through everything. Human or bot — it doesn\'t matter. You just know.'; }
    else if (acc >= 80 && level >= 70){ grade = 'A+'; title = 'PATTERN_MASTER';       sub = 'Bots fear you. Humans confuse you. You\'ve earned the right to be suspicious of everyone.'; }
    else if (acc >= 70 && level >= 50){ grade = 'B+'; title = 'PATTERN_HUNTER';       sub = 'Solid. You caught most of the tricks. A few slipped through the cracks.'; }
    else if (acc >= 60 && level >= 30){ grade = 'C';  title = 'PATTERN_LEARNER';      sub = 'You\'re getting it. The bots are getting smarter though. Keep going.'; }
    else                               { grade = 'F';  title = 'PATTERN_FOOLED';       sub = 'The bots had you for breakfast. But at least you know now.'; }

    $('result-pre').textContent    = `// session complete — level ${level-1} reached`;
    $('result-grade').textContent  = grade;
    $('result-title').textContent  = title;
    $('result-sub').textContent    = sub;
    $('rs-score').textContent      = score;
    $('rs-acc').textContent        = acc + '%';
    $('rs-streak').textContent     = maxStreak;
    $('rs-level').textContent      = level - 1;

    if (isNew && score > 0) {
      $('result-new-best').style.display = 'block';
      spawnBurst(window.innerWidth/2, window.innerHeight/2, 30);
    } else {
      $('result-new-best').style.display = 'none';
    }

    showScreen('result');
  }

  $('btn-play-again').addEventListener('click', startGame);
  $('btn-home').addEventListener('click', () => { runBoot(); showScreen('boot'); });
  $('btn-share-result').addEventListener('click', () => {
    const total = correct + wrong;
    const acc = total ? Math.round(correct / total * 100) : 0;
    const txt = `I scored ${score} on HUMAN_OR_BOT.exe — ${acc}% accuracy, reached level ${level-1}/100. Can you tell the difference?`;
    navigator.share ? navigator.share({ title: 'HUMAN_OR_BOT.exe', text: txt }) :
      navigator.clipboard.writeText(txt).then(() => {
        $('btn-share-result').textContent = 'copied!';
        setTimeout(() => { $('btn-share-result').textContent = 'share result'; }, 2000);
      });
  });

  /* ── Helpers ───────────────────────────────────────────────── */
  function pad4(n) { return String(n).padStart(4, '0'); }

  /* ── Boot & init ───────────────────────────────────────────── */
  runBoot();
  showScreen('boot');

})();
