(function () {
  'use strict';

  const HIGH_SCORE_KEY = 'noory_stars_highscore_v1';
  const DPR = 3;

  function setupHiDPI(canvas, logicalW, logicalH) {
    if (!canvas) return null;
    if (canvas.width !== logicalW * DPR) {
      canvas.width = logicalW * DPR;
      canvas.height = logicalH * DPR;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    return ctx;
  }

  /* ==================== Game 1: Safe Interactive Digital Fireworks ==================== */
  let fwAnimId = null;
  let fwAutoPlay = true;
  let fwColorMode = 'rainbow';
  let fwParticles = [];
  let fwLastAutoTime = 0;

  const FW_PALETTES = {
    rainbow: ['#FF8FAB', '#FFD166', '#B892FF', '#7CC6FE', '#6BCB9B'],
    pink: ['#FF8FAB', '#FFC2D4', '#FF5D8F', '#FFE5EC'],
    gold: ['#FFD166', '#FFE680', '#F4A261', '#FFF3B0'],
    purple: ['#B892FF', '#DFD0FF', '#936FE6', '#FF9EBB']
  };

  function spawnFireworkBurst(x, y) {
    const palette = FW_PALETTES[fwColorMode] || FW_PALETTES.rainbow;
    const count = 36;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = 1.6 + Math.random() * 3.4;
      fwParticles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        radius: 2.5 + Math.random() * 2.5,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }
  }

  function startFireworksLoop() {
    const canvas = document.getElementById('game-fireworks-canvas');
    if (!canvas) return;
    const LW = 320, LH = 320;
    const ctx = setupHiDPI(canvas, LW, LH);

    if (fwParticles.length === 0) {
      spawnFireworkBurst(LW * 0.35, LH * 0.38);
      spawnFireworkBurst(LW * 0.65, LH * 0.32);
    }

    function loop(ts) {
      const screenActive = document.getElementById('screen-games')?.classList.contains('active');
      const panelVisible = !document.getElementById('game-panel-fireworks')?.classList.contains('hidden');

      if (screenActive && panelVisible) {
        ctx.fillStyle = 'rgba(28, 33, 62, 0.24)';
        ctx.fillRect(0, 0, LW, LH);

        if (fwAutoPlay && ts - fwLastAutoTime > 1150) {
          fwLastAutoTime = ts;
          spawnFireworkBurst(55 + Math.random() * (LW - 110), 45 + Math.random() * (LH * 0.55));
        }

        for (let i = fwParticles.length - 1; i >= 0; i--) {
          const p = fwParticles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.045;
          p.alpha -= 0.016;
          if (p.alpha <= 0) {
            fwParticles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      fwAnimId = requestAnimationFrame(loop);
    }

    if (fwAnimId) cancelAnimationFrame(fwAnimId);
    fwAnimId = requestAnimationFrame(loop);
  }

  function initFireworksGame() {
    const canvas = document.getElementById('game-fireworks-canvas');
    if (!canvas) return;
    const LW = 320, LH = 320;

    const handleTap = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * LW;
      const y = ((clientY - rect.top) / rect.height) * LH;
      spawnFireworkBurst(x, y);
      if (window.NooryApp && window.NooryApp.playStepChime) window.NooryApp.playStepChime();
    };

    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (e.touches[0]) handleTap(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    canvas.addEventListener('mousedown', (e) => handleTap(e.clientX, e.clientY));

    document.querySelectorAll('[data-fw-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fwColorMode = btn.dataset.fwColor;
        document.querySelectorAll('[data-fw-color]').forEach((b) => b.classList.toggle('active', b === btn));
        spawnFireworkBurst(LW / 2, LH * 0.4);
      });
    });

    const toggleAutoBtn = document.getElementById('btn-fw-toggle');
    if (toggleAutoBtn) {
      toggleAutoBtn.addEventListener('click', () => {
        fwAutoPlay = !fwAutoPlay;
        toggleAutoBtn.textContent = fwAutoPlay ? '⏸️ إيقاف العرض التلقائي' : '▶️ تشغيل العرض التلقائي';
      });
    }

    startFireworksLoop();
  }

  /* ==================== Game 2: Catch the Stars 2D Game ==================== */
  let starsAnimId = null;
  let starsRunning = false;
  let starsScore = 0;
  let starsHigh = Number(localStorage.getItem(HIGH_SCORE_KEY) || 0);
  let starsLives = 3;
  let playerX = 160;
  let fallingObjects = [];
  let spawnCounter = 0;

  function updateStarsHUD() {
    const sc = document.getElementById('stars-score-val');
    const hi = document.getElementById('stars-high-val');
    const lv = document.getElementById('stars-lives-val');
    if (sc) sc.textContent = String(starsScore);
    if (hi) hi.textContent = String(starsHigh);
    if (lv) lv.textContent = '❤️'.repeat(Math.max(0, starsLives)) || '💔';
  }

  function resetStarsGame() {
    starsScore = 0;
    starsLives = 3;
    fallingObjects = [];
    spawnCounter = 0;
    playerX = 160;
    starsRunning = true;
    const overlay = document.getElementById('stars-gameover-overlay');
    if (overlay) overlay.classList.add('hidden');
    updateStarsHUD();
  }

  function startStarsLoop() {
    const canvas = document.getElementById('game-stars-canvas');
    if (!canvas) return;
    const LW = 320, LH = 330;
    const ctx = setupHiDPI(canvas, LW, LH);

    function step() {
      const screenActive = document.getElementById('screen-games')?.classList.contains('active');
      const panelVisible = !document.getElementById('game-panel-stars')?.classList.contains('hidden');

      if (screenActive && panelVisible && starsRunning) {
        const grad = ctx.createLinearGradient(0, 0, 0, LH);
        grad.addColorStop(0, '#E3F3FF');
        grad.addColorStop(1, '#FFF5F8');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, LW, LH);

        ctx.fillStyle = '#B8E994';
        ctx.fillRect(0, LH - 26, LW, 26);

        spawnCounter++;
        const spawnInterval = Math.max(24, 48 - Math.floor(starsScore / 15));
        if (spawnCounter >= spawnInterval) {
          spawnCounter = 0;
          const roll = Math.random();
          let kind = 'star';
          if (roll > 0.72) kind = 'cloud';
          else if (roll > 0.62) kind = 'heart';

          fallingObjects.push({
            kind,
            x: 28 + Math.random() * (LW - 56),
            y: -20,
            vy: 2.3 + Math.random() * 1.8 + Math.min(2.2, starsScore * 0.03)
          });
        }

        const py = LH - 46;
        ctx.save();
        ctx.translate(playerX, py);
        ctx.fillStyle = '#2E1A11';
        ctx.beginPath();
        ctx.arc(-15, -18, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(15, -18, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, -4, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FF8FAB';
        ctx.beginPath();
        ctx.arc(-11, -13, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#B892FF';
        ctx.beginPath();
        ctx.arc(11, -13, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FDE5D6';
        ctx.beginPath();
        ctx.arc(0, -1, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B1810';
        ctx.beginPath();
        ctx.arc(-5, -2, 2.2, 0, Math.PI * 2);
        ctx.arc(5, -2, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFD166';
        ctx.fillRect(-20, 10, 40, 14);
        ctx.restore();

        for (let i = fallingObjects.length - 1; i >= 0; i--) {
          const obj = fallingObjects[i];
          obj.y += obj.vy;

          ctx.font = '26px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const icon = obj.kind === 'star' ? '⭐' : (obj.kind === 'heart' ? '💖' : '⛈️');
          ctx.fillText(icon, obj.x, obj.y);

          if (Math.abs(obj.x - playerX) < 30 && Math.abs(obj.y - py) < 28) {
            fallingObjects.splice(i, 1);
            if (obj.kind === 'star') {
              starsScore += 10;
              if (starsScore > starsHigh) {
                starsHigh = starsScore;
                localStorage.setItem(HIGH_SCORE_KEY, String(starsHigh));
              }
              if (window.NooryApp && window.NooryApp.playStepChime) window.NooryApp.playStepChime();
            } else if (obj.kind === 'heart') {
              starsScore += 20;
              starsLives = Math.min(3, starsLives + 1);
            } else {
              starsLives -= 1;
              if (starsLives <= 0) {
                starsRunning = false;
                const finalEl = document.getElementById('stars-final-score');
                if (finalEl) finalEl.textContent = String(starsScore);
                const overlay = document.getElementById('stars-gameover-overlay');
                if (overlay) overlay.classList.remove('hidden');
              }
            }
            updateStarsHUD();
            continue;
          }

          if (obj.y > LH + 24) {
            fallingObjects.splice(i, 1);
          }
        }
      }
      starsAnimId = requestAnimationFrame(step);
    }

    if (starsAnimId) cancelAnimationFrame(starsAnimId);
    starsAnimId = requestAnimationFrame(step);
  }

  function initStarsGame() {
    const canvas = document.getElementById('game-stars-canvas');
    if (!canvas) return;
    const LW = 320;
    updateStarsHUD();

    const movePlayerToClientX = (clientX) => {
      const rect = canvas.getBoundingClientRect();
      const relX = ((clientX - rect.left) / rect.width) * LW;
      playerX = Math.max(26, Math.min(LW - 26, relX));
    };

    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (e.touches[0]) movePlayerToClientX(e.touches[0].clientX);
    }, { passive: false });

    canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (e.touches[0]) movePlayerToClientX(e.touches[0].clientX);
    }, { passive: false });

    canvas.addEventListener('mousemove', (e) => movePlayerToClientX(e.clientX));

    const replayBtn = document.getElementById('btn-stars-replay');
    if (replayBtn) replayBtn.addEventListener('click', resetStarsGame);

    resetStarsGame();
    startStarsLoop();
  }

  /* ==================== Game 3: Fixed & Upgraded Cute Coloring Game ==================== */
  let g3Template = 'butterfly';
  let g3Color = '#FF8FAB';
  let g3Tool = 'brush'; // 'brush' | 'fill' | 'eraser'
  let g3Strokes = [];
  let g3Fills = [];
  let g3CurrentStroke = null;

  function drawGame3Outline(ctx, w, h) {
    ctx.save();
    ctx.strokeStyle = '#3D2E36';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (g3Template === 'butterfly') {
      const cx = w / 2, cy = h * 0.53;
      // Top Left Wing (Symmetric Scalloped Bezier Curve)
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy - 10);
      ctx.bezierCurveTo(cx - 48, cy - 68, cx - 106, cy - 42, cx - 94, cy + 4);
      ctx.bezierCurveTo(cx - 88, cy + 22, cx - 42, cy + 16, cx - 7, cy + 4);
      ctx.closePath();
      ctx.stroke();

      // Top Right Wing (Exact Mirror)
      ctx.beginPath();
      ctx.moveTo(cx + 7, cy - 10);
      ctx.bezierCurveTo(cx + 48, cy - 68, cx + 106, cy - 42, cx + 94, cy + 4);
      ctx.bezierCurveTo(cx + 88, cy + 22, cx + 42, cy + 16, cx + 7, cy + 4);
      ctx.closePath();
      ctx.stroke();

      // Bottom Left Wing
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy + 6);
      ctx.bezierCurveTo(cx - 56, cy + 14, cx - 82, cy + 56, cx - 52, cy + 72);
      ctx.bezierCurveTo(cx - 30, cy + 82, cx - 12, cy + 56, cx - 6, cy + 32);
      ctx.closePath();
      ctx.stroke();

      // Bottom Right Wing
      ctx.beginPath();
      ctx.moveTo(cx + 7, cy + 6);
      ctx.bezierCurveTo(cx + 56, cy + 14, cx + 82, cy + 56, cx + 52, cy + 72);
      ctx.bezierCurveTo(cx + 30, cy + 82, cx + 12, cy + 56, cx + 6, cy + 32);
      ctx.closePath();
      ctx.stroke();

      // Inner Wing Decorative Circles (Colorable!)
      [[-52, -18, 12], [52, -18, 12], [-42, 42, 9], [42, 42, 9]].forEach(([dx, dy, r]) => {
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Cute Butterfly Body & Head
      ctx.beginPath();
      ctx.ellipse(cx, cy + 12, 8, 34, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy - 28, 11, 0, Math.PI * 2);
      ctx.stroke();

      // Cute Eyes & Smile on Butterfly
      ctx.beginPath();
      ctx.arc(cx - 3.5, cy - 29, 1.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 3.5, cy - 29, 1.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - 25, 3, 0.2, Math.PI - 0.2);
      ctx.stroke();

      // Curled Antennae
      ctx.beginPath();
      ctx.moveTo(cx - 4, cy - 38);
      ctx.quadraticCurveTo(cx - 22, cy - 64, cx - 30, cy - 54);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 4, cy - 38);
      ctx.quadraticCurveTo(cx + 22, cy - 64, cx + 30, cy - 54);
      ctx.stroke();
    } else if (g3Template === 'star') {
      // Cute Kawaii Star with Inner Star & Smile
      const drawStarPath = (cx, cy, outerR, innerR) => {
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const a = (i * Math.PI) / 5 - Math.PI / 2;
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      };
      drawStarPath(w / 2, h / 2, 86, 40);
      // Cute Kawaii Face in center
      ctx.beginPath();
      ctx.arc(w / 2 - 12, h / 2 - 4, 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w / 2 + 12, h / 2 - 4, 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w / 2, h / 2 + 6, 7, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function redrawGame3Canvas() {
    const canvas = document.getElementById('game-draw-canvas');
    const LW = 320, LH = 270;
    const ctx = setupHiDPI(canvas, LW, LH);
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, LW, LH);

    g3Fills.forEach((fl) => {
      ctx.save();
      ctx.fillStyle = fl.color;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    g3Strokes.forEach((st) => {
      if (st.points.length < 1) return;
      ctx.save();
      ctx.strokeStyle = st.eraser ? '#FFFFFF' : st.color;
      ctx.lineWidth = st.eraser ? 18 : 8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length; i++) {
        ctx.lineTo(st.points[i].x, st.points[i].y);
      }
      if (st.points.length === 1) ctx.lineTo(st.points[0].x + 0.1, st.points[0].y + 0.1);
      ctx.stroke();
      ctx.restore();
    });

    drawGame3Outline(ctx, LW, LH);
  }

  function initGame3() {
    const canvas = document.getElementById('game-draw-canvas');
    if (!canvas) return;
    const LW = 320, LH = 270;

    const getPt = (cx, cy) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((cx - r.left) / r.width) * LW,
        y: ((cy - r.top) / r.height) * LH
      };
    };

    const begin = (cx, cy) => {
      const pt = getPt(cx, cy);
      if (g3Tool === 'fill') {
        g3Fills.push({ x: pt.x, y: pt.y, color: g3Color });
        redrawGame3Canvas();
        return;
      }
      g3CurrentStroke = { color: g3Color, eraser: g3Tool === 'eraser', points: [pt] };
      g3Strokes.push(g3CurrentStroke);
      redrawGame3Canvas();
    };
    const move = (cx, cy) => {
      if (!g3CurrentStroke) return;
      g3CurrentStroke.points.push(getPt(cx, cy));
      redrawGame3Canvas();
    };
    const end = () => { g3CurrentStroke = null; };

    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (e.touches[0]) begin(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
    canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
    canvas.addEventListener('touchend', end);
    canvas.addEventListener('mousedown', (e) => begin(e.clientX, e.clientY));
    canvas.addEventListener('mousemove', (e) => { if (e.buttons === 1) move(e.clientX, e.clientY); });
    canvas.addEventListener('mouseup', end);

    document.querySelectorAll('[data-g3-tpl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        g3Template = btn.dataset.g3Tpl;
        g3Strokes = [];
        g3Fills = [];
        document.querySelectorAll('[data-g3-tpl]').forEach((b) => b.classList.toggle('active', b === btn));
        redrawGame3Canvas();
      });
    });

    document.querySelectorAll('[data-g3-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        g3Color = btn.dataset.g3Color;
        if (g3Tool === 'eraser') g3Tool = 'brush';
        document.querySelectorAll('[data-g3-color]').forEach((b) => b.classList.toggle('active', b === btn));
        const erBtn = document.getElementById('btn-g3-eraser');
        if (erBtn) erBtn.classList.remove('active');
      });
    });

    const fillBtn = document.getElementById('btn-g3-fill');
    const erBtn = document.getElementById('btn-g3-eraser');
    if (fillBtn) {
      fillBtn.addEventListener('click', () => {
        g3Tool = g3Tool === 'fill' ? 'brush' : 'fill';
        fillBtn.classList.toggle('active', g3Tool === 'fill');
        if (erBtn) erBtn.classList.remove('active');
      });
    }
    if (erBtn) {
      erBtn.addEventListener('click', () => {
        g3Tool = g3Tool === 'eraser' ? 'brush' : 'eraser';
        erBtn.classList.toggle('active', g3Tool === 'eraser');
        if (fillBtn) fillBtn.classList.remove('active');
      });
    }

    const undoBtn = document.getElementById('btn-g3-undo');
    if (undoBtn) {
      undoBtn.addEventListener('click', () => {
        if (g3Strokes.length > 0) g3Strokes.pop();
        else g3Fills.pop();
        redrawGame3Canvas();
      });
    }

    const resetBtn = document.getElementById('btn-g3-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        g3Strokes = [];
        g3Fills = [];
        redrawGame3Canvas();
      });
    }

    const saveBtn = document.getElementById('btn-g3-save');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const a = document.createElement('a');
        a.href = canvas.toDataURL('image/png');
        a.download = 'NOORY_GameArt_' + Date.now() + '.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        if (window.NooryApp) window.NooryApp.showToast('تم حفظ الرسمة على هاتفك 🎨✨');
      });
    }

    redrawGame3Canvas();
  }

  function initGames() {
    const tabs = document.querySelectorAll('#games-selector-tabs .game-tab');
    const panels = {
      fireworks: document.getElementById('game-panel-fireworks'),
      stars: document.getElementById('game-panel-stars'),
      draw: document.getElementById('game-panel-draw')
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.game;
        tabs.forEach((t) => t.classList.toggle('active', t.dataset.game === target));
        Object.keys(panels).forEach((key) => {
          if (panels[key]) panels[key].classList.toggle('hidden', key !== target);
        });
        if (target === 'stars' && !starsRunning) resetStarsGame();
      });
    });

    initFireworksGame();
    initStarsGame();
    initGame3();
  }

  window.NooryGames = { init: initGames };
})();
