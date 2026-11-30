(function () {
  'use strict';

  /* ==========================================================================
     NOORY Floating Archipelago World Engine (world.js)
     - Logical World Coordinate Space: 1200 x 1380
     - Central Sanctuary Hub at (600, 680) connected via 5 Magic Bridges to the 5 Islands.
     ========================================================================== */

  const WORLD_CONFIG = {
    width: 1200,
    height: 1380,
    sanctuary: { x: 600, y: 680 },
    islands: {
      closet:    { id: 'closet',    name: 'جزيرة الأزياء',            x: 915, y: 365, bridgeStart: [695, 625], bridgeEnd: [815, 435], color: '#F59BB2' },
      museum:    { id: 'museum',    name: 'جزيرة الذكريات',           x: 285, y: 365, bridgeStart: [505, 625], bridgeEnd: [385, 435], color: '#B892FF' },
      studio:    { id: 'studio',    name: 'جزيرة الخيال والإبداع',    x: 945, y: 835, bridgeStart: [725, 710], bridgeEnd: [825, 795], color: '#F7D070' },
      surprises: { id: 'surprises', name: 'جزيرة الأمنيات والمفاجآت', x: 255, y: 835, bridgeStart: [475, 710], bridgeEnd: [375, 795], color: '#8AC6F7' },
      games:     { id: 'games',     name: 'جزيرة المرح والألعاب',     x: 600, y: 1150, bridgeStart: [600, 752], bridgeEnd: [600, 1068], color: '#88CFA6' }
    }
  };

  const ATMOSPHERES = {
    morning: {
      key: 'morning', label: '☀️ صباح مشرق',
      skyTop: '#CBEBFF', skyMid: '#F5E8F7', skyBottom: '#FFF7F0',
      cloudTint: '#FFFFFF', isNight: false, isSunset: false
    },
    noon: {
      key: 'noon', label: '🌤️ ظهيرة صافية',
      skyTop: '#BFE4FF', skyMid: '#EBF5FF', skyBottom: '#FFF9F0',
      cloudTint: '#FFFFFF', isNight: false, isSunset: false
    },
    sunset: {
      key: 'sunset', label: '🌅 غروب حالم',
      skyTop: '#F7B2C9', skyMid: '#D8B8F2', skyBottom: '#FFE3C2',
      cloudTint: '#FFEBF2', isNight: false, isSunset: true
    },
    night: {
      key: 'night', label: '🌙 ليل النجوم',
      skyTop: '#232948', skyMid: '#3E4273', skyBottom: '#655A8F',
      cloudTint: '#B9B4D9', isNight: true, isSunset: false
    }
  };

  const BASBOOSA_MESSAGES = [
    'مياو~ أهلاً بك في أرخبيلك العائم يا نور! 🐾💖',
    'خررر~ كل جزيرة هنا صُممت لأجلك يا ملكة 👑🐱',
    'مياو! اختاري أي جزيرة لنستكشفها معاً ✨',
    'بسبوسة معجبة بإطلالتك كثيراً اليوم! 💕🎀',
    'ألف مبروك انتهاء الاختبارات يا أشطر نور 🌸🐾'
  ];

  let timeOverride = 'auto';
  let noorPos = { x: 572, y: 655 };
  let catPos = { x: 632, y: 668 };
  let particleAnimId = null;
  let particleLoopActive = false;
  let particles = [];
  let resizeBound = false;

  function detectAtmosphere() {
    if (timeOverride !== 'auto' && ATMOSPHERES[timeOverride]) {
      return ATMOSPHERES[timeOverride];
    }
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) return ATMOSPHERES.morning;
    if (hour >= 12 && hour < 17) return ATMOSPHERES.noon;
    if (hour >= 17 && hour < 20) return ATMOSPHERES.sunset;
    return ATMOSPHERES.night;
  }

  function isWorldScreenActive() {
    const sec = document.getElementById('screen-village');
    return Boolean(sec && sec.classList.contains('active'));
  }

  function renderEntryPortal() {
    const stage = document.getElementById('portal-archway-stage');
    if (stage && window.NoorySprites && typeof window.NoorySprites.entryPortalSVG === 'function') {
      stage.innerHTML = window.NoorySprites.entryPortalSVG();
    }
  }

  function renderWorld() {
    const container = document.getElementById('village-canvas-wrap');
    if (!container || !window.NoorySprites) return;

    const atm = detectAtmosphere();
    const badge = document.getElementById('atmosphere-badge');
    if (badge) badge.textContent = atm.label;

    const timeLabel = document.getElementById('time-mode-label');
    if (timeLabel) {
      const names = { auto: 'تلقائي', morning: 'صباح', noon: 'ظهيرة', sunset: 'غروب', night: 'ليل' };
      timeLabel.textContent = names[timeOverride] || 'تلقائي';
    }

    const S = window.NoorySprites;
    const W = WORLD_CONFIG.width;
    const H = WORLD_CONFIG.height;
    const isl = WORLD_CONFIG.islands;

    const noorSVG = (window.NoorCharacter && typeof window.NoorCharacter.renderMiniSVG === 'function')
      ? window.NoorCharacter.renderMiniSVG('world_noor', 'wave')
      : '';

    const celestialLayer = atm.isNight
      ? `
        <circle cx="990" cy="145" r="46" fill="#FFF3B0"/>
        <circle cx="1008" cy="133" r="38" fill="${atm.skyTop}"/>
        <g fill="#FFFFFF" opacity="0.88">
          <circle cx="180" cy="120" r="3"/><circle cx="340" cy="85" r="2.5"/><circle cx="520" cy="110" r="3.5"/>
          <circle cx="720" cy="75" r="2.5"/><circle cx="1110" cy="240" r="3"/><circle cx="120" cy="290" r="2.5"/>
          <circle cx="850" cy="210" r="2.8"/><circle cx="430" cy="190" r="2.2"/>
        </g>
      `
      : `
        <circle cx="995" cy="140" r="52" fill="${atm.isSunset ? '#FF9E7D' : '#FFE484'}" opacity="0.85"/>
        <circle cx="995" cy="140" r="78" fill="${atm.isSunset ? '#FFB5C5' : '#FFF3B0'}" opacity="0.28"/>
      `;

    container.innerHTML = `
      <div id="world-viewport" class="world-viewport">
        <div id="world-camera-rig" class="world-camera-rig">
          <svg id="world-archipelago-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-label="أرخبيل عالم نور العائم">
            ${S.defs()}
            <defs>
              <linearGradient id="worldSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="${atm.skyTop}"/>
                <stop offset="52%" stop-color="${atm.skyMid}"/>
                <stop offset="100%" stop-color="${atm.skyBottom}"/>
              </linearGradient>
            </defs>

            <!-- Dreamy Pastel Sky Backdrop -->
            <rect width="${W}" height="${H}" fill="url(#worldSkyGrad)"/>
            ${celestialLayer}

            <!-- Parallax Background Cloud Banks (Depth Layer 1) -->
            <g class="cloud-drift-slow" fill="${atm.cloudTint}" opacity="0.55">
              <ellipse cx="220" cy="210" rx="135" ry="38"/>
              <ellipse cx="290" cy="200" rx="95" ry="30"/>
              <ellipse cx="950" cy="540" rx="145" ry="40"/>
              <ellipse cx="880" cy="530" rx="95" ry="28"/>
              <ellipse cx="240" cy="1060" rx="150" ry="42"/>
              <ellipse cx="960" cy="1120" rx="140" ry="38"/>
            </g>

            <!-- 5 Arched Magic Bridges Connecting Sanctuary to Each Island -->
            ${S.magicBridgeSVG(isl.museum.bridgeStart[0], isl.museum.bridgeStart[1], isl.museum.bridgeEnd[0], isl.museum.bridgeEnd[1], isl.museum.color)}
            ${S.magicBridgeSVG(isl.closet.bridgeStart[0], isl.closet.bridgeStart[1], isl.closet.bridgeEnd[0], isl.closet.bridgeEnd[1], isl.closet.color)}
            ${S.magicBridgeSVG(isl.surprises.bridgeStart[0], isl.surprises.bridgeStart[1], isl.surprises.bridgeEnd[0], isl.surprises.bridgeEnd[1], isl.surprises.color)}
            ${S.magicBridgeSVG(isl.studio.bridgeStart[0], isl.studio.bridgeStart[1], isl.studio.bridgeEnd[0], isl.studio.bridgeEnd[1], isl.studio.color)}
            ${S.magicBridgeSVG(isl.games.bridgeStart[0], isl.games.bridgeStart[1], isl.games.bridgeEnd[0], isl.games.bridgeEnd[1], isl.games.color)}

            <!-- Back Row Islands (Memories & Fashion) -->
            <g class="island-float-a">${S.memoriesIslandSVG(isl.museum.x, isl.museum.y)}</g>
            <g class="island-float-b">${S.fashionIslandSVG(isl.closet.x, isl.closet.y)}</g>

            <!-- Central Sanctuary Hub -->
            ${S.sanctuaryIslandSVG(WORLD_CONFIG.sanctuary.x, WORLD_CONFIG.sanctuary.y)}

            <!-- Middle Row Islands (Wishes & Studio) -->
            <g class="island-float-b">${S.wishesIslandSVG(isl.surprises.x, isl.surprises.y)}</g>
            <g class="island-float-a">${S.studioIslandSVG(isl.studio.x, isl.studio.y)}</g>

            <!-- Front Island (Games) -->
            <g class="island-float-a">${S.gamesIslandSVG(isl.games.x, isl.games.y)}</g>

            <!-- Foreground Soft Wispy Clouds (Depth Layer 3) -->
            <g class="cloud-drift-fast" fill="${atm.cloudTint}" opacity="0.42" pointer-events="none">
              <ellipse cx="140" cy="640" rx="110" ry="26"/>
              <ellipse cx="1060" cy="310" rx="115" ry="28"/>
              <ellipse cx="590" cy="1325" rx="220" ry="34"/>
            </g>

            <!-- Noor & Basboosa in the Central Sanctuary Hub -->
            <g id="village-basboosa" class="world-actor" transform="translate(${catPos.x}, ${catPos.y})" role="button" aria-label="القطة بسبوسة">
              <g id="village-basboosa-bob">${S.basboosaSVG('sit')}</g>
            </g>

            <g id="village-noor-avatar" class="world-actor" transform="translate(${noorPos.x}, ${noorPos.y})">
              <g transform="translate(-28, -76) scale(0.175)">
                <g id="village-noor-bob">${noorSVG}</g>
              </g>
            </g>
          </svg>
        </div>
        <canvas id="world-particles-canvas" class="world-particles-layer" aria-hidden="true"></canvas>
      </div>
    `;

    bindWorldInteractions();
    resizeParticleCanvas();
    if (isWorldScreenActive()) {
      startAmbientParticles();
    } else {
      stopAmbientParticles();
    }
  }

  function bindWorldInteractions() {
    document.querySelectorAll('.interactive-island').forEach((node) => {
      node.addEventListener('click', () => {
        const islandId = node.dataset.island;
        if (window.NooryApp && window.NooryApp.playStepChime) {
          window.NooryApp.playStepChime();
        }
        if (window.NooryApp && window.NooryApp.openRoom) {
          window.NooryApp.openRoom(islandId);
        }
      });
    });

    const catEl = document.getElementById('village-basboosa');
    if (catEl) {
      catEl.addEventListener('click', (e) => {
        e.stopPropagation();
        interactWithBasboosa();
      });
    }
  }

  function interactWithBasboosa() {
    const catBob = document.getElementById('village-basboosa-bob');
    if (catBob && window.NoorySprites && typeof window.NoorySprites.basboosaSVG === 'function') {
      catBob.innerHTML = window.NoorySprites.basboosaSVG('jump');
      catBob.classList.remove('meow-jump');
      void catBob.offsetWidth;
      catBob.classList.add('meow-jump');
      setTimeout(() => {
        const currentBob = document.getElementById('village-basboosa-bob');
        if (currentBob) currentBob.innerHTML = window.NoorySprites.basboosaSVG('sit');
      }, 520);
    }

    if (window.NooryApp && window.NooryApp.playMeowSound) {
      window.NooryApp.playMeowSound();
    }

    const toast = document.getElementById('basboosa-toast');
    if (toast) {
      const msg = BASBOOSA_MESSAGES[Math.floor(Math.random() * BASBOOSA_MESSAGES.length)];
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toast._timer);
      toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
    }
  }

  function resizeParticleCanvas() {
    const canvas = document.getElementById('world-particles-canvas');
    if (!canvas) return;
    const rect = canvas.parentElement
      ? canvas.parentElement.getBoundingClientRect()
      : { width: 390, height: 640 };
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  function stopAmbientParticles() {
    particleLoopActive = false;
    if (particleAnimId !== null) {
      cancelAnimationFrame(particleAnimId);
      particleAnimId = null;
    }
  }

  function startAmbientParticles() {
    if (!isWorldScreenActive()) {
      stopAmbientParticles();
      return;
    }
    if (particleLoopActive && particleAnimId !== null) {
      return;
    }

    const canvas = document.getElementById('world-particles-canvas');
    if (!canvas) return;
    resizeParticleCanvas();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (particles.length === 0) {
      for (let i = 0; i < 22; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: 1.5 + Math.random() * 2.4,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.15 - Math.random() * 0.28,
          phase: Math.random() * Math.PI * 2,
          isPetal: i % 3 === 0
        });
      }
    }

    particleLoopActive = true;

    function tick() {
      if (!particleLoopActive || !isWorldScreenActive()) {
        particleLoopActive = false;
        particleAnimId = null;
        return;
      }

      const activeCanvas = document.getElementById('world-particles-canvas');
      if (!activeCanvas) {
        particleLoopActive = false;
        particleAnimId = null;
        return;
      }

      const activeCtx = activeCanvas.getContext('2d');
      activeCtx.clearRect(0, 0, activeCanvas.width, activeCanvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(p.phase) * 0.14;
        p.y += p.vy;
        p.phase += 0.03;

        if (p.y < -12) { p.y = activeCanvas.height + 12; p.x = Math.random() * activeCanvas.width; }
        if (p.x < -12) p.x = activeCanvas.width + 12;
        if (p.x > activeCanvas.width + 12) p.x = -12;

        const alpha = 0.42 + Math.sin(p.phase) * 0.32;
        activeCtx.save();
        activeCtx.globalAlpha = Math.max(0.15, alpha);
        if (p.isPetal) {
          activeCtx.fillStyle = '#FFB3C6';
          activeCtx.beginPath();
          activeCtx.ellipse(p.x, p.y, p.r * 1.4, p.r * 0.8, p.phase, 0, Math.PI * 2);
          activeCtx.fill();
        } else {
          activeCtx.fillStyle = '#FFF6B3';
          activeCtx.beginPath();
          activeCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          activeCtx.fill();
        }
        activeCtx.restore();
      }

      particleAnimId = requestAnimationFrame(tick);
    }

    particleAnimId = requestAnimationFrame(tick);
  }

  function onScreenChange(screenId) {
    if (screenId === 'screen-village') {
      resizeParticleCanvas();
      startAmbientParticles();
    } else {
      stopAmbientParticles();
    }
  }

  function cycleTimeMode() {
    const order = ['auto', 'morning', 'noon', 'sunset', 'night'];
    const nextIdx = (order.indexOf(timeOverride) + 1) % order.length;
    timeOverride = order[nextIdx];
    renderWorld();
  }

  function initWorld() {
    renderEntryPortal();
    renderWorld();

    if (!resizeBound) {
      resizeBound = true;
      window.addEventListener('resize', () => {
        resizeParticleCanvas();
      });
    }

    if (window.NoorCharacter && typeof window.NoorCharacter.onChange === 'function') {
      window.NoorCharacter.onChange(() => {
        const bobWrap = document.getElementById('village-noor-bob');
        if (bobWrap && typeof window.NoorCharacter.renderMiniSVG === 'function') {
          bobWrap.innerHTML = window.NoorCharacter.renderMiniSVG('world_noor', 'wave');
        }
      });
    }

    const cycleBtn = document.getElementById('btn-cycle-time');
    if (cycleBtn) cycleBtn.addEventListener('click', cycleTimeMode);
  }

  window.NooryWorld = {
    config: WORLD_CONFIG,
    init: initWorld,
    render: renderWorld,
    onScreenChange,
    stopAmbientParticles
  };
})();
