(function () {
  'use strict';

  const HOUSES = {
    closet: {
      id: 'closet',
      name: 'بيت الملابس',
      en: "Noor's Closet",
      x: 565,
      y: 260,
      doorX: 540,
      doorY: 325,
      roofMain: '#FF8FAB',
      roofDark: '#E05A80',
      wallLight: '#FFF5F8',
      wallSide: '#FFE0EA',
      icon: '👗'
    },
    museum: {
      id: 'museum',
      name: 'بيت الذكريات',
      en: "Noor's Museum",
      x: 235,
      y: 260,
      doorX: 260,
      doorY: 325,
      roofMain: '#B892FF',
      roofDark: '#8E64DE',
      wallLight: '#FAF5FF',
      wallSide: '#ECE0FF',
      icon: '📸'
    },
    studio: {
      id: 'studio',
      name: 'بيت الإبداع',
      en: "Noor's Studio",
      x: 615,
      y: 525,
      doorX: 575,
      doorY: 575,
      roofMain: '#FFD166',
      roofDark: '#E0A82E',
      wallLight: '#FFFDF4',
      wallSide: '#FFF1C9',
      icon: '🎨'
    },
    surprises: {
      id: 'surprises',
      name: 'بيت المفاجآت',
      en: 'Surprise Box',
      x: 185,
      y: 525,
      doorX: 225,
      doorY: 575,
      roofMain: '#7CC6FE',
      roofDark: '#4B9CE0',
      wallLight: '#F4FAFF',
      wallSide: '#DCEFFF',
      icon: '🎁'
    },
    games: {
      id: 'games',
      name: 'بيت الألعاب',
      en: 'Mini Games',
      x: 400,
      y: 720,
      doorX: 400,
      doorY: 675,
      roofMain: '#6BCB9B',
      roofDark: '#44A374',
      wallLight: '#F4FDF8',
      wallSide: '#D9F5E6',
      icon: '🎮'
    }
  };

  const ATMOSPHERES = {
    morning: {
      key: 'morning',
      label: '☀️ صباح مشرق',
      skyTop: '#CBEBFF',
      skyBottom: '#FFF8EE',
      meadowLight: '#B8E994',
      meadowDark: '#96D672',
      windowGlow: '#BEE3F8',
      isNight: false,
      isSunset: false,
      catPos: { x: 445, y: 455, action: 'تلعب بجانب النافورة' }
    },
    noon: {
      key: 'noon',
      label: '🌤️ ظهيرة دافئة',
      skyTop: '#BAE3FF',
      skyBottom: '#FFF5E1',
      meadowLight: '#C5EB9B',
      meadowDark: '#A3D977',
      windowGlow: '#EBF8FF',
      isNight: false,
      isSunset: false,
      catPos: { x: 295, y: 440, action: 'تستمتع بالنسيم بين الزهور' }
    },
    sunset: {
      key: 'sunset',
      label: '🌅 غروب وردي',
      skyTop: '#FFB5C5',
      skyBottom: '#FFE0B5',
      meadowLight: '#A8D88E',
      meadowDark: '#86BE6E',
      windowGlow: '#FFE680',
      isNight: false,
      isSunset: true,
      catPos: { x: 495, y: 615, action: 'تشاهد الغروب قرب الجسر' }
    },
    night: {
      key: 'night',
      label: '🌙 ليل هادئ',
      skyTop: '#232946',
      skyBottom: '#4A4E7C',
      meadowLight: '#4E7A65',
      meadowDark: '#3A5F4E',
      windowGlow: '#FFD166',
      isNight: true,
      isSunset: false,
      catPos: { x: 335, y: 615, action: 'تجلس بهدوء تحت ضوء القمر' }
    }
  };

  const BASBOOSA_MESSAGES = [
    'مياو~ بسبوسة فخورة بنجاحك يا نور! 🐾💖',
    'خررر~ أهلاً بك في قريتك السعيدة يا ملكة 👑🐱',
    'مياو! اضغطي على أي بيت لنذهب معاً ✨',
    'بسبوسة تحب إطلالتك الجديدة كثيراً! 💕🎀',
    'ألف مبروك انتهاء الاختبارات يا أشطر نور 🌸🐾'
  ];

  let timeOverride = 'auto'; // 'auto' | 'morning' | 'noon' | 'sunset' | 'night'
  let noorPos = { x: 400, y: 485 };
  let isWalking = false;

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

  function renderIsometricHouse(h, atm) {
    return `
      <g class="iso-house-group" data-house="${h.id}" transform="translate(${h.x}, ${h.y})">
        <!-- Soft Ground Shadow -->
        <ellipse cx="0" cy="48" rx="76" ry="30" fill="rgba(54, 42, 62, 0.16)"/>

        <!-- Isometric House Base (Left & Right Walls) -->
        <polygon points="-64,4 0,36 0,-28 -64,-58" fill="${h.wallLight}" stroke="#D8C8D4" stroke-width="1.5"/>
        <polygon points="0,36 64,4 64,-58 0,-28" fill="${h.wallSide}" stroke="#D8C8D4" stroke-width="1.5"/>

        <!-- Cute Arched Door on Front-Left Wall -->
        <path d="M-40,16 L-40,-12 Q-28,-22 -16,-12 L-16,28 Z" fill="${h.roofDark}" stroke="#FFFFFF" stroke-width="1.5"/>
        <circle cx="-21" cy="8" r="2.2" fill="#FFD166"/>

        <!-- Glowing Windows -->
        <rect x="18" y="-26" width="22" height="22" rx="6" fill="${atm.windowGlow}" stroke="#FFFFFF" stroke-width="2" transform="skewY(-26)"/>
        <line x1="29" y1="-31" x2="29" y2="-9" stroke="#FFFFFF" stroke-width="1.5"/>

        <!-- Isometric Pitched Roof -->
        <polygon points="-74,-54 0,-94 74,-54 0,-18" fill="${h.roofMain}" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="0,-94 74,-54 0,-18" fill="${h.roofDark}" opacity="0.28"/>

        <!-- Chimney -->
        <polygon points="26,-82 40,-75 40,-56 26,-63" fill="${h.wallLight}" stroke="#D8C8D4" stroke-width="1.2"/>

        <!-- House Emblem Badge -->
        <circle cx="0" cy="-56" r="18" fill="#FFFFFF" stroke="${h.roofMain}" stroke-width="2.5"/>
        <text x="0" y="-50" text-anchor="middle" font-size="18">${h.icon}</text>

        <!-- Arabic Signboard Pill -->
        <g transform="translate(0, 56)">
          <rect x="-54" y="-13" width="108" height="26" rx="13" fill="#FFFFFF" stroke="${h.roofMain}" stroke-width="2"/>
          <text x="0" y="5" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="13" fill="#4A3540">${h.name}</text>
        </g>
      </g>
    `;
  }

  function renderTree(x, y, scale, isNight) {
    const c1 = isNight ? '#3D7A68' : '#7ED99A';
    const c2 = isNight ? '#2F6153' : '#5EC282';
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})">
        <ellipse cx="0" cy="24" rx="22" ry="9" fill="rgba(0,0,0,0.12)"/>
        <rect x="-5" y="4" width="10" height="20" rx="4" fill="#A67458"/>
        <circle cx="0" cy="-8" r="22" fill="${c2}"/>
        <circle cx="-8" cy="-14" r="16" fill="${c1}"/>
        <circle cx="10" cy="-12" r="14" fill="${c1}"/>
      </g>
    `;
  }

  function renderBasboosaSVG(atm) {
    return `
      <g id="village-basboosa" class="basboosa-actor" transform="translate(${atm.catPos.x}, ${atm.catPos.y})" role="button" aria-label="القطة بسبوسة">
        <ellipse cx="0" cy="22" rx="22" ry="8" fill="rgba(0,0,0,0.16)"/>
        <!-- Fluffy Tail -->
        <path d="M14 12 Q32 4 28 -10 Q24 -16 18 -8" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
        <!-- Fluffy White Body -->
        <ellipse cx="0" cy="8" rx="17" ry="14" fill="#FFFFFF" stroke="#E8DCE2" stroke-width="1.4"/>
        <!-- Cat Head -->
        <circle cx="-4" cy="-10" r="14" fill="#FFFFFF" stroke="#E8DCE2" stroke-width="1.4"/>
        <!-- Ears -->
        <polygon points="-15,-18 -12,-30 -4,-21" fill="#FFFFFF" stroke="#E8DCE2" stroke-width="1.2"/>
        <polygon points="-13,-19 -11,-27 -6,-21" fill="#FFB7C5"/>
        <polygon points="2,-21 8,-30 10,-17" fill="#FFFFFF" stroke="#E8DCE2" stroke-width="1.2"/>
        <polygon points="3,-21 7,-27 8,-19" fill="#FFB7C5"/>
        <!-- Pink Collar & Golden Bell -->
        <path d="M-14 1 Q-4 6 7 1" fill="none" stroke="#FF8FAB" stroke-width="4" stroke-linecap="round"/>
        <circle cx="-4" cy="5" r="3.6" fill="#FFD166" stroke="#C98A18" stroke-width="1"/>
        <!-- Cute Eyes & Pink Nose -->
        <circle cx="-9" cy="-11" r="2.2" fill="#2E1A11"/>
        <circle cx="1" cy="-11" r="2.2" fill="#2E1A11"/>
        <circle cx="-4" cy="-7" r="1.6" fill="#FF8FAB"/>
        <!-- Name Tag -->
        <rect x="-24" y="25" width="48" height="17" rx="8.5" fill="#FFF0F5" stroke="#FF9EBB" stroke-width="1.2"/>
        <text x="0" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#D95D82">بسبوسة</text>
      </g>
    `;
  }

  function renderVillage() {
    const container = document.getElementById('village-canvas-wrap');
    if (!container) return;

    const atm = detectAtmosphere();
    const badge = document.getElementById('atmosphere-badge');
    if (badge) badge.textContent = atm.label;

    const timeLabel = document.getElementById('time-mode-label');
    if (timeLabel) {
      const names = { auto: 'تلقائي', morning: 'صباح', noon: 'ظهيرة', sunset: 'غروب', night: 'ليل' };
      timeLabel.textContent = names[timeOverride] || 'تلقائي';
    }

    const celestialSVG = atm.isNight
      ? `
        <circle cx="670" cy="85" r="32" fill="#FFF3B0"/>
        <circle cx="682" cy="77" r="27" fill="${atm.skyTop}"/>
        <g fill="#FFFFFF" opacity="0.85">
          <circle cx="130" cy="65" r="2.5"/><circle cx="240" cy="45" r="2"/><circle cx="380" cy="70" r="3"/>
          <circle cx="510" cy="40" r="2.2"/><circle cx="740" cy="135" r="2.5"/><circle cx="95" cy="145" r="2"/>
        </g>
      `
      : `
        <circle cx="675" cy="82" r="34" fill="${atm.isSunset ? '#FF9E7D' : '#FFE07D'}" opacity="0.9"/>
        <g fill="#FFFFFF" opacity="0.78">
          <ellipse cx="160" cy="74" rx="42" ry="16"/><ellipse cx="185" cy="70" rx="28" ry="14"/>
          <ellipse cx="510" cy="64" rx="38" ry="14"/><ellipse cx="532" cy="61" rx="24" ry="12"/>
        </g>
      `;

    const miniNoorSVG = window.NoorCharacter
      ? window.NoorCharacter.renderMiniSVG('map_noor')
      : '';

    container.innerHTML = `
      <svg viewBox="0 0 800 900" xmlns="http://www.w3.org/2000/svg" aria-label="خريطة قرية نور التفاعلية">
        <defs>
          <linearGradient id="villageSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${atm.skyTop}"/>
            <stop offset="100%" stop-color="${atm.skyBottom}"/>
          </linearGradient>
          <linearGradient id="meadowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${atm.meadowLight}"/>
            <stop offset="100%" stop-color="${atm.meadowDark}"/>
          </linearGradient>
        </defs>

        <!-- Sky Background -->
        <rect width="800" height="900" rx="34" fill="url(#villageSky)"/>
        ${celestialSVG}

        <!-- Isometric Floating Island Base -->
        <polygon points="400,145 775,470 400,845 25,470" fill="#D5B895"/>
        <polygon points="400,130 775,455 400,825 25,455" fill="url(#meadowGrad)"/>

        <!-- Sparkling Stream & Wooden Bridge -->
        <path d="M250,625 Q400,565 565,640 L535,672 Q400,602 280,655 Z" fill="#7CC6FE" opacity="0.88"/>
        <!-- Wooden Bridge -->
        <g transform="translate(400, 616)">
          <rect x="-34" y="-18" width="68" height="36" rx="8" fill="#C98E63" stroke="#8C5835" stroke-width="2"/>
          <line x1="-20" y1="-18" x2="-20" y2="18" stroke="#8C5835" stroke-width="2"/>
          <line x1="0" y1="-18" x2="0" y2="18" stroke="#8C5835" stroke-width="2"/>
          <line x1="20" y1="-18" x2="20" y2="18" stroke="#8C5835" stroke-width="2"/>
        </g>

        <!-- Cream Cobblestone Pathways Connecting All 5 Houses -->
        <g fill="none" stroke="#FFF6E8" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity="0.94">
          <path d="M400,455 L260,325"/>
          <path d="M400,455 L540,325"/>
          <path d="M400,455 L225,575"/>
          <path d="M400,455 L575,575"/>
          <path d="M400,455 L400,675"/>
        </g>

        <!-- Central Plaza & Animated Stone Fountain -->
        <g transform="translate(400, 445)">
          <ellipse cx="0" cy="8" rx="58" ry="26" fill="#FFF6E8" stroke="#E5D5C0" stroke-width="2"/>
          <ellipse cx="0" cy="4" rx="38" ry="17" fill="#87CEFA" stroke="#FFFFFF" stroke-width="2.5"/>
          <ellipse cx="0" cy="2" rx="22" ry="10" fill="#BDE4FF"/>
          <path d="M0,-16 Q-12,-6 -16,4 M0,-16 Q12,-6 16,4" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="0" cy="-18" r="4" fill="#FFFFFF"/>
        </g>

        <!-- Decorative Trees & Flower Clusters -->
        ${renderTree(400, 210, 0.95, atm.isNight)}
        ${renderTree(115, 420, 0.9, atm.isNight)}
        ${renderTree(690, 420, 0.9, atm.isNight)}
        ${renderTree(265, 725, 0.85, atm.isNight)}
        ${renderTree(535, 725, 0.85, atm.isNight)}

        <!-- Flower Accents -->
        <g>
          <circle cx="330" cy="395" r="5" fill="#FF8FAB"/><circle cx="342" cy="402" r="4" fill="#FFD166"/>
          <circle cx="468" cy="395" r="5" fill="#B892FF"/><circle cx="456" cy="403" r="4" fill="#FF8FAB"/>
          <circle cx="320" cy="525" r="5" fill="#FFD166"/><circle cx="482" cy="525" r="5" fill="#FF8FAB"/>
        </g>

        <!-- The 5 Isometric Houses -->
        ${renderIsometricHouse(HOUSES.museum, atm)}
        ${renderIsometricHouse(HOUSES.closet, atm)}
        ${renderIsometricHouse(HOUSES.surprises, atm)}
        ${renderIsometricHouse(HOUSES.studio, atm)}
        ${renderIsometricHouse(HOUSES.games, atm)}

        <!-- Basboosa the Fluffy White Cat -->
        ${renderBasboosaSVG(atm)}

        <!-- Live Synced Noor Character Walking in the Village -->
        <g id="village-noor-avatar" class="village-noor-mover" transform="translate(${noorPos.x}, ${noorPos.y})">
          <g id="village-noor-bob" transform="translate(-52, -135) scale(0.33)">
            ${miniNoorSVG}
          </g>
        </g>
      </svg>
    `;

    bindVillageInteractions();
  }

  function bindVillageInteractions() {
    document.querySelectorAll('.iso-house-group').forEach((group) => {
      group.addEventListener('click', () => {
        const houseId = group.dataset.house;
        walkNoorToHouse(houseId);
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

  function walkNoorToHouse(houseId) {
    const house = HOUSES[houseId];
    if (!house || isWalking) return;

    isWalking = true;
    const status = document.getElementById('village-status-bar');
    if (status) {
      status.innerHTML = `<span>نور تتجه إلى <strong>${house.name}</strong> ${house.icon}...</span>`;
    }

    const avatarEl = document.getElementById('village-noor-avatar');
    noorPos = { x: house.doorX, y: house.doorY };

    if (avatarEl) {
      avatarEl.classList.add('walking');
      avatarEl.setAttribute('transform', `translate(${noorPos.x}, ${noorPos.y})`);
    }

    if (window.NooryApp && window.NooryApp.playStepChime) {
      window.NooryApp.playStepChime();
    }

    setTimeout(() => {
      if (avatarEl) avatarEl.classList.remove('walking');
      isWalking = false;
      if (status) {
        status.innerHTML = `<span>اضغطي على أي بيت لتتمشى نور إليه، أو داعبي بسبوسة 🐾</span>`;
      }
      if (window.NooryApp && window.NooryApp.openRoom) {
        window.NooryApp.openRoom(houseId);
      }
    }, 880);
  }

  function interactWithBasboosa() {
    const catEl = document.getElementById('village-basboosa');
    if (catEl) {
      catEl.classList.remove('meow-jump');
      void catEl.offsetWidth;
      catEl.classList.add('meow-jump');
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

  function cycleTimeMode() {
    const order = ['auto', 'morning', 'noon', 'sunset', 'night'];
    const nextIdx = (order.indexOf(timeOverride) + 1) % order.length;
    timeOverride = order[nextIdx];
    renderVillage();
  }

  function initVillage() {
    renderVillage();

    // Sync Noor's miniature avatar immediately whenever outfit changes in Closet
    if (window.NoorCharacter && window.NoorCharacter.onChange) {
      window.NoorCharacter.onChange(() => {
        const bobWrap = document.getElementById('village-noor-bob');
        if (bobWrap) {
          bobWrap.innerHTML = window.NoorCharacter.renderMiniSVG('map_noor');
        }
      });
    }

    // Dock buttons also trigger Noor walking to the selected house
    document.querySelectorAll('.dock-item[data-target-house]').forEach((btn) => {
      btn.addEventListener('click', () => {
        walkNoorToHouse(btn.dataset.targetHouse);
      });
    });

    const cycleBtn = document.getElementById('btn-cycle-time');
    if (cycleBtn) {
      cycleBtn.addEventListener('click', cycleTimeMode);
    }
  }

  window.NooryVillage = {
    init: initVillage,
    render: renderVillage,
    walkTo: walkNoorToHouse
  };
})();
