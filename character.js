(function () {
  'use strict';

  const STORAGE_OUTFIT_KEY = 'noory_current_outfit_v1';
  const STORAGE_LOOKS_KEY = 'noory_saved_looks_v1';

  const COLOR_PALETTES = {
    pink: {
      name: 'وردي',
      base: '#FF9EBB',
      light: '#FFC8D9',
      dark: '#E26A8E',
      trim: '#FFF7FA',
      accent: '#D94E78'
    },
    lavender: {
      name: 'بنفسجي',
      base: '#BFA2FF',
      light: '#DFD0FF',
      dark: '#936FE6',
      trim: '#FAF7FF',
      accent: '#764EC9'
    },
    cream: {
      name: 'أبيض كريمي',
      base: '#FFF9F2',
      light: '#FFFFFF',
      dark: '#E7DCD3',
      trim: '#F3C6D3',
      accent: '#C98A9B'
    },
    charcoal: {
      name: 'أسود أنيق',
      base: '#3E3A47',
      light: '#5A5566',
      dark: '#242129',
      trim: '#F5DCE4',
      accent: '#FF9EBB'
    },
    sky: {
      name: 'أزرق سماوي',
      base: '#87CEFA',
      light: '#BDE4FF',
      dark: '#57A6DE',
      trim: '#F4FBFF',
      accent: '#3B82B8'
    }
  };

  const DEFAULT_OUTFIT = {
    mode: 'set', // 'set' | 'dress' | 'separates'
    set: 'pink_pajama',
    dress: 'pink_bow_dress',
    top: 'puff_blouse',
    bottom: 'plaid_skirt',
    outerwear: 'none',
    shoes: 'white_sneakers',
    bag: 'none',
    hair: 'double_buns',
    headwear: 'none',
    glasses: 'none',
    jewelry: 'gold_necklace',
    activeColorSlot: 'set',
    colors: {
      set: 'pink',
      dress: 'pink',
      top: 'cream',
      bottom: 'pink',
      outerwear: 'sky',
      shoes: 'cream',
      bag: 'pink'
    }
  };

  const WARDROBE_CATALOG = {
    sleepwear: [
      { id: 'pink_pajama', slot: 'set', name: 'البيجامة الوردية', tag: 'الأصلية', defaultColor: 'pink' },
      { id: 'stitch_pajama', slot: 'set', name: 'بيجامة Stitch', tag: 'زرقاء لطيفة', defaultColor: 'sky' },
      { id: 'star_pajama', slot: 'set', name: 'بيجامة النجوم', tag: 'مريحة', defaultColor: 'cream' }
    ],
    dresses: [
      { id: 'pink_bow_dress', slot: 'dress', name: 'فستان الفيونكة', tag: 'ناعم', defaultColor: 'pink' },
      { id: 'white_occasion_dress', slot: 'dress', name: 'فستان المناسبات', tag: 'أبيض فاخر', defaultColor: 'cream' },
      { id: 'floral_summer_dress', slot: 'dress', name: 'فستان صيفي مزهر', tag: 'ربيعي', defaultColor: 'cream' },
      { id: 'purple_puff_dress', slot: 'dress', name: 'فستان بنفسجي', tag: 'أكمام منفوخة', defaultColor: 'lavender' },
      { id: 'black_chic_dress', slot: 'dress', name: 'فستان أنيق وبسيط', tag: 'كلاسيك', defaultColor: 'charcoal' }
    ],
    everyday: [
      { id: 'white_eyelet_set', slot: 'set', name: 'الطقم الأبيض المخرّم', tag: 'طقم متكامل', defaultColor: 'cream' },
      { id: 'denim_overall_set', slot: 'set', name: 'سالوبيت جينز وزهرة', tag: 'طقم متكامل', defaultColor: 'sky' },
      { id: 'puff_blouse', slot: 'top', name: 'بلوزة ناعمة', tag: 'قطعة علوية', defaultColor: 'cream' },
      { id: 'cute_tee', slot: 'top', name: 'تيشيرت بفيونكة', tag: 'قطعة علوية', defaultColor: 'pink' },
      { id: 'plaid_skirt', slot: 'bottom', name: 'تنورة كاروهات', tag: 'قطعة سفلية', defaultColor: 'pink' },
      { id: 'wide_pants', slot: 'bottom', name: 'بنطال واسع مريح', tag: 'قطعة سفلية', defaultColor: 'cream' },
      { id: 'denim_jeans', slot: 'bottom', name: 'بنطال جينز', tag: 'قطعة سفلية', defaultColor: 'sky' }
    ],
    outerwear: [
      { id: 'none', slot: 'outerwear', name: 'بدون جاكيت', tag: 'إزالة' },
      { id: 'denim_jacket', slot: 'outerwear', name: 'جاكيت جينز', tag: 'كاجوال', defaultColor: 'sky' },
      { id: 'knit_cardigan', slot: 'outerwear', name: 'كارديغان دافئ', tag: 'صوفي', defaultColor: 'cream' },
      { id: 'pink_jacket', slot: 'outerwear', name: 'جاكيت وردي', tag: 'لطيف', defaultColor: 'pink' },
      { id: 'winter_coat', slot: 'outerwear', name: 'معطف شتوي', tag: 'أنيق', defaultColor: 'lavender' }
    ],
    shoes_bags: [
      { id: 'white_sneakers', slot: 'shoes', name: 'حذاء رياضي وجوارب', tag: 'حذاء' },
      { id: 'mary_janes', slot: 'shoes', name: 'حذاء بفيونكة', tag: 'حذاء' },
      { id: 'pink_sandals', slot: 'shoes', name: 'صندل صيفي', tag: 'حذاء' },
      { id: 'none_bag', slot: 'bag', value: 'none', name: 'بدون حقيبة', tag: 'إزالة' },
      { id: 'pink_bow_bag', slot: 'bag', name: 'حقيبة فيونكة وردية', tag: 'حقيبة' },
      { id: 'white_flower_bag', slot: 'bag', name: 'حقيبة بيضاء بزهرة', tag: 'حقيبة' },
      { id: 'bear_bag', slot: 'bag', name: 'حقيبة الدبدوب', tag: 'حقيبة' },
      { id: 'mini_backpack', slot: 'bag', name: 'حقيبة ظهر صغيرة', tag: 'حقيبة' }
    ],
    accessories: [
      { id: 'double_buns', slot: 'hair', name: 'تسريحة الكعكتين', tag: 'الأصلية الدائمة' },
      { id: 'curly_down', slot: 'hair', name: 'شعر كيرلي مفرود', tag: 'تسريحة' },
      { id: 'twin_braids', slot: 'hair', name: 'ضفائر جانبية', tag: 'تسريحة' },
      { id: 'high_ponytail', slot: 'hair', name: 'ذيل حصان بفيونكة', tag: 'تسريحة' },
      { id: 'none_hw', slot: 'headwear', value: 'none', name: 'بدون طوق', tag: 'إزالة' },
      { id: 'princess_crown', slot: 'headwear', name: 'تاج الملكة', tag: 'إكسسوار رأس' },
      { id: 'pink_bow_band', slot: 'headwear', name: 'طوق فيونكة وردي', tag: 'إكسسوار رأس' },
      { id: 'pearl_headband', slot: 'headwear', name: 'طوق لؤلؤ وزهور', tag: 'إكسسوار رأس' },
      { id: 'flower_clips', slot: 'headwear', name: 'مشابك زهور', tag: 'إكسسوار رأس' },
      { id: 'none_gl', slot: 'glasses', value: 'none', name: 'بدون نظارة', tag: 'إزالة' },
      { id: 'heart_glasses', slot: 'glasses', name: 'نظارة قلوب وردية', tag: 'نظارات' },
      { id: 'round_purple_glasses', slot: 'glasses', name: 'نظارة دائرية', tag: 'نظارات' },
      { id: 'classic_black_glasses', slot: 'glasses', name: 'نظارة سوداء', tag: 'نظارات' },
      { id: 'gold_necklace', slot: 'jewelry', name: 'القلادة الذهبية', tag: 'مجوهرات' },
      { id: 'pearl_bracelet', slot: 'jewelry', name: 'قلادة وسوار لؤلؤ', tag: 'مجوهرات' },
      { id: 'none_jw', slot: 'jewelry', value: 'none', name: 'بدون مجوهرات', tag: 'إزالة' }
    ]
  };

  let currentOutfit = loadOutfit();
  let savedLooks = loadSavedLooks();
  let activeCategory = 'sleepwear';
  let onChangeCallbacks = [];

  function cloneObj(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadOutfit() {
    try {
      const raw = localStorage.getItem(STORAGE_OUTFIT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Object.assign(cloneObj(DEFAULT_OUTFIT), parsed, {
          colors: Object.assign({}, DEFAULT_OUTFIT.colors, parsed.colors || {})
        });
      }
    } catch (e) {
      // Fallback to default
    }
    return cloneObj(DEFAULT_OUTFIT);
  }

  function saveOutfitState() {
    try {
      localStorage.setItem(STORAGE_OUTFIT_KEY, JSON.stringify(currentOutfit));
    } catch (e) {
      // Storage full fallback
    }
    onChangeCallbacks.forEach((cb) => {
      try { cb(currentOutfit); } catch (err) {}
    });
  }

  function loadSavedLooks() {
    try {
      const raw = localStorage.getItem(STORAGE_LOOKS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  }

  function persistSavedLooks() {
    try {
      localStorage.setItem(STORAGE_LOOKS_KEY, JSON.stringify(savedLooks));
    } catch (e) {}
  }

  function getPalette(slotName) {
    const key = (currentOutfit.colors && currentOutfit.colors[slotName]) || 'pink';
    return COLOR_PALETTES[key] || COLOR_PALETTES.pink;
  }

  /* ==================== 10-Layer SVG Renderer ==================== */
  function buildCharacterSVG(outfitInput, uidPrefix) {
    const o = outfitInput || currentOutfit;
    const uid = uidPrefix || 'noor';
    const palSet = COLOR_PALETTES[o.colors?.set] || COLOR_PALETTES.pink;
    const palDress = COLOR_PALETTES[o.colors?.dress] || COLOR_PALETTES.pink;
    const palTop = COLOR_PALETTES[o.colors?.top] || COLOR_PALETTES.cream;
    const palBottom = COLOR_PALETTES[o.colors?.bottom] || COLOR_PALETTES.pink;
    const palOuter = COLOR_PALETTES[o.colors?.outerwear] || COLOR_PALETTES.sky;

    return `
    <svg viewBox="0 0 320 455" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="شخصية نور">
      <defs>
        <radialGradient id="${uid}_skin" cx="46%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#FDE7D9"/>
          <stop offset="70%" stop-color="#F5CEB8"/>
          <stop offset="100%" stop-color="#E4B39A"/>
        </radialGradient>
        <linearGradient id="${uid}_limb" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#E6B69E"/>
          <stop offset="50%" stop-color="#F8D5C2"/>
          <stop offset="100%" stop-color="#E6B69E"/>
        </linearGradient>
        <radialGradient id="${uid}_cheek" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FF8FAB" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#FF8FAB" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${uid}_hair" cx="40%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#4B2E20"/>
          <stop offset="65%" stop-color="#2E1A11"/>
          <stop offset="100%" stop-color="#1E100A"/>
        </radialGradient>
        <linearGradient id="${uid}_gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFE680"/>
          <stop offset="50%" stop-color="#F5BD41"/>
          <stop offset="100%" stop-color="#C98A18"/>
        </linearGradient>
        <filter id="${uid}_clothShadow" x="-12%" y="-10%" width="124%" height="124%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#5E3A4A" flood-opacity="0.16"/>
        </filter>
      </defs>

      <!-- Soft Pink Floral Rug Shadow under Feet -->
      <ellipse cx="160" cy="430" rx="92" ry="16" fill="#FFD1E0" opacity="0.72"/>
      <ellipse cx="160" cy="430" rx="68" ry="10" fill="#FFB3C8" opacity="0.45"/>

      <!-- LAYER 1: Back Hair -->
      <g class="layer-hair-back">
        ${renderHairBack(o.hair, uid)}
      </g>

      <!-- LAYER 2: Base Body (Neck, Torso, Cute Pose Arms & Legs) -->
      <g class="layer-body">
        <!-- Neck -->
        <rect x="148" y="182" width="24" height="28" rx="10" fill="url(#${uid}_limb)"/>
        <path d="M148 192 Q160 201 172 192" fill="none" stroke="#D9A389" stroke-width="2.5"/>

        <!-- Left Arm (hand resting near hip like reference image) -->
        <path d="M124 214 C104 228, 96 256, 108 278 C113 286, 122 287, 127 281 C132 275, 126 266, 121 266 C115 253, 120 236, 130 226 Z" fill="url(#${uid}_limb)" stroke="#DFA98F" stroke-width="1.2"/>
        <!-- Right Arm (relaxed cute pose) -->
        <path d="M196 214 C216 232, 224 265, 217 294 C215 302, 207 303, 204 295 C201 286, 206 262, 190 228 Z" fill="url(#${uid}_limb)" stroke="#DFA98F" stroke-width="1.2"/>

        <!-- Torso Base -->
        <path d="M127 206 Q160 200 193 206 L198 286 Q160 294 122 286 Z" fill="url(#${uid}_skin)"/>

        <!-- Legs (Cute slight inward knee stance matching reference) -->
        <path d="M130 282 L134 348 L131 404 L152 404 L154 348 L156 286 Z" fill="url(#${uid}_limb)"/>
        <path d="M164 286 L166 348 L168 404 L189 404 L186 348 L190 282 Z" fill="url(#${uid}_limb)"/>
        <!-- Subtle Kneecap Highlights -->
        <ellipse cx="143" cy="346" rx="6" ry="4" fill="#FDE8DC" opacity="0.7"/>
        <ellipse cx="177" cy="346" rx="6" ry="4" fill="#FDE8DC" opacity="0.7"/>
      </g>

      <!-- LAYER 3: Socks & Shoes -->
      <g class="layer-shoes" filter="url(#${uid}_clothShadow)">
        ${renderShoes(o.shoes)}
      </g>

      <!-- LAYER 4: Bottoms (Only in 'separates' mode) -->
      <g class="layer-bottoms" filter="url(#${uid}_clothShadow)">
        ${o.mode === 'separates' ? renderBottom(o.bottom, palBottom) : ''}
      </g>

      <!-- LAYER 5: Tops, Dresses, or Full Sets -->
      <g class="layer-tops-dresses" filter="url(#${uid}_clothShadow)">
        ${o.mode === 'dress' ? renderDress(o.dress, palDress, uid) : ''}
        ${o.mode === 'set' ? renderFullSet(o.set, palSet, uid) : ''}
        ${o.mode === 'separates' ? renderTop(o.top, palTop) : ''}
      </g>

      <!-- LAYER 6: Outerwear -->
      <g class="layer-outerwear" filter="url(#${uid}_clothShadow)">
        ${renderOuterwear(o.outerwear, palOuter)}
      </g>

      <!-- LAYER 7: Head & Face (Faithful to Reference Image 1000368947.png) -->
      <g class="layer-head-face">
        <!-- Ears -->
        <ellipse cx="97" cy="136" rx="9" ry="13" fill="#F2C4AE" stroke="#DFA88E" stroke-width="1.2"/>
        <ellipse cx="223" cy="136" rx="9" ry="13" fill="#F2C4AE" stroke="#DFA88E" stroke-width="1.2"/>

        <!-- Base Hair Cap -->
        <ellipse cx="160" cy="116" rx="67" ry="64" fill="url(#${uid}_hair)"/>

        <!-- Face Contour -->
        <path d="M101 118 C101 76, 219 76, 219 118 C219 164, 192 188, 160 188 C128 188, 101 164, 101 118 Z" fill="url(#${uid}_skin)"/>

        <!-- Soft Eyebrows -->
        <path d="M120 112 Q134 106 146 111" fill="none" stroke="#4A2E20" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M174 111 Q186 106 200 112" fill="none" stroke="#4A2E20" stroke-width="3.2" stroke-linecap="round"/>

        <!-- Expressive Large Dark Brown Eyes -->
        <g>
          <!-- Left Eye -->
          <ellipse cx="134" cy="130" rx="13" ry="14.5" fill="#FFFFFF"/>
          <ellipse cx="134.5" cy="130.5" rx="10.2" ry="11.8" fill="#3B2114"/>
          <circle cx="134.5" cy="131" r="6" fill="#1C0E08"/>
          <circle cx="130.5" cy="125.5" r="3.8" fill="#FFFFFF"/>
          <circle cx="138.5" cy="134" r="1.7" fill="#FFFFFF"/>
          <path d="M120 126 Q134 113 148 125" fill="none" stroke="#24130B" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M120 125 L116 121 M124 121 L121 117" stroke="#24130B" stroke-width="2" stroke-linecap="round"/>

          <!-- Right Eye -->
          <ellipse cx="186" cy="130" rx="13" ry="14.5" fill="#FFFFFF"/>
          <ellipse cx="185.5" cy="130.5" rx="10.2" ry="11.8" fill="#3B2114"/>
          <circle cx="185.5" cy="131" r="6" fill="#1C0E08"/>
          <circle cx="181.5" cy="125.5" r="3.8" fill="#FFFFFF"/>
          <circle cx="189.5" cy="134" r="1.7" fill="#FFFFFF"/>
          <path d="M172 125 Q186 113 200 126" fill="none" stroke="#24130B" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M200 125 L204 121 M196 121 L199 117" stroke="#24130B" stroke-width="2" stroke-linecap="round"/>
        </g>

        <!-- Cute Button Nose -->
        <path d="M157 144 Q160 147 163 144" fill="none" stroke="#D59A82" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="160" cy="141" rx="2.5" ry="1.5" fill="#FFF3EB" opacity="0.75"/>

        <!-- Rosy Cheeks -->
        <ellipse cx="118" cy="147" rx="12" ry="7" fill="url(#${uid}_cheek)"/>
        <ellipse cx="202" cy="147" rx="12" ry="7" fill="url(#${uid}_cheek)"/>

        <!-- Sweet Warm Smile -->
        <path d="M148 161 Q160 170 172 161" fill="none" stroke="#C96B7C" stroke-width="3" stroke-linecap="round"/>
        <path d="M155 167 Q160 169 165 167" fill="none" stroke="#E598A6" stroke-width="1.6" stroke-linecap="round"/>
      </g>

      <!-- LAYER 8: Front Hairstyle & Signature Double Buns -->
      <g class="layer-hair-front">
        ${renderHairFront(o.hair, uid)}
      </g>

      <!-- LAYER 9: Headwear & Glasses -->
      <g class="layer-headwear-glasses" filter="url(#${uid}_clothShadow)">
        ${renderHeadwear(o.headwear, uid)}
        ${renderGlasses(o.glasses)}
      </g>

      <!-- LAYER 10: Jewelry & Bags -->
      <g class="layer-jewelry-bags" filter="url(#${uid}_clothShadow)">
        ${renderJewelry(o.jewelry, uid)}
        ${renderBag(o.bag)}
      </g>
    </svg>`;
  }

  /* ==================== Layer Sub-Renderers ==================== */

  function renderHairBack(hairId, uid) {
    if (hairId === 'curly_down') {
      return `
        <path d="M92 125 C76 175, 82 238, 106 262 C122 276, 198 276, 214 262 C238 238, 244 175, 228 125 Z" fill="url(#${uid}_hair)"/>
        <circle cx="94" cy="220" r="18" fill="#2E1A11"/>
        <circle cx="226" cy="220" r="18" fill="#2E1A11"/>
        <circle cx="105" cy="248" r="16" fill="#25140D"/>
        <circle cx="215" cy="248" r="16" fill="#25140D"/>
      `;
    }
    if (hairId === 'twin_braids') {
      return `
        <g fill="url(#${uid}_hair)">
          <circle cx="102" cy="175" r="12"/><circle cx="99" cy="195" r="11"/><circle cx="97" cy="215" r="10"/><circle cx="96" cy="233" r="8"/>
          <circle cx="218" cy="175" r="12"/><circle cx="221" cy="195" r="11"/><circle cx="223" cy="215" r="10"/><circle cx="224" cy="233" r="8"/>
        </g>
        <path d="M88 238 L96 246 L104 238 L96 254 Z" fill="#FF8FAB"/>
        <path d="M216 238 L224 246 L232 238 L224 254 Z" fill="#B892FF"/>
      `;
    }
    if (hairId === 'high_ponytail') {
      return `
        <path d="M160 46 C205 42, 232 95, 218 158 C210 182, 192 178, 192 152 C194 114, 178 82, 160 72 Z" fill="url(#${uid}_hair)"/>
      `;
    }
    return '';
  }

  function renderHairFront(hairId, uid) {
    // Curly forehead bangs & side baby curls shared across styles (faithful to reference)
    const curlyBangs = `
      <path d="M101 118 C102 74, 144 64, 160 76 C176 64, 218 74, 219 118 C212 96, 192 88, 178 96 C171 86, 163 86, 160 94 C157 86, 149 86, 142 96 C128 88, 108 96, 101 118 Z" fill="url(#${uid}_hair)"/>
      <!-- Center Part Line -->
      <path d="M160 68 L160 92" stroke="#5C3B2A" stroke-width="2" stroke-linecap="round"/>
      <!-- Cute Curly Wisps on Forehead -->
      <path d="M126 92 Q122 103 130 105" fill="none" stroke="#2B1810" stroke-width="3" stroke-linecap="round"/>
      <path d="M145 90 Q143 101 150 103" fill="none" stroke="#2B1810" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M175 90 Q177 101 170 103" fill="none" stroke="#2B1810" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M194 92 Q198 103 190 105" fill="none" stroke="#2B1810" stroke-width="3" stroke-linecap="round"/>
    `;

    if (hairId === 'double_buns') {
      return `
        <!-- Left & Right Curly Buns -->
        <circle cx="110" cy="64" r="27" fill="url(#${uid}_hair)"/>
        <circle cx="102" cy="56" r="11" fill="#4B2E20" opacity="0.6"/>
        <circle cx="210" cy="64" r="27" fill="url(#${uid}_hair)"/>
        <circle cx="218" cy="56" r="11" fill="#4B2E20" opacity="0.6"/>

        <!-- Pink Hair Tie on Left Bun & Lavender Hair Tie on Right Bun (exact reference detail!) -->
        <circle cx="124" cy="83" r="8.5" fill="#FF8FAB" stroke="#FFFFFF" stroke-width="1.5"/>
        <circle cx="196" cy="83" r="8.5" fill="#B892FF" stroke="#FFFFFF" stroke-width="1.5"/>

        ${curlyBangs}
      `;
    }

    if (hairId === 'high_ponytail') {
      return `
        <path d="M144 64 L160 74 L176 64 L172 78 L160 74 L148 78 Z" fill="#FF8FAB"/>
        ${curlyBangs}
      `;
    }

    return curlyBangs;
  }

  function renderShoes(shoesId) {
    if (shoesId === 'mary_janes') {
      return `
        <!-- White Socks -->
        <rect x="131" y="382" width="21" height="24" rx="4" fill="#FFFFFF"/>
        <rect x="168" y="382" width="21" height="24" rx="4" fill="#FFFFFF"/>
        <!-- Glossy Pink Mary Janes -->
        <path d="M126 404 Q141 398 155 404 L156 422 Q140 427 124 422 Z" fill="#FF8FAB" stroke="#D95D82" stroke-width="1.5"/>
        <path d="M165 404 Q179 398 194 404 L196 422 Q180 427 164 422 Z" fill="#FF8FAB" stroke="#D95D82" stroke-width="1.5"/>
        <circle cx="140" cy="409" r="3.5" fill="#FFFFFF"/>
        <circle cx="180" cy="409" r="3.5" fill="#FFFFFF"/>
      `;
    }
    if (shoesId === 'pink_sandals') {
      return `
        <path d="M126 412 L155 412 L156 423 L124 423 Z" fill="#F5C6A5"/>
        <path d="M165 412 L194 412 L196 423 L164 423 Z" fill="#F5C6A5"/>
        <path d="M128 407 Q141 402 153 407" fill="none" stroke="#FF8FAB" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M167 407 Q179 402 192 407" fill="none" stroke="#FF8FAB" stroke-width="4.5" stroke-linecap="round"/>
      `;
    }
    // Default: Chunky White Sneakers with Ruffled Socks (matching reference image!)
    return `
      <!-- Ruffled Socks -->
      <rect x="130" y="376" width="23" height="28" rx="4" fill="#FFFFFF" stroke="#E8DCE2" stroke-width="1"/>
      <path d="M129 377 Q135 372 141 377 Q147 372 154 377" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="167" y="376" width="23" height="28" rx="4" fill="#FFFFFF" stroke="#E8DCE2" stroke-width="1"/>
      <path d="M166 377 Q172 372 178 377 Q184 372 191 377" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>

      <!-- Chunky White Sneakers -->
      <path d="M123 403 Q141 395 156 403 L158 424 Q140 429 121 424 Z" fill="#FFFFFF" stroke="#DDD2D8" stroke-width="1.5"/>
      <path d="M121 417 L158 417 L158 424 Q140 429 121 424 Z" fill="#F5EFF2"/>
      <path d="M134 405 L146 405 M134 410 L146 410" stroke="#D5C8CF" stroke-width="2" stroke-linecap="round"/>

      <path d="M164 403 Q179 395 197 403 L199 424 Q180 429 162 424 Z" fill="#FFFFFF" stroke="#DDD2D8" stroke-width="1.5"/>
      <path d="M162 417 L199 417 L199 424 Q180 429 162 424 Z" fill="#F5EFF2"/>
      <path d="M174 405 L186 405 M174 410 L186 410" stroke="#D5C8CF" stroke-width="2" stroke-linecap="round"/>
    `;
  }

  function renderFullSet(setId, pal, uid) {
    if (setId === 'white_eyelet_set') {
      // Directly inspired by the white floral eyelet top + wide scalloped shorts in 1000368947.png!
      const mainC = pal.base === '#FF9EBB' ? '#FFFDFB' : pal.base;
      const borderC = pal.dark === '#E26A8E' ? '#E4D8DF' : pal.dark;
      return `
        <!-- Wide Culotte Shorts with Scalloped Eyelet Hem -->
        <path d="M124 274 L196 274 L204 348 Q182 354 162 346 L160 315 L158 346 Q138 354 116 348 Z" fill="${mainC}" stroke="${borderC}" stroke-width="1.5"/>
        <!-- Eyelet Cutout Dots on Shorts Hem -->
        <g fill="#EBC5B0">
          <circle cx="126" cy="340" r="2.6"/><circle cx="138" cy="342" r="2.6"/><circle cx="150" cy="340" r="2.6"/>
          <circle cx="170" cy="340" r="2.6"/><circle cx="182" cy="342" r="2.6"/><circle cx="194" cy="340" r="2.6"/>
        </g>
        <!-- Sleeveless Floral Eyelet Top with Peplum Waist -->
        <path d="M128 205 L143 205 Q160 216 177 205 L192 205 L197 264 L203 282 Q180 290 160 284 Q140 290 117 282 L123 264 Z" fill="${mainC}" stroke="${borderC}" stroke-width="1.5"/>
        <!-- Central Floral Eyelet Embroidery -->
        <g fill="#EBC5B0" opacity="0.85">
          <circle cx="160" cy="238" r="4"/>
          <circle cx="151" cy="233" r="2.5"/><circle cx="169" cy="233" r="2.5"/>
          <circle cx="151" cy="244" r="2.5"/><circle cx="169" cy="244" r="2.5"/>
          <circle cx="160" cy="227" r="2.5"/><circle cx="160" cy="249" r="2.5"/>
        </g>
      `;
    }

    if (setId === 'stitch_pajama') {
      // Cute Sky-Blue Stitch-inspired Cozy Pajamas
      return `
        <!-- Cozy Blue Pajama Pants -->
        <path d="M123 276 L197 276 L200 374 L165 374 L160 316 L155 374 L120 374 Z" fill="#7CC6FE" stroke="#539EDB" stroke-width="1.5"/>
        <!-- Cozy Blue Top with Light-Blue Tummy Patch -->
        <path d="M124 205 Q160 212 196 205 L206 236 L192 242 L195 284 Q160 290 125 284 L128 242 L114 236 Z" fill="#7CC6FE" stroke="#539EDB" stroke-width="1.5"/>
        <ellipse cx="160" cy="252" rx="22" ry="26" fill="#CBEAFF"/>
        <!-- Cute Stitch-inspired Ears Collar Accent -->
        <path d="M132 206 C116 196, 114 214, 130 216 Z" fill="#539EDB"/>
        <path d="M188 206 C204 196, 206 214, 190 216 Z" fill="#539EDB"/>
      `;
    }

    if (setId === 'star_pajama') {
      return `
        <path d="M123 276 L197 276 L199 374 L164 374 L160 316 L156 374 L121 374 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
        <path d="M124 205 Q160 214 196 205 L206 236 L192 242 L195 284 Q160 290 125 284 L128 242 L114 236 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
        <g fill="#FFD166">
          <circle cx="142" cy="235" r="3.5"/><circle cx="176" cy="244" r="3.5"/><circle cx="152" cy="264" r="3.5"/>
          <circle cx="140" cy="318" r="3.5"/><circle cx="180" cy="336" r="3.5"/>
        </g>
      `;
    }

    if (setId === 'denim_overall_set') {
      return `
        <!-- Inner Soft Tee -->
        <path d="M124 205 Q160 213 196 205 L205 234 L191 240 L191 278 L129 278 L129 240 L115 234 Z" fill="#FFFDFB" stroke="#E2D5DC" stroke-width="1.4"/>
        <!-- Blue Denim Overalls with Daisy -->
        <path d="M134 226 L186 226 L196 280 L201 334 L164 334 L160 304 L156 334 L119 334 L124 280 Z" fill="#6898D6" stroke="#4873AD" stroke-width="1.6"/>
        <rect x="136" y="205" width="8" height="24" rx="3" fill="#6898D6" stroke="#4873AD" stroke-width="1.2"/>
        <rect x="176" y="205" width="8" height="24" rx="3" fill="#6898D6" stroke="#4873AD" stroke-width="1.2"/>
        <!-- Daisy Flower on Bib -->
        <circle cx="160" cy="252" r="9" fill="#FFFFFF"/>
        <circle cx="160" cy="252" r="4" fill="#FFD166"/>
      `;
    }

    // Default: Original Childhood Pink Pajama (البيجامة الوردية الأصلية)
    return `
      <!-- Comfy Pajama Pants -->
      <path d="M123 276 L197 276 L200 374 L165 374 L160 318 L155 374 L120 374 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
      <path d="M120 366 L155 366 M165 366 L200 366" stroke="${pal.trim}" stroke-width="3"/>

      <!-- Button-up Pajama Top -->
      <path d="M124 205 Q160 214 196 205 L207 236 L192 242 L195 284 Q160 291 125 284 L128 242 L113 236 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
      <!-- Rounded Peter Pan Collar -->
      <path d="M138 206 Q149 221 160 214 Q171 221 182 206" fill="${pal.trim}" stroke="${pal.dark}" stroke-width="1.2"/>
      <!-- Center Placket & Buttons -->
      <line x1="160" y1="214" x2="160" y2="285" stroke="${pal.trim}" stroke-width="2"/>
      <circle cx="160" cy="230" r="2.6" fill="#FFFFFF"/>
      <circle cx="160" cy="248" r="2.6" fill="#FFFFFF"/>
      <circle cx="160" cy="266" r="2.6" fill="#FFFFFF"/>
      <!-- Cute Chest Pocket -->
      <path d="M170 236 L184 236 L184 249 Q177 254 170 249 Z" fill="${pal.light}" stroke="${pal.trim}" stroke-width="1.2"/>
    `;
  }

  function renderDress(dressId, pal, uid) {
    if (dressId === 'white_occasion_dress') {
      return `
        <path d="M126 205 Q160 215 194 205 L206 234 L190 239 L214 346 Q160 360 106 346 L130 239 L114 234 Z" fill="#FFFDFB" stroke="#E2D4DC" stroke-width="1.6"/>
        <path d="M108 336 Q134 345 160 338 Q186 345 212 336" fill="none" stroke="#F3C6D3" stroke-width="3"/>
        <rect x="131" y="254" width="58" height="9" rx="4" fill="#FFD6E2"/>
      `;
    }
    if (dressId === 'floral_summer_dress') {
      return `
        <path d="M126 205 Q160 215 194 205 L206 234 L190 239 L212 342 Q160 355 108 342 L130 239 L114 234 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
        <rect x="131" y="254" width="58" height="8" rx="4" fill="#FF9EBB"/>
        <g>
          <circle cx="136" cy="290" r="4" fill="#FF8FAB"/><circle cx="162" cy="282" r="4" fill="#B892FF"/>
          <circle cx="184" cy="296" r="4" fill="#FFD166"/><circle cx="144" cy="322" r="4" fill="#7CC6FE"/>
          <circle cx="174" cy="324" r="4" fill="#FF8FAB"/>
        </g>
      `;
    }
    if (dressId === 'black_chic_dress') {
      return `
        <path d="M126 205 Q160 215 194 205 L206 234 L190 239 L212 344 Q160 356 108 344 L130 239 L114 234 Z" fill="#3B3744" stroke="#232029" stroke-width="1.6"/>
        <path d="M140 206 Q160 220 180 206" fill="none" stroke="#FFFFFF" stroke-width="3"/>
        <path d="M149 258 L160 264 L171 258 L169 269 L160 264 L151 269 Z" fill="#FF9EBB"/>
      `;
    }
    // Pink Bow Dress or Purple Puff Dress
    return `
      <!-- Puff Sleeves & Flared Skirt -->
      <path d="M126 205 Q160 215 194 205 L208 234 L190 240 L214 344 Q160 357 106 344 L130 240 L112 234 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.6"/>
      <!-- Waist Ribbon & Center Bow -->
      <rect x="130" y="254" width="60" height="9" rx="4" fill="${pal.dark}"/>
      <path d="M147 253 L160 260 L173 253 L171 267 L160 260 L149 267 Z" fill="${pal.trim}"/>
      <circle cx="160" cy="260" r="3.5" fill="${pal.accent}"/>
      <!-- Pleat Lines -->
      <path d="M144 268 L134 346 M160 268 L160 349 M176 268 L186 346" stroke="${pal.dark}" stroke-width="1.2" opacity="0.45"/>
    `;
  }

  function renderTop(topId, pal) {
    if (topId === 'cute_tee') {
      return `
        <path d="M124 205 Q160 214 196 205 L206 234 L191 240 L193 276 L127 276 L129 240 L114 234 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
        <path d="M150 236 L160 242 L170 236 L168 247 L160 242 L152 247 Z" fill="${pal.accent}"/>
      `;
    }
    return `
      <path d="M124 205 Q160 214 196 205 L208 236 L191 241 L194 277 L126 277 L129 241 L112 236 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
      <path d="M140 206 Q160 220 180 206" fill="none" stroke="${pal.dark}" stroke-width="2"/>
    `;
  }

  function renderBottom(bottomId, pal) {
    if (bottomId === 'wide_pants') {
      return `
        <path d="M125 272 L195 272 L202 372 L164 372 L160 314 L156 372 L118 372 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
      `;
    }
    if (bottomId === 'denim_jeans') {
      return `
        <path d="M126 272 L194 272 L196 374 L165 374 L160 314 L155 374 L124 374 Z" fill="#6D9AD4" stroke="#4A73A8" stroke-width="1.5"/>
      `;
    }
    // Plaid Skirt (تنورة كاروهات)
    return `
      <path d="M126 272 L194 272 L206 334 Q160 342 114 334 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
      <g stroke="${pal.trim}" stroke-width="1.6" opacity="0.7">
        <line x1="122" y1="294" x2="198" y2="294"/>
        <line x1="118" y1="314" x2="202" y2="314"/>
        <line x1="142" y1="272" x2="136" y2="336"/>
        <line x1="160" y1="272" x2="160" y2="338"/>
        <line x1="178" y1="272" x2="184" y2="336"/>
      </g>
    `;
  }

  function renderOuterwear(outerId, pal) {
    if (!outerId || outerId === 'none') return '';
    if (outerId === 'denim_jacket') {
      return `
        <path d="M122 204 L144 205 L144 282 L120 282 L124 242 L110 236 Z" fill="#6D9AD4" stroke="#476FA3" stroke-width="1.5"/>
        <path d="M198 204 L176 205 L176 282 L200 282 L196 242 L210 236 Z" fill="#6D9AD4" stroke="#476FA3" stroke-width="1.5"/>
      `;
    }
    if (outerId === 'winter_coat') {
      return `
        <path d="M120 204 L145 205 L145 338 L112 338 L122 242 L108 236 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
        <path d="M200 204 L175 205 L175 338 L208 338 L198 242 L212 236 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
      `;
    }
    // Knit Cardigan or Pink Jacket
    return `
      <path d="M122 204 L145 205 L145 294 L118 294 L123 242 L110 236 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
      <path d="M198 204 L175 205 L175 294 L202 294 L197 242 L210 236 Z" fill="${pal.base}" stroke="${pal.dark}" stroke-width="1.5"/>
    `;
  }

  function renderHeadwear(hwId, uid) {
    if (!hwId || hwId === 'none') return '';
    if (hwId === 'princess_crown') {
      return `
        <path d="M138 74 L146 52 L160 66 L174 52 L182 74 Z" fill="url(#${uid}_gold)" stroke="#C68818" stroke-width="1.6" stroke-linejoin="round"/>
        <circle cx="146" cy="50" r="3" fill="#FF8FAB"/>
        <circle cx="160" cy="62" r="3.5" fill="#B892FF"/>
        <circle cx="174" cy="50" r="3" fill="#FF8FAB"/>
      `;
    }
    if (hwId === 'pink_bow_band') {
      return `
        <path d="M108 104 Q160 60 212 104" fill="none" stroke="#FF8FAB" stroke-width="5" stroke-linecap="round"/>
        <path d="M144 68 L160 77 L176 68 L173 85 L160 77 L147 85 Z" fill="#FF8FAB" stroke="#D95D82" stroke-width="1.3"/>
      `;
    }
    if (hwId === 'pearl_headband') {
      return `
        <g fill="#FFFDF9" stroke="#E0C8D2" stroke-width="1">
          <circle cx="116" cy="96" r="4"/><circle cx="128" cy="84" r="4.5"/><circle cx="143" cy="76" r="5"/>
          <circle cx="160" cy="73" r="5.5"/><circle cx="177" cy="76" r="5"/><circle cx="192" cy="84" r="4.5"/><circle cx="204" cy="96" r="4"/>
        </g>
      `;
    }
    if (hwId === 'flower_clips') {
      return `
        <g transform="translate(115, 96)">
          <circle cx="0" cy="0" r="7" fill="#FF9EBB"/><circle cx="0" cy="0" r="3" fill="#FFD166"/>
        </g>
        <g transform="translate(205, 96)">
          <circle cx="0" cy="0" r="7" fill="#FF9EBB"/><circle cx="0" cy="0" r="3" fill="#FFD166"/>
        </g>
      `;
    }
    return '';
  }

  function renderGlasses(glId) {
    if (!glId || glId === 'none') return '';
    if (glId === 'heart_glasses') {
      return `
        <g stroke="#E05A80" stroke-width="2.5" fill="#FF9EBB" fill-opacity="0.32">
          <path d="M134 123 C128 116, 117 121, 120 131 C122 138, 134 144, 134 144 C134 144, 146 138, 148 131 C151 121, 140 116, 134 123 Z"/>
          <path d="M186 123 C180 116, 169 121, 172 131 C174 138, 186 144, 186 144 C186 144, 198 138, 200 131 C203 121, 192 116, 186 123 Z"/>
          <line x1="149" y1="128" x2="171" y2="128"/>
        </g>
      `;
    }
    if (glId === 'round_purple_glasses') {
      return `
        <g stroke="#7B52C7" stroke-width="2.6" fill="#B892FF" fill-opacity="0.25">
          <circle cx="134" cy="130" r="16"/>
          <circle cx="186" cy="130" r="16"/>
          <line x1="150" y1="130" x2="170" y2="130"/>
        </g>
      `;
    }
    if (glId === 'classic_black_glasses') {
      return `
        <g stroke="#26232E" stroke-width="2.8" fill="#26232E" fill-opacity="0.38">
          <rect x="117" y="118" width="34" height="22" rx="7"/>
          <rect x="169" y="118" width="34" height="22" rx="7"/>
          <line x1="151" y1="127" x2="169" y2="127"/>
        </g>
      `;
    }
    return '';
  }

  function renderJewelry(jwId, uid) {
    if (!jwId || jwId === 'none') return '';
    const necklace = `
      <path d="M144 196 Q160 218 176 196" fill="none" stroke="url(#${uid}_gold)" stroke-width="2.2"/>
      <circle cx="160" cy="212" r="4.5" fill="url(#${uid}_gold)"/>
    `;
    if (jwId === 'pearl_bracelet') {
      return necklace + `
        <circle cx="212" cy="285" r="2.5" fill="#FFFFFF" stroke="#D9C2CC" stroke-width="0.8"/>
        <circle cx="216" cy="287" r="2.5" fill="#FFFFFF" stroke="#D9C2CC" stroke-width="0.8"/>
      `;
    }
    return necklace;
  }

  function renderBag(bagId) {
    if (!bagId || bagId === 'none') return '';
    if (bagId === 'bear_bag') {
      return `
        <g transform="translate(216, 294)">
          <circle cx="-9" cy="-10" r="6" fill="#B57B52"/>
          <circle cx="9" cy="-10" r="6" fill="#B57B52"/>
          <circle cx="0" cy="0" r="15" fill="#C98E63" stroke="#99623B" stroke-width="1.5"/>
          <ellipse cx="0" cy="3" rx="6" ry="4.5" fill="#F5DEC9"/>
          <circle cx="-5" cy="-3" r="1.8" fill="#2E1A11"/>
          <circle cx="5" cy="-3" r="1.8" fill="#2E1A11"/>
        </g>
      `;
    }
    if (bagId === 'white_flower_bag') {
      return `
        <g transform="translate(216, 296)">
          <path d="M-8 -10 Q0 -22 8 -10" fill="none" stroke="#D4B8C4" stroke-width="2.5"/>
          <rect x="-14" y="-10" width="28" height="22" rx="6" fill="#FFFDFB" stroke="#DECBD3" stroke-width="1.5"/>
          <circle cx="0" cy="2" r="4.5" fill="#FF9EBB"/>
        </g>
      `;
    }
    if (bagId === 'mini_backpack') {
      return `
        <g transform="translate(214, 296)">
          <rect x="-12" y="-12" width="24" height="26" rx="8" fill="#B892FF" stroke="#8C64D9" stroke-width="1.5"/>
          <rect x="-8" y="0" width="16" height="10" rx="4" fill="#DFD0FF"/>
        </g>
      `;
    }
    // Pink Bow Bag
    return `
      <g transform="translate(216, 296)">
        <path d="M-8 -10 Q0 -22 8 -10" fill="none" stroke="#E05A80" stroke-width="2.5"/>
        <rect x="-14" y="-10" width="28" height="22" rx="6" fill="#FF9EBB" stroke="#E05A80" stroke-width="1.5"/>
        <path d="M-6 0 L0 4 L6 0 L5 7 L0 4 L-5 7 Z" fill="#FFFFFF"/>
      </g>
    `;
  }

  /* ==================== Item Thumbnail SVG Generator ==================== */
  function renderItemThumbSVG(item) {
    const val = item.value || item.id;
    if (val === 'none') {
      return `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="18" fill="#F8EEF2" stroke="#D9B8C4" stroke-width="2"/><line x1="20" y1="20" x2="40" y2="40" stroke="#D95D82" stroke-width="3" stroke-linecap="round"/></svg>`;
    }
    if (item.slot === 'set') {
      if (val === 'white_eyelet_set') {
        return `<svg viewBox="0 0 60 60"><path d="M18 10 L42 10 L45 30 L15 30 Z" fill="#FFFDFB" stroke="#D5C6CE" stroke-width="2"/><path d="M16 32 L44 32 L47 50 L31 50 L30 40 L29 50 L13 50 Z" fill="#FFFDFB" stroke="#D5C6CE" stroke-width="2"/></svg>`;
      }
      if (val === 'stitch_pajama') {
        return `<svg viewBox="0 0 60 60"><rect x="15" y="12" width="30" height="36" rx="8" fill="#7CC6FE" stroke="#4B92CC" stroke-width="2"/><ellipse cx="30" cy="32" rx="9" ry="11" fill="#CBEAFF"/></svg>`;
      }
      if (val === 'denim_overall_set') {
        return `<svg viewBox="0 0 60 60"><path d="M18 14 L42 14 L45 48 L31 48 L30 36 L29 48 L15 48 Z" fill="#6898D6" stroke="#456EA3" stroke-width="2"/><circle cx="30" cy="26" r="4" fill="#FFF"/></svg>`;
      }
      return `<svg viewBox="0 0 60 60"><rect x="15" y="10" width="30" height="22" rx="5" fill="#FF9EBB" stroke="#D95D82" stroke-width="1.8"/><path d="M16 33 L44 33 L45 50 L31 50 L30 40 L29 50 L15 50 Z" fill="#FF9EBB" stroke="#D95D82" stroke-width="1.8"/></svg>`;
    }
    if (item.slot === 'dress') {
      const fillMap = {
        pink_bow_dress: '#FF9EBB',
        white_occasion_dress: '#FFFDFB',
        floral_summer_dress: '#FFEAF1',
        purple_puff_dress: '#BFA2FF',
        black_chic_dress: '#3E3A47'
      };
      const c = fillMap[val] || '#FF9EBB';
      return `<svg viewBox="0 0 60 60"><path d="M20 10 L40 10 L48 48 Q30 53 12 48 Z" fill="${c}" stroke="#C9A8B6" stroke-width="1.8"/></svg>`;
    }
    if (item.slot === 'top') {
      return `<svg viewBox="0 0 60 60"><path d="M14 14 L46 14 L43 44 L17 44 Z" rx="6" fill="#FFE5EC" stroke="#E05A80" stroke-width="1.8"/></svg>`;
    }
    if (item.slot === 'bottom') {
      return `<svg viewBox="0 0 60 60"><path d="M16 14 L44 14 L48 46 L12 46 Z" fill="#FFC2D4" stroke="#E05A80" stroke-width="1.8"/></svg>`;
    }
    if (item.slot === 'outerwear') {
      return `<svg viewBox="0 0 60 60"><path d="M14 12 L27 12 L27 48 L12 48 Z M33 12 L46 12 L48 48 L33 48 Z" fill="#BDE4FF" stroke="#57A6DE" stroke-width="1.8"/></svg>`;
    }
    if (item.slot === 'shoes') {
      return `<svg viewBox="0 0 60 60"><path d="M12 34 Q30 24 48 34 L50 46 L10 46 Z" fill="#FFFFFF" stroke="#D5C6CE" stroke-width="2"/></svg>`;
    }
    if (item.slot === 'bag') {
      return `<svg viewBox="0 0 60 60"><path d="M22 20 Q30 10 38 20" fill="none" stroke="#E05A80" stroke-width="2.5"/><rect x="16" y="20" width="28" height="24" rx="6" fill="#FF9EBB" stroke="#E05A80" stroke-width="1.8"/></svg>`;
    }
    if (item.slot === 'hair') {
      return `<svg viewBox="0 0 60 60"><circle cx="17" cy="18" r="9" fill="#362016"/><circle cx="43" cy="18" r="9" fill="#362016"/><circle cx="30" cy="34" r="15" fill="#362016"/></svg>`;
    }
    if (item.slot === 'headwear') {
      return `<svg viewBox="0 0 60 60"><path d="M14 38 L20 20 L30 30 L40 20 L46 38 Z" fill="#FFD166" stroke="#C98A18" stroke-width="2"/></svg>`;
    }
    if (item.slot === 'glasses') {
      return `<svg viewBox="0 0 60 60"><circle cx="20" cy="30" r="10" fill="#FF9EBB" fill-opacity="0.4" stroke="#E05A80" stroke-width="2.5"/><circle cx="40" cy="30" r="10" fill="#FF9EBB" fill-opacity="0.4" stroke="#E05A80" stroke-width="2.5"/><line x1="30" y1="30" x2="30" y2="30" stroke="#E05A80" stroke-width="2.5"/></svg>`;
    }
    return `<svg viewBox="0 0 60 60"><path d="M18 18 Q30 42 42 18" fill="none" stroke="#F5BD41" stroke-width="3"/><circle cx="30" cy="34" r="5" fill="#F5BD41"/></svg>`;
  }

  /* ==================== Outfit Equip & Conflict Logic ==================== */
  function equipItem(item) {
    const val = item.value !== undefined ? item.value : item.id;
    const slot = item.slot;

    if (slot === 'dress') {
      currentOutfit.mode = 'dress';
      currentOutfit.dress = val;
      currentOutfit.activeColorSlot = 'dress';
      if (item.defaultColor) currentOutfit.colors.dress = item.defaultColor;
    } else if (slot === 'set') {
      currentOutfit.mode = 'set';
      currentOutfit.set = val;
      currentOutfit.activeColorSlot = 'set';
      if (item.defaultColor) currentOutfit.colors.set = item.defaultColor;
    } else if (slot === 'top') {
      currentOutfit.mode = 'separates';
      currentOutfit.top = val;
      if (!currentOutfit.bottom) currentOutfit.bottom = 'plaid_skirt';
      currentOutfit.activeColorSlot = 'top';
      if (item.defaultColor) currentOutfit.colors.top = item.defaultColor;
    } else if (slot === 'bottom') {
      currentOutfit.mode = 'separates';
      currentOutfit.bottom = val;
      if (!currentOutfit.top) currentOutfit.top = 'puff_blouse';
      currentOutfit.activeColorSlot = 'bottom';
      if (item.defaultColor) currentOutfit.colors.bottom = item.defaultColor;
    } else if (slot === 'outerwear') {
      currentOutfit.outerwear = val;
      if (val !== 'none') currentOutfit.activeColorSlot = 'outerwear';
    } else {
      currentOutfit[slot] = val;
    }

    saveOutfitState();
    refreshClosetUI();
  }

  function applyColor(colorKey) {
    if (!COLOR_PALETTES[colorKey]) return;
    let targetSlot = currentOutfit.activeColorSlot;
    if (currentOutfit.mode === 'dress' && targetSlot !== 'outerwear') targetSlot = 'dress';
    if (currentOutfit.mode === 'set' && targetSlot !== 'outerwear') targetSlot = 'set';
    currentOutfit.colors[targetSlot] = colorKey;
    saveOutfitState();
    refreshClosetUI();
  }

  function randomizeOutfit() {
    const modes = ['dress', 'set', 'separates'];
    const mode = modes[Math.floor(Math.random() * modes.length)];
    const colorKeys = Object.keys(COLOR_PALETTES);
    const randColor = () => colorKeys[Math.floor(Math.random() * colorKeys.length)];

    currentOutfit.mode = mode;
    if (mode === 'dress') {
      const list = WARDROBE_CATALOG.dresses;
      currentOutfit.dress = list[Math.floor(Math.random() * list.length)].id;
      currentOutfit.colors.dress = randColor();
      currentOutfit.activeColorSlot = 'dress';
    } else if (mode === 'set') {
      const list = [
        ...WARDROBE_CATALOG.sleepwear,
        WARDROBE_CATALOG.everyday[0],
        WARDROBE_CATALOG.everyday[1]
      ];
      currentOutfit.set = list[Math.floor(Math.random() * list.length)].id;
      currentOutfit.colors.set = randColor();
      currentOutfit.activeColorSlot = 'set';
    } else {
      const tops = WARDROBE_CATALOG.everyday.filter((i) => i.slot === 'top');
      const bottoms = WARDROBE_CATALOG.everyday.filter((i) => i.slot === 'bottom');
      currentOutfit.top = tops[Math.floor(Math.random() * tops.length)].id;
      currentOutfit.bottom = bottoms[Math.floor(Math.random() * bottoms.length)].id;
      currentOutfit.colors.top = randColor();
      currentOutfit.colors.bottom = randColor();
      currentOutfit.activeColorSlot = 'top';
    }

    const shoesList = WARDROBE_CATALOG.shoes_bags.filter((i) => i.slot === 'shoes');
    const bagsList = WARDROBE_CATALOG.shoes_bags.filter((i) => i.slot === 'bag');
    const hairsList = WARDROBE_CATALOG.accessories.filter((i) => i.slot === 'hair');
    const hwList = WARDROBE_CATALOG.accessories.filter((i) => i.slot === 'headwear');
    const glList = WARDROBE_CATALOG.accessories.filter((i) => i.slot === 'glasses');

    const pickVal = (arr) => {
      const item = arr[Math.floor(Math.random() * arr.length)];
      return item.value !== undefined ? item.value : item.id;
    };

    currentOutfit.shoes = pickVal(shoesList);
    currentOutfit.bag = pickVal(bagsList);
    currentOutfit.hair = pickVal(hairsList);
    currentOutfit.headwear = pickVal(hwList);
    currentOutfit.glasses = pickVal(glList);
    currentOutfit.outerwear = 'none';

    saveOutfitState();
    refreshClosetUI();
    triggerSparkleBurst();
  }

  function saveCurrentLook() {
    const lookEntry = {
      id: 'look_' + Date.now(),
      label: 'إطلالة ' + (savedLooks.length + 1),
      outfit: cloneObj(currentOutfit)
    };
    savedLooks.unshift(lookEntry);
    persistSavedLooks();
    refreshClosetUI();
    triggerSparkleBurst();
    return lookEntry;
  }

  function applySavedLook(lookId) {
    const found = savedLooks.find((l) => l.id === lookId);
    if (!found) return;
    currentOutfit = cloneObj(found.outfit);
    saveOutfitState();
    refreshClosetUI();
    triggerSparkleBurst();
  }

  function deleteSavedLook(lookId) {
    savedLooks = savedLooks.filter((l) => l.id !== lookId);
    persistSavedLooks();
    refreshClosetUI();
  }

  function triggerSparkleBurst() {
    const el = document.getElementById('closet-sparkle-layer');
    if (!el) return;
    el.textContent = '✨💖✨';
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
  }

  function isItemSelected(item) {
    const val = item.value !== undefined ? item.value : item.id;
    const slot = item.slot;
    if (slot === 'dress') return currentOutfit.mode === 'dress' && currentOutfit.dress === val;
    if (slot === 'set') return currentOutfit.mode === 'set' && currentOutfit.set === val;
    if (slot === 'top') return currentOutfit.mode === 'separates' && currentOutfit.top === val;
    if (slot === 'bottom') return currentOutfit.mode === 'separates' && currentOutfit.bottom === val;
    return currentOutfit[slot] === val;
  }

  function refreshClosetUI() {
    // 1. Update Main Closet Character Stage
    const stage = document.getElementById('closet-character-stage');
    if (stage) {
      stage.innerHTML = buildCharacterSVG(currentOutfit, 'stage');
    }

    // 2. Update Splash Character Avatar
    const splashStage = document.getElementById('splash-noor-avatar');
    if (splashStage) {
      splashStage.innerHTML = buildCharacterSVG(currentOutfit, 'splash');
    }

    // 3. Update Saved Looks Counter
    const countBadge = document.getElementById('looks-count-badge');
    if (countBadge) {
      countBadge.textContent = String(savedLooks.length);
    }

    // 4. Sync Active Color Dot
    const activeColorKey = currentOutfit.colors[currentOutfit.activeColorSlot] || 'pink';
    document.querySelectorAll('#closet-color-bar .color-dot').forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.color === activeColorKey);
    });

    // 5. Render Active Category Grid
    const grid = document.getElementById('closet-items-grid');
    if (!grid) return;

    if (activeCategory === 'mylooks') {
      if (savedLooks.length === 0) {
        grid.innerHTML = `<div class="empty-looks-box">لم تحفظي أي إطلالة بعد 💖<br>اختاري ملابس نور ثم اضغطي <strong>حفظ الإطلالة</strong>!</div>`;
        return;
      }
      grid.innerHTML = savedLooks.map((look, idx) => `
        <div class="look-card">
          <div class="look-preview-mini">${buildCharacterSVG(look.outfit, 'lk' + idx)}</div>
          <div class="item-name">${look.label}</div>
          <div class="look-actions-row">
            <button type="button" class="btn-wear-look" data-wear-look="${look.id}">ارتداء</button>
            <button type="button" class="btn-del-look" data-del-look="${look.id}" aria-label="حذف">✕</button>
          </div>
        </div>
      `).join('');

      grid.querySelectorAll('[data-wear-look]').forEach((btn) => {
        btn.addEventListener('click', () => applySavedLook(btn.dataset.wearLook));
      });
      grid.querySelectorAll('[data-del-look]').forEach((btn) => {
        btn.addEventListener('click', () => deleteSavedLook(btn.dataset.delLook));
      });
      return;
    }

    const items = WARDROBE_CATALOG[activeCategory] || [];
    grid.innerHTML = items.map((item) => {
      const selected = isItemSelected(item);
      return `
        <button type="button" class="wardrobe-card ${selected ? 'selected' : ''}" data-item-id="${item.id}">
          ${selected ? '<span class="check-badge">✓</span>' : ''}
          <div class="item-thumb">${renderItemThumbSVG(item)}</div>
          <div class="item-name">${item.name}</div>
          <span class="item-subtag">${item.tag}</span>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.wardrobe-card').forEach((card) => {
      card.addEventListener('click', () => {
        const found = items.find((i) => i.id === card.dataset.itemId);
        if (found) equipItem(found);
      });
    });
  }

  function setCategory(catKey) {
    activeCategory = catKey;
    document.querySelectorAll('#closet-category-tabs .cat-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.category === catKey);
    });
    refreshClosetUI();
  }

  function initClosetUI() {
    document.querySelectorAll('#closet-category-tabs .cat-tab').forEach((tab) => {
      tab.addEventListener('click', () => setCategory(tab.dataset.category));
    });

    document.querySelectorAll('#closet-color-bar .color-dot').forEach((dot) => {
      dot.addEventListener('click', () => applyColor(dot.dataset.color));
    });

    const randBtn = document.getElementById('btn-random-outfit');
    if (randBtn) randBtn.addEventListener('click', randomizeOutfit);

    const saveBtn = document.getElementById('btn-save-look');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const saved = saveCurrentLook();
        if (window.NooryApp && window.NooryApp.showToast) {
          window.NooryApp.showToast('تم حفظ ' + saved.label + ' في إطلالاتي 💖');
        }
      });
    }

    const openLooksBtn = document.getElementById('btn-open-mylooks');
    if (openLooksBtn) {
      openLooksBtn.addEventListener('click', () => setCategory('mylooks'));
    }

    refreshClosetUI();
  }

  window.NoorCharacter = {
    getOutfit: () => cloneObj(currentOutfit),
    renderFullSVG: (uid) => buildCharacterSVG(currentOutfit, uid || 'noor_full'),
    renderMiniSVG: (uid) => buildCharacterSVG(currentOutfit, uid || 'noor_mini'),
    onChange: (cb) => {
      if (typeof cb === 'function') onChangeCallbacks.push(cb);
    },
    init: initClosetUI,
    refresh: refreshClosetUI
  };
})();
