(function () {
  'use strict';

  const HOUSES = {
    closet: {
      id: 'closet', name: 'بيت الملابس', en: "Noor's Closet",
      x: 565, y: 265, doorX: 545, doorY: 325,
      roofMain: '#F59BB2', roofDark: '#D9738F', wallLight: '#FFF9FB', wallSide: '#FDE8EF',
      icon: '👗', labelColor: '#D95D82'
    },
    museum: {
      id: 'museum', name: 'بيت الذكريات', en: "Noor's Museum",
      x: 235, y: 265, doorX: 255, doorY: 325,
      roofMain: '#C3A6F5', roofDark: '#9A78D9', wallLight: '#FCF9FF', wallSide: '#EFE5FF',
      icon: '📸', labelColor: '#7D58C4'
    },
    studio: {
      id: 'studio', name: 'بيت الإبداع', en: "Noor's Studio",
      x: 615, y: 530, doorX: 580, doorY: 582,
      roofMain: '#F7D070', roofDark: '#D9A73B', wallLight: '#FFFDF7', wallSide: '#FDF2D2',
      icon: '🎨', labelColor: '#B88218'
    },
    surprises: {
      id: 'surprises', name: 'بيت المفاجآت', en: 'Surprise Box',
      x: 185, y: 530, doorX: 220, doorY: 582,
      roofMain: '#8AC6F7', roofDark: '#579CD6', wallLight: '#F7FBFF', wallSide: '#E1F1FF',
      icon: '🎁', labelColor: '#367BB5'
    },
    games: {
      id: 'games', name: 'بيت الألعاب', en: 'Mini Games',
      x: 400, y: 725, doorX: 400, doorY: 682,
      roofMain: '#88CFA6', roofDark: '#59A87B', wallLight: '#F7FDF9', wallSide: '#E1F7EA',
      icon: '🎮', labelColor: '#3A875C'
    }
  };

  const ATMOSPHERES = {
    morning: {
      key: 'morning', label: '☀️ صباح مشرق',
      skyTop: '#D9F1FF', skyBottom: '#FFF8F2',
      waterMain: '#8ED2F5', waterRipple: '#E6F7FF',
      grassLight: '#BFE8A3', grassDark: '#9AD17B',
      windowGlow: '#CBEBFF', isNight: false, isSunset: false
    },
    noon: {
      key: 'noon', label: '🌤️ ظهيرة دافئة',
      skyTop: '#C9ECFF', skyBottom: '#FFF7E8',
      waterMain: '#84CCF2', waterRipple: '#E0F5FF',
      grassLight: '#C7EC9E', grassDark: '#A3D977',
      windowGlow: '#E3F6FF', isNight: false, isSunset: false
    },
    sunset: {
      key: 'sunset', label: '🌅 غروب وردي',
      skyTop: '#FFC2D1', skyBottom: '#FFE5C4',
      waterMain: '#9EC5EB', waterRipple: '#FFE8F0',
      grassLight: '#AEDB95', grassDark: '#8DC274',
      windowGlow: '#FFE680', isNight: false, isSunset: true
    },
    night: {
      key: 'night', label: '🌙 ليل هادئ',
      skyTop: '#262D4D', skyBottom: '#4B5282',
      waterMain: '#3E6594', waterRipple: '#8BB8E8',
      grassLight: '#5C8A72', grassDark: '#456E59',
      windowGlow: '#FFD166', isNight: true, isSunset: false
    }
  };

  const BASBOOSA_MESSAGES = [
    'مياو~ بسبوسة فخورة بنجاحك يا نور! 🐾💖',
    'خررر~ يلا نتمشى سوا ونشوف البيوت يا ملكة 👑🐱',
    'مياو! اضغطي على أي بيت لنمشي أنا وأنتِ إليه ✨',
    'بسبوسة تحب إطلالتك الجديدة كثيراً! 💕🎀',
    'ألف مبروك انتهاء الاختبارات يا أشطر نور 🌸🐾'
  ];

  let timeOverride = 'auto';
  // Noor & Basboosa start together near the upper-right of the central fountain (matching reference!)
  let noorPos = { x: 472, y: 382 };
  let catPos = { x: 514, y: 396 };
  let isWalking = false;

  function detectAtmosphere() {
    if (timeOverride !== 'auto' && ATMOSPHERES[timeOverride]) return ATMOSPHERES[timeOverride];
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) return ATMOSPHERES.morning;
    if (hour >= 12 && hour < 17) return ATMOSPHERES.noon;
    if (hour >= 17 && hour < 20) return ATMOSPHERES.sunset;
    return ATMOSPHERES.night;
  }

  /* Cute Flower Cluster Helper */
  function renderFlowerCluster(x, y, colors) {
    const c1 = colors[0] || '#FF8FAB';
    const c2 = colors[1] || '#FFD166';
    const c3 = colors[2] || '#B892FF';
    return `
      <g transform="translate(${x}, ${y})">
        <ellipse cx="0" cy="4" rx="18" ry="8" fill="#6BB86E" opacity="0.75"/>
        <circle cx="-9" cy="1" r="4.5" fill="${c1}"/><circle cx="-9" cy="1" r="1.6" fill="#FFFDF5"/>
        <circle cx="0" cy="-3" r="5" fill="${c2}"/><circle cx="0" cy="-3" r="1.8" fill="#FFFDF5"/>
        <circle cx="9" cy="2" r="4.5" fill="${c3}"/><circle cx="9" cy="2" r="1.6" fill="#FFFDF5"/>
        <circle cx="-3" cy="5" r="3.8" fill="#FFFFFF"/><circle cx="-3" cy="5" r="1.4" fill="#FFD166"/>
      </g>
    `;
  }

  /* Lush Rounded Storybook Tree */
  function renderTree(x, y, scale, isNight) {
    const c1 = isNight ? '#448571' : '#8AD98E';
    const c2 = isNight ? '#336958' : '#68BF71';
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})">
        <ellipse cx="0" cy="24" rx="22" ry="9" fill="rgba(45, 35, 50, 0.14)"/>
        <rect x="-5" y="4" width="10" height="20" rx="4" fill="#A87654"/>
        <circle cx="0" cy="-9" r="23" fill="${c2}"/>
        <circle cx="-9" cy="-14" r="16" fill="${c1}"/>
        <circle cx="10" cy="-12" r="15" fill="${c1}"/>
        <circle cx="-4" cy="-22" r="12" fill="#A5E8A4" opacity="${isNight ? '0.2' : '0.55'}"/>
      </g>
    `;
  }

  /* Garden Lantern (glows warmly at sunset & night) */
  function renderLantern(x, y, atm) {
    const glow = (atm.isNight || atm.isSunset)
      ? `<circle cx="0" cy="-22" r="16" fill="#FFD166" opacity="0.38"/>`
      : '';
    return `
      <g transform="translate(${x}, ${y})">
        ${glow}
        <rect x="-2" y="-18" width="4" height="20" rx="2" fill="#4A3E48"/>
        <rect x="-5" y="-26" width="10" height="10" rx="3" fill="${atm.isNight ? '#FFE680' : '#FFF8E7'}" stroke="#4A3E48" stroke-width="1.5"/>
        <polygon points="-7,-26 0,-32 7,-26" fill="#4A3E48"/>
      </g>
    `;
  }

  /* White Picket Fence Segment */
  function renderFence(x, y, count) {
    let posts = '';
    for (let i = 0; i < count; i++) {
      const px = i * 11;
      posts += `<rect x="${px}" y="-12" width="6" height="16" rx="2" fill="#FFFDF9" stroke="#D8C9B8" stroke-width="1"/>`;
    }
    return `
      <g transform="translate(${x}, ${y})">
        <rect x="0" y="-7" width="${count * 11 - 4}" height="3" fill="#EFE4D6"/>
        ${posts}
      </g>
    `;
  }

  /* Detailed Storybook Cottage */
  function renderStorybookHouse(h, atm) {
    return `
      <g class="iso-house-group" data-house="${h.id}" transform="translate(${h.x}, ${h.y})">
        <!-- Soft Ground Shadow -->
        <ellipse cx="0" cy="48" rx="76" ry="28" fill="rgba(54, 42, 62, 0.14)"/>

        <!-- Left & Right Cottage Walls -->
        <polygon points="-64,6 0,36 0,-28 -64,-56" fill="${h.wallLight}" stroke="#D8C8D4" stroke-width="1.5" stroke-linejoin="round"/>
        <polygon points="0,36 64,6 64,-56 0,-28" fill="${h.wallSide}" stroke="#D8C8D4" stroke-width="1.5" stroke-linejoin="round"/>

        <!-- Arched Cozy Front Door -->
        <path d="M-40,17 L-40,-10 Q-28,-22 -16,-10 L-16,28 Z" fill="${h.roofDark}" stroke="#FFFFFF" stroke-width="1.8"/>
        <circle cx="-21" cy="8" r="2.2" fill="#FFD166"/>

        <!-- Window with Flower Box on Right Wall -->
        <g transform="translate(28, -14) skewY(-25)">
          <rect x="-12" y="-12" width="24" height="22" rx="6" fill="${atm.windowGlow}" stroke="#FFFFFF" stroke-width="2"/>
          <line x1="0" y1="-12" x2="0" y2="10" stroke="#FFFFFF" stroke-width="1.5"/>
          <line x1="-12" y1="-1" x2="12" y2="-1" stroke="#FFFFFF" stroke-width="1.5"/>
          <!-- Window Flower Box -->
          <rect x="-14" y="10" width="28" height="7" rx="3" fill="#C98E63"/>
          <circle cx="-7" cy="9" r="3.5" fill="#FF8FAB"/>
          <circle cx="0" cy="8" r="3.5" fill="#FFD166"/>
          <circle cx="7" cy="9" r="3.5" fill="#B892FF"/>
        </g>

        <!-- Chimney -->
        <polygon points="26,-82 40,-75 40,-54 26,-61" fill="${h.wallLight}" stroke="#D8C8D4" stroke-width="1.3"/>

        <!-- Scalloped Storybook Roof -->
        <polygon points="-75,-52 0,-94 75,-52 0,-16" fill="${h.roofMain}" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="0,-94 75,-52 0,-16" fill="${h.roofDark}" opacity="0.24"/>

        <!-- Gable Emblem Medallion -->
        <circle cx="0" cy="-54" r="18" fill="#FFFFFF" stroke="${h.roofMain}" stroke-width="2.5"/>
        <text x="0" y="-48" text-anchor="middle" font-size="18">${h.icon}</text>

        <!-- Potted Flowers beside Door -->
        <circle cx="-52" cy="18" r="5" fill="#FF8FAB"/><circle cx="-46" cy="21" r="4.5" fill="#FFD166"/>

        <!-- Clean Pill Label -->
        <g transform="translate(0, 58)">
          <rect x="-54" y="-13" width="108" height="25" rx="12.5" fill="#FFFFFF" stroke="${h.roofMain}" stroke-width="2"/>
          <text x="0" y="4" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="12.5" fill="${h.labelColor}">${h.name}</text>
        </g>
      </g>
    `;
  }

  /* Cute Calico/White Kitten Basboosa (proportional to small Noor) */
  function renderBasboosaSVG() {
    return `
      <g id="village-basboosa" class="village-actor-mover" transform="translate(${catPos.x}, ${catPos.y})" role="button" aria-label="القطة بسبوسة">
        <g id="village-basboosa-bob">
          <ellipse cx="0" cy="14" rx="15" ry="5.5" fill="rgba(0,0,0,0.15)"/>
          <!-- Fluffy Tail -->
          <path d="M10 6 Q24 0 21 -10 Q18 -14 13 -7" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
          <!-- Kitten Body -->
          <ellipse cx="0" cy="4" rx="12" ry="10" fill="#FFFFFF" stroke="#DFD0D8" stroke-width="1.2"/>
          <path d="M4 -2 Q11 2 9 9 Q3 10 2 3 Z" fill="#D9A066" opacity="0.75"/>
          <!-- Kitten Head -->
          <circle cx="-3" cy="-9" r="10.5" fill="#FFFFFF" stroke="#DFD0D8" stroke-width="1.2"/>
          <path d="M-12 -14 Q-6 -20 -1 -14 Z" fill="#D9A066" opacity="0.7"/>
          <!-- Ears -->
          <polygon points="-12,-15 -9,-25 -3,-17" fill="#FFFFFF" stroke="#DFD0D8" stroke-width="1.1"/>
          <polygon points="-10,-16 -8,-22 -5,-17" fill="#FFB7C5"/>
          <polygon points="2,-17 7,-25 8,-14" fill="#FFFFFF" stroke="#DFD0D8" stroke-width="1.1"/>
          <polygon points="3,-17 6,-22 7,-16" fill="#FFB7C5"/>
          <!-- Pink Collar & Gold Bell -->
          <path d="M-10 -1 Q-3 3 5 -1" fill="none" stroke="#FF8FAB" stroke-width="3" stroke-linecap="round"/>
          <circle cx="-3" cy="2" r="2.6" fill="#FFD166" stroke="#C98A18" stroke-width="0.8"/>
          <!-- Cute Face -->
          <circle cx="-7" cy="-10" r="1.7" fill="#2E1A11"/>
          <circle cx="1" cy="-10" r="1.7" fill="#2E1A11"/>
          <circle cx="-3" cy="-7" r="1.3" fill="#FF8FAB"/>
        </g>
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
      ? `<circle cx="675" cy="78" r="30" fill="#FFF3B0"/><circle cx="687" cy="70" r="25" fill="${atm.skyTop}"/><g fill="#FFFFFF" opacity="0.85"><circle cx="130" cy="60" r="2.5"/><circle cx="240" cy="40" r="2"/><circle cx="380" cy="65" r="3"/><circle cx="510" cy="38" r="2.2"/><circle cx="745" cy="130" r="2.5"/><circle cx="95" cy="140" r="2"/></g>`
      : `<circle cx="680" cy="76" r="32" fill="${atm.isSunset ? '#FF9E7D' : '#FFE07D'}" opacity="0.9"/><g fill="#FFFFFF" opacity="0.82"><ellipse cx="155" cy="68" rx="44" ry="16"/><ellipse cx="182" cy="64" rx="28" ry="14"/><ellipse cx="515" cy="58" rx="38" ry="14"/><ellipse cx="538" cy="55" rx="24" ry="12"/></g>`;

    const miniNoorSVG = window.NoorCharacter ? window.NoorCharacter.renderMiniSVG('map_noor', 'wave') : '';

    container.innerHTML = `
      <svg viewBox="0 0 800 910" xmlns="http://www.w3.org/2000/svg" aria-label="خريطة قرية نور التفاعلية">
        <defs>
          <linearGradient id="villageSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${atm.skyTop}"/>
            <stop offset="100%" stop-color="${atm.skyBottom}"/>
          </linearGradient>
          <linearGradient id="meadowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${atm.grassLight}"/>
            <stop offset="100%" stop-color="${atm.grassDark}"/>
          </linearGradient>
        </defs>

        <!-- Sky & Surrounding Gentle Sea/River -->
        <rect width="800" height="910" rx="32" fill="url(#villageSky)"/>
        ${celestialSVG}

        <!-- Water Lagoon Surrounding the Island -->
        <path d="M0,560 Q400,510 800,560 L800,910 L0,910 Z" fill="${atm.waterMain}"/>
        <g stroke="${atm.waterRipple}" stroke-width="2.5" stroke-linecap="round" opacity="0.65" fill="none">
          <path d="M70,790 Q110,784 150,790"/>
          <path d="M590,810 Q640,804 690,810"/>
          <path d="M260,865 Q320,858 380,865"/>
          <path d="M470,875 Q520,869 570,875"/>
        </g>

        <!-- Lush Organic Rounded Island Earth & Grass -->
        <path d="M400,135 C585,135 765,270 768,470 C771,675 595,845 400,845 C205,845 29,675 32,470 C35,270 215,135 400,135 Z" fill="#D8BA96"/>
        <path d="M400,120 C585,120 765,255 768,455 C771,655 595,825 400,825 C205,825 29,655 32,455 C35,255 215,120 400,120 Z" fill="url(#meadowGrad)"/>

        <!-- Gentle Winding Stream inside Lower Island -->
        <path d="M135,645 Q400,575 665,645 L635,682 Q400,615 165,682 Z" fill="${atm.waterMain}" stroke="#E5F6FF" stroke-width="2"/>

        <!-- Curved Stone Bridge over the Stream -->
        <g transform="translate(400, 622)">
          <rect x="-36" y="-20" width="72" height="40" rx="12" fill="#E6D8C8" stroke="#B59F88" stroke-width="2"/>
          <line x1="-22" y1="-20" x2="-22" y2="20" stroke="#B59F88" stroke-width="2"/>
          <line x1="0" y1="-20" x2="0" y2="20" stroke="#B59F88" stroke-width="2"/>
          <line x1="22" y1="-20" x2="22" y2="20" stroke="#B59F88" stroke-width="2"/>
        </g>

        <!-- Winding Cobblestone Pathways -->
        <g fill="none" stroke="#F6EDE2" stroke-width="30" stroke-linecap="round" stroke-linejoin="round">
          <path d="M400,455 Q330,385 255,325"/>
          <path d="M400,455 Q475,385 545,325"/>
          <path d="M400,455 Q310,515 220,582"/>
          <path d="M400,455 Q490,515 580,582"/>
          <path d="M400,455 L400,682"/>
        </g>
        <!-- Cobblestone Texture Dots along Paths -->
        <g fill="none" stroke="#D9CBB8" stroke-width="4" stroke-dasharray="2 16" stroke-linecap="round">
          <path d="M400,455 Q330,385 255,325"/>
          <path d="M400,455 Q475,385 545,325"/>
          <path d="M400,455 Q310,515 220,582"/>
          <path d="M400,455 Q490,515 580,582"/>
          <path d="M400,455 L400,682"/>
        </g>

        <!-- Central Tiered Stone Fountain with Water Lilies -->
        <g transform="translate(400, 452)">
          <ellipse cx="0" cy="8" rx="64" ry="30" fill="#F5EDE3" stroke="#D5C4B0" stroke-width="2.5"/>
          <ellipse cx="0" cy="4" rx="46" ry="21" fill="#87CEFA" stroke="#FFFFFF" stroke-width="2.5"/>
          <ellipse cx="0" cy="2" rx="28" ry="12" fill="#BDE4FF"/>
          <!-- Water Lilies -->
          <circle cx="-24" cy="8" r="5" fill="#7ED99A"/><circle cx="-24" cy="7" r="2.5" fill="#FF8FAB"/>
          <circle cx="26" cy="6" r="5" fill="#7ED99A"/><circle cx="26" cy="5" r="2.5" fill="#FFD166"/>
          <!-- Fountain Spout -->
          <path d="M0,-20 Q-14,-8 -18,4 M0,-20 Q14,-8 18,4" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="0" cy="-22" r="5" fill="#FFFFFF"/>
        </g>

        <!-- White Picket Fences & Garden Props -->
        ${renderFence(345, 295, 7)}
        ${renderFence(88, 435, 6)}
        ${renderFence(645, 435, 6)}

        <!-- Cozy Wooden Park Bench -->
        <g transform="translate(652, 650)">
          <rect x="-22" y="-10" width="44" height="8" rx="3" fill="#C98E63"/>
          <rect x="-22" y="0" width="44" height="7" rx="3" fill="#B57B52"/>
          <rect x="-18" y="6" width="4" height="9" fill="#7C5236"/>
          <rect x="14" y="6" width="4" height="9" fill="#7C5236"/>
        </g>

        <!-- Lush Trees -->
        ${renderTree(400, 195, 0.95, atm.isNight)}
        ${renderTree(115, 365, 0.92, atm.isNight)}
        ${renderTree(685, 365, 0.92, atm.isNight)}
        ${renderTree(105, 635, 0.85, atm.isNight)}
        ${renderTree(695, 635, 0.85, atm.isNight)}
        ${renderTree(240, 745, 0.88, atm.isNight)}
        ${renderTree(560, 745, 0.88, atm.isNight)}

        <!-- Rich Floral Gardens & Flower Beds -->
        ${renderFlowerCluster(310, 395, ['#FF8FAB', '#FFD166', '#B892FF'])}
        ${renderFlowerCluster(492, 465, ['#FF8FAB', '#FFFFFF', '#FFD166'])}
        ${renderFlowerCluster(305, 515, ['#B892FF', '#FF8FAB', '#FFFFFF'])}
        ${renderFlowerCluster(145, 465, ['#FF8FAB', '#FFD166', '#FFFFFF'])}
        ${renderFlowerCluster(655, 465, ['#B892FF', '#FF8FAB', '#FFD166'])}
        ${renderFlowerCluster(295, 695, ['#FF8FAB', '#FFD166', '#FFFFFF'])}
        ${renderFlowerCluster(505, 695, ['#B892FF', '#FF8FAB', '#FFD166'])}
        ${renderFlowerCluster(185, 745, ['#FF8FAB', '#FFFFFF', '#FFD166'])}
        ${renderFlowerCluster(615, 745, ['#FF8FAB', '#B892FF', '#FFD166'])}

        <!-- Garden Lanterns -->
        ${renderLantern(335, 435, atm)}
        ${renderLantern(465, 435, atm)}
        ${renderLantern(335, 575, atm)}
        ${renderLantern(465, 575, atm)}

        <!-- 5 Storybook Houses -->
        ${renderStorybookHouse(HOUSES.museum, atm)}
        ${renderStorybookHouse(HOUSES.closet, atm)}
        ${renderStorybookHouse(HOUSES.surprises, atm)}
        ${renderStorybookHouse(HOUSES.studio, atm)}
        ${renderStorybookHouse(HOUSES.games, atm)}

        <!-- Small Proportional Basboosa & Noor Walking Together -->
        ${renderBasboosaSVG()}
        <g id="village-noor-avatar" class="village-actor-mover" transform="translate(${noorPos.x}, ${noorPos.y})">
          <g transform="translate(-23, -62) scale(0.145)">
            <g id="village-noor-bob">${miniNoorSVG}</g>
          </g>
        </g>
      </svg>
    `;

    bindVillageInteractions();
  }

  function bindVillageInteractions() {
    document.querySelectorAll('.iso-house-group').forEach((group) => {
      group.addEventListener('click', () => walkNoorAndCatToHouse(group.dataset.house));
    });
    const catEl = document.getElementById('village-basboosa');
    if (catEl) {
      catEl.addEventListener('click', (e) => {
        e.stopPropagation();
        interactWithBasboosa();
      });
    }
  }

  /* Noor & Basboosa walk together along the cobblestone path right to the house door and enter! */
  function walkNoorAndCatToHouse(houseId) {
    const house = HOUSES[houseId];
    if (!house || isWalking) return;
    isWalking = true;

    const status = document.getElementById('village-status-bar');
    if (status) status.innerHTML = `<span>نور وبسبوسة يتمشيان معاً إلى <strong>${house.name}</strong> ${house.icon}...</span>`;

    const avatarEl = document.getElementById('village-noor-avatar');
    const catEl = document.getElementById('village-basboosa');

    // Step 1: Walk to central fountain plaza first so they follow the stone paths
    noorPos = { x: 400, y: 465 };
    catPos = { x: 428, y: 472 };
    if (avatarEl) {
      avatarEl.classList.add('walking');
      avatarEl.setAttribute('transform', `translate(${noorPos.x}, ${noorPos.y})`);
    }
    if (catEl) {
      catEl.classList.add('walking');
      catEl.setAttribute('transform', `translate(${catPos.x}, ${catPos.y})`);
    }
    if (window.NooryApp && window.NooryApp.playStepChime) window.NooryApp.playStepChime();

    // Step 2: Walk together along path to the target house door
    setTimeout(() => {
      noorPos = { x: house.doorX, y: house.doorY };
      catPos = { x: house.doorX + 26, y: house.doorY + 6 };
      if (avatarEl) avatarEl.setAttribute('transform', `translate(${noorPos.x}, ${noorPos.y})`);
      if (catEl) catEl.setAttribute('transform', `translate(${catPos.x}, ${catPos.y})`);
    }, 440);

    // Step 3: Cute enter-door shrink/fade effect then open room
    setTimeout(() => {
      if (avatarEl) avatarEl.classList.add('entering-door');
      if (catEl) catEl.classList.add('entering-door');
    }, 920);

    setTimeout(() => {
      if (avatarEl) avatarEl.classList.remove('walking', 'entering-door');
      if (catEl) catEl.classList.remove('walking', 'entering-door');
      isWalking = false;
      if (status) status.innerHTML = `<span>اضغطي على أي بيت لتتمشى نور إليه، أو داعبي بسبوسة 🐾</span>`;
      if (window.NooryApp && window.NooryApp.openRoom) window.NooryApp.openRoom(houseId);
    }, 1220);
  }

  function interactWithBasboosa() {
    const catEl = document.getElementById('village-basboosa');
    if (catEl) {
      catEl.classList.remove('meow-jump');
      void catEl.offsetWidth;
      catEl.classList.add('meow-jump');
    }
    if (window.NooryApp && window.NooryApp.playMeowSound) window.NooryApp.playMeowSound();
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
    if (window.NoorCharacter && window.NoorCharacter.onChange) {
      window.NoorCharacter.onChange(() => {
        const bobWrap = document.getElementById('village-noor-bob');
        if (bobWrap) bobWrap.innerHTML = window.NoorCharacter.renderMiniSVG('map_noor', 'wave');
      });
    }
    document.querySelectorAll('.dock-item[data-target-house]').forEach((btn) => {
      btn.addEventListener('click', () => walkNoorAndCatToHouse(btn.dataset.targetHouse));
    });
    const cycleBtn = document.getElementById('btn-cycle-time');
    if (cycleBtn) cycleBtn.addEventListener('click', cycleTimeMode);
  }

  window.NooryVillage = { init: initVillage, render: renderVillage, walkTo: walkNoorAndCatToHouse };
})();
