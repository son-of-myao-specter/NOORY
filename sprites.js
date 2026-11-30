(function () {
  'use strict';

  /* ==========================================================================
     NOORY Storybook Fantasy Vector Sprites Library (sprites.js)
     - Zero emojis used for world/architecture/portal artwork.
     - Gradient-based depth & soft shading optimized for iOS Safari 60fps.
     ========================================================================== */

  function defs() {
    return `
      <defs>
        <!-- Marble & Gold Portal Gradients -->
        <linearGradient id="sp_marble" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="55%" stop-color="#FDF4F8"/>
          <stop offset="100%" stop-color="#EADCE8"/>
        </linearGradient>
        <linearGradient id="sp_gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF0A8"/>
          <stop offset="48%" stop-color="#E8B856"/>
          <stop offset="100%" stop-color="#C48B2C"/>
        </linearGradient>
        <radialGradient id="sp_portalGlow" cx="50%" cy="48%" r="52%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
          <stop offset="45%" stop-color="#F7D6EA" stop-opacity="0.65"/>
          <stop offset="78%" stop-color="#C9B8F7" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#C9B8F7" stop-opacity="0"/>
        </radialGradient>

        <!-- Floating Island Rock & Crystal Gradients -->
        <linearGradient id="sp_rock" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#D7BEAB"/>
          <stop offset="55%" stop-color="#B59684"/>
          <stop offset="100%" stop-color="#8A6E63"/>
        </linearGradient>
        <linearGradient id="sp_rockShadow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#A38476"/>
          <stop offset="100%" stop-color="#785E56"/>
        </linearGradient>
        <linearGradient id="sp_crystal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E6F7FF"/>
          <stop offset="50%" stop-color="#B9A6F7"/>
          <stop offset="100%" stop-color="#82C4F2"/>
        </linearGradient>

        <!-- Island Meadow Grass Gradients -->
        <linearGradient id="sp_grass_pink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#D7F2BA"/>
          <stop offset="100%" stop-color="#A7D98B"/>
        </linearGradient>
        <linearGradient id="sp_grass_purple" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#C7E8C2"/>
          <stop offset="100%" stop-color="#94C99E"/>
        </linearGradient>
        <linearGradient id="sp_grass_gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#DCF2B0"/>
          <stop offset="100%" stop-color="#B0D97C"/>
        </linearGradient>
        <linearGradient id="sp_grass_blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#C8EFE2"/>
          <stop offset="100%" stop-color="#92D1BE"/>
        </linearGradient>
        <linearGradient id="sp_grass_green" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#C2F0B2"/>
          <stop offset="100%" stop-color="#89CC82"/>
        </linearGradient>

        <!-- Silvery Waterfall Gradient -->
        <linearGradient id="sp_waterfall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#BCE8FF" stop-opacity="0.95"/>
          <stop offset="65%" stop-color="#E6F7FF" stop-opacity="0.78"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>

        <!-- Magic Bridge Gradient -->
        <linearGradient id="sp_bridge" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#FFF7EB"/>
          <stop offset="50%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#F7E6F0"/>
        </linearGradient>
      </defs>
    `;
  }

  /* ==================== 1. Entry Portal Archway SVG ==================== */
  function entryPortalSVG() {
    return `
      <svg viewBox="0 0 420 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${defs()}
        <!-- Radiant Mystical Portal Aura -->
        <circle cx="210" cy="215" r="175" fill="url(#sp_portalGlow)"/>

        <!-- Distant Floating Island Silhouettes behind the Archway -->
        <g opacity="0.52">
          <!-- Left Distant Island -->
          <g transform="translate(132, 232) scale(0.45)">
            <path d="M-55,0 Q0,14 55,0 L32,48 Q0,62 -32,48 Z" fill="#C4B5E8"/>
            <ellipse cx="0" cy="-2" rx="56" ry="15" fill="#DFD4FA"/>
            <path d="M-24,-8 L-24,-34 L0,-48 L24,-34 L24,-8 Z" fill="#EFE8FF"/>
            <path d="M-12,6 Q-14,45 -10,80" stroke="#E8E0FF" stroke-width="7" fill="none" stroke-linecap="round"/>
          </g>
          <!-- Right Distant Island -->
          <g transform="translate(286, 212) scale(0.42)">
            <path d="M-55,0 Q0,14 55,0 L28,44 Q0,58 -28,44 Z" fill="#D9B8D4"/>
            <ellipse cx="0" cy="-2" rx="56" ry="15" fill="#F5DCEB"/>
            <path d="M-18,-8 L-18,-38 L0,-54 L18,-38 L18,-8 Z" fill="#FFF0F7"/>
            <path d="M14,6 Q16,42 12,75" stroke="#FFF2F8" stroke-width="6" fill="none" stroke-linecap="round"/>
          </g>
          <!-- Center Far Sanctuary Spire -->
          <g transform="translate(210, 195) scale(0.38)">
            <path d="M-48,0 L0,44 L48,0 Z" fill="#C9BFE8"/>
            <ellipse cx="0" cy="-2" rx="50" ry="13" fill="#EBE4FF"/>
            <path d="M-14,-8 L0,-44 L14,-8 Z" fill="#FFFFFF"/>
          </g>
        </g>

        <!-- Glowing Starlight & Luminous Petals inside Portal -->
        <g fill="#FFFDF5">
          <circle cx="175" cy="155" r="2.4" opacity="0.9"/>
          <circle cx="246" cy="145" r="2.8" opacity="0.85"/>
          <circle cx="158" cy="255" r="2.2" opacity="0.8"/>
          <circle cx="255" cy="265" r="2.5" opacity="0.9"/>
          <path d="M210,122 L213,130 L221,133 L213,136 L210,144 L207,136 L199,133 L207,130 Z" fill="#FFE680"/>
        </g>

        <!-- Marble & Gold Archway Columns -->
        <!-- Left Pedestal & Fluted Column -->
        <rect x="86" y="326" width="46" height="18" rx="6" fill="url(#sp_marble)" stroke="url(#sp_gold)" stroke-width="2"/>
        <rect x="94" y="176" width="30" height="150" rx="5" fill="url(#sp_marble)" stroke="#DEC8D8" stroke-width="1.5"/>
        <line x1="103" y1="184" x2="103" y2="318" stroke="#E5D2E0" stroke-width="1.8"/>
        <line x1="115" y1="184" x2="115" y2="318" stroke="#E5D2E0" stroke-width="1.8"/>
        <rect x="88" y="166" width="42" height="12" rx="5" fill="url(#sp_gold)"/>

        <!-- Right Pedestal & Fluted Column -->
        <rect x="288" y="326" width="46" height="18" rx="6" fill="url(#sp_marble)" stroke="url(#sp_gold)" stroke-width="2"/>
        <rect x="296" y="176" width="30" height="150" rx="5" fill="url(#sp_marble)" stroke="#DEC8D8" stroke-width="1.5"/>
        <line x1="305" y1="184" x2="305" y2="318" stroke="#E5D2E0" stroke-width="1.8"/>
        <line x1="317" y1="184" x2="317" y2="318" stroke="#E5D2E0" stroke-width="1.8"/>
        <rect x="290" y="166" width="42" height="12" rx="5" fill="url(#sp_gold)"/>

        <!-- Grand Storybook Arch -->
        <path d="M98,172 C98,84 322,84 322,172" fill="none" stroke="url(#sp_marble)" stroke-width="26" stroke-linecap="round"/>
        <path d="M98,172 C98,84 322,84 322,172" fill="none" stroke="url(#sp_gold)" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M111,172 C111,99 309,99 309,172" fill="none" stroke="url(#sp_gold)" stroke-width="2" stroke-dasharray="4 6"/>

        <!-- Royal Crown Crest at Top of Arch -->
        <g transform="translate(210, 86)">
          <circle cx="0" cy="0" r="22" fill="#FFFDF9" stroke="url(#sp_gold)" stroke-width="3"/>
          <path d="M-12,7 L-8,-7 L0,1 L8,-7 L12,7 Z" fill="url(#sp_gold)" stroke="#B88024" stroke-width="1.2" stroke-linejoin="round"/>
          <circle cx="-8" cy="-9" r="2.2" fill="#FF8FAB"/>
          <circle cx="0" cy="-2" r="2.5" fill="#B892FF"/>
          <circle cx="8" cy="-9" r="2.2" fill="#FF8FAB"/>
        </g>

        <!-- Climbing Luminous Floral Vines on Archway -->
        <g>
          <!-- Left Vine & Luminous Blossoms -->
          <path d="M96,315 Q82,265 98,220 Q110,185 95,155" fill="none" stroke="#85C79A" stroke-width="3" stroke-linecap="round"/>
          <circle cx="90" cy="285" r="7" fill="#FFB3C6"/><circle cx="90" cy="285" r="2.8" fill="#FFF6B3"/>
          <circle cx="102" cy="240" r="8" fill="#D5BFFF"/><circle cx="102" cy="240" r="3" fill="#FFF6B3"/>
          <circle cx="92" cy="195" r="7.5" fill="#FF9EBB"/><circle cx="92" cy="195" r="2.8" fill="#FFF6B3"/>
          <circle cx="122" cy="128" r="7" fill="#FFD6E4"/><circle cx="122" cy="128" r="2.5" fill="#FFE07D"/>

          <!-- Right Vine & Luminous Blossoms -->
          <path d="M324,315 Q338,265 322,220 Q310,185 325,155" fill="none" stroke="#85C79A" stroke-width="3" stroke-linecap="round"/>
          <circle cx="330" cy="285" r="7" fill="#D5BFFF"/><circle cx="330" cy="285" r="2.8" fill="#FFF6B3"/>
          <circle cx="318" cy="240" r="8" fill="#FFB3C6"/><circle cx="318" cy="240" r="3" fill="#FFF6B3"/>
          <circle cx="328" cy="195" r="7.5" fill="#FF9EBB"/><circle cx="328" cy="195" r="2.8" fill="#FFF6B3"/>
          <circle cx="298" cy="128" r="7" fill="#FFD6E4"/><circle cx="298" cy="128" r="2.5" fill="#FFE07D"/>
        </g>

        <!-- Soft Cloud Cushion at Base of Portal -->
        <g fill="#FFFFFF" opacity="0.96">
          <ellipse cx="110" cy="348" rx="58" ry="20"/>
          <ellipse cx="165" cy="354" rx="52" ry="18"/>
          <ellipse cx="255" cy="354" rx="52" ry="18"/>
          <ellipse cx="310" cy="348" rx="58" ry="20"/>
          <ellipse cx="210" cy="360" rx="85" ry="20" fill="#FDF2F7"/>
        </g>
      </svg>
    `;
  }

  /* ==================== 2. Floating Island Base + Waterfall + Crystals ==================== */
  function floatingIslandBase(opts) {
    const rx = opts.rx || 155;
    const ry = opts.ry || 74;
    const depth = opts.depth || 92;
    const grassGrad = opts.grassGrad || 'sp_grass_pink';
    const waterfallX = opts.waterfallX !== undefined ? opts.waterfallX : 35;

    return `
      <!-- Floating Island Cloud Mist Underneath -->
      <ellipse cx="0" cy="${depth + 26}" rx="${rx * 0.72}" ry="18" fill="#FFFFFF" opacity="0.45"/>

      <!-- Tapered Floating Rock Underside -->
      <path d="M${-rx + 6},6 Q${-rx * 0.72},${depth * 0.65} -16,${depth} Q0,${depth + 12} 16,${depth} Q${rx * 0.72},${depth * 0.65} ${rx - 6},6 Z" fill="url(#sp_rock)" stroke="#8F7368" stroke-width="1.5"/>
      <!-- Rock Facet Shading -->
      <path d="M0,14 L16,${depth} Q${rx * 0.72},${depth * 0.65} ${rx - 6},6 Z" fill="url(#sp_rockShadow)" opacity="0.38"/>

      <!-- Hanging Magical Crystals -->
      <polygon points="${-rx * 0.45},${depth * 0.48} ${-rx * 0.39},${depth * 0.48} ${-rx * 0.42},${depth * 0.74}" fill="url(#sp_crystal)" opacity="0.9"/>
      <polygon points="${rx * 0.42},${depth * 0.44} ${rx * 0.48},${depth * 0.44} ${rx * 0.45},${depth * 0.70}" fill="url(#sp_crystal)" opacity="0.9"/>
      <polygon points="-6,${depth - 2} 6,${depth - 2} 0,${depth + 22}" fill="url(#sp_crystal)"/>

      <!-- Silvery Waterfall Pouring into Clouds -->
      <g transform="translate(${waterfallX}, ${ry * 0.55})">
        <path d="M-12,0 Q-16,42 -11,88 L11,88 Q16,42 12,0 Z" fill="url(#sp_waterfall)"/>
        <path d="M-4,4 Q-6,40 -3,78" stroke="#FFFFFF" stroke-width="2" fill="none" opacity="0.85" stroke-linecap="round"/>
        <path d="M5,8 Q3,44 6,82" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity="0.7" stroke-linecap="round"/>
        <ellipse cx="0" cy="88" rx="20" ry="7" fill="#FFFFFF" opacity="0.65"/>
      </g>

      <!-- Lush Grass Top Terrace Rim -->
      <ellipse cx="0" cy="4" rx="${rx}" ry="${ry}" fill="#7FB56B"/>
      <ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="url(#${grassGrad})" stroke="#FFFFFF" stroke-width="2"/>
    `;
  }

  /* ==================== 3. Storybook Trees & Luminous Flowers ==================== */
  function treeSprite(x, y, scale, tint) {
    const c1 = tint === 'sakura' ? '#FFC2D6' : (tint === 'lavender' ? '#D6C2FF' : '#8AD98E');
    const c2 = tint === 'sakura' ? '#F29BB5' : (tint === 'lavender' ? '#B69CF2' : '#65BA6E');
    const hi = tint === 'sakura' ? '#FFE6EE' : (tint === 'lavender' ? '#EFE6FF' : '#B5F0B0');
    return `
      <g transform="translate(${x}, ${y}) scale(${scale || 1})">
        <ellipse cx="0" cy="18" rx="18" ry="7" fill="rgba(54, 42, 62, 0.14)"/>
        <path d="M-4,16 L-3,-4 L3,-4 L4,16 Z" fill="#9C6E54"/>
        <circle cx="0" cy="-12" r="20" fill="${c2}"/>
        <circle cx="-9" cy="-16" r="14" fill="${c1}"/>
        <circle cx="9" cy="-15" r="13" fill="${c1}"/>
        <circle cx="-3" cy="-22" r="10" fill="${hi}" opacity="0.65"/>
      </g>
    `;
  }

  function luminousFlowerPatch(x, y, palette) {
    const c1 = palette[0] || '#FF8FAB';
    const c2 = palette[1] || '#B892FF';
    const c3 = palette[2] || '#FFE07D';
    return `
      <g transform="translate(${x}, ${y})">
        <ellipse cx="0" cy="3" rx="16" ry="7" fill="#6BB872" opacity="0.72"/>
        <circle cx="-8" cy="0" r="4.5" fill="${c1}"/><circle cx="-8" cy="0" r="1.8" fill="#FFFDF5"/>
        <circle cx="0" cy="-4" r="5.2" fill="${c2}"/><circle cx="0" cy="-4" r="2" fill="#FFFDF5"/>
        <circle cx="8" cy="1" r="4.5" fill="${c3}"/><circle cx="8" cy="1" r="1.8" fill="#FFFDF5"/>
        <!-- Soft Firefly Glow Dot -->
        <circle cx="0" cy="-11" r="2.2" fill="#FFF8B8" opacity="0.9"/>
      </g>
    `;
  }

  /* ==================== 4. Central Sanctuary Fountain Hub ==================== */
  function sanctuaryIslandSVG(x, y) {
    return `
      <g class="island-node" data-island="sanctuary" transform="translate(${x}, ${y})">
        ${floatingIslandBase({ rx: 145, ry: 72, depth: 86, grassGrad: 'sp_grass_green', waterfallX: 0 })}

        <!-- Stone Cobble Plaza Ring -->
        <ellipse cx="0" cy="-2" rx="86" ry="42" fill="#F7EFE6" stroke="#DFD0C0" stroke-width="2"/>

        <!-- Tiered Crystal Fountain -->
        <g transform="translate(0, -8)">
          <ellipse cx="0" cy="8" rx="54" ry="25" fill="url(#sp_marble)" stroke="url(#sp_gold)" stroke-width="2"/>
          <ellipse cx="0" cy="4" rx="42" ry="18" fill="#8CD4FA" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Luminous Water Lilies -->
          <circle cx="-22" cy="7" r="4.5" fill="#7ED99A"/><circle cx="-22" cy="6" r="2.2" fill="#FF8FAB"/>
          <circle cx="24" cy="5" r="4.5" fill="#7ED99A"/><circle cx="24" cy="4" r="2.2" fill="#FFE07D"/>
          <!-- Upper Pedestal Basin -->
          <rect x="-6" y="-16" width="12" height="18" rx="4" fill="url(#sp_marble)"/>
          <ellipse cx="0" cy="-16" rx="22" ry="9" fill="url(#sp_marble)" stroke="url(#sp_gold)" stroke-width="1.5"/>
          <ellipse cx="0" cy="-17" rx="16" ry="6" fill="#A6E1FF"/>
          <!-- Sparkling Water Arcs -->
          <path d="M0,-30 Q-14,-18 -20,2 M0,-30 Q14,-18 20,2" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="0" cy="-32" r="4" fill="#FFFDF5"/>
        </g>

        ${luminousFlowerPatch(-92, -12, ['#FF8FAB', '#FFE07D', '#B892FF'])}
        ${luminousFlowerPatch(92, -12, ['#B892FF', '#FF8FAB', '#FFFFFF'])}
      </g>
    `;
  }

  /* ==================== 5. The 5 Fantasy Islands & Palaces ==================== */
  function fashionIslandSVG(x, y) {
    return `
      <g class="island-node interactive-island" data-island="closet" transform="translate(${x}, ${y})">
        ${floatingIslandBase({ rx: 162, ry: 78, depth: 96, grassGrad: 'sp_grass_pink', waterfallX: 58 })}
        ${treeSprite(-108, -22, 0.92, 'sakura')}
        ${treeSprite(106, -18, 0.88, 'sakura')}

        <!-- Palace of Mirrors & Ribbons -->
        <g transform="translate(0, -18)">
          <!-- Side Turrets -->
          <rect x="-66" y="-44" width="26" height="46" rx="4" fill="#FFF7FA" stroke="#E6C2D0" stroke-width="1.5"/>
          <polygon points="-71,-44 -53,-72 -35,-44" fill="#F79BB4" stroke="#FFFFFF" stroke-width="1.5"/>
          <rect x="40" y="-44" width="26" height="46" rx="4" fill="#FFF7FA" stroke="#E6C2D0" stroke-width="1.5"/>
          <polygon points="35,-44 53,-72 71,-44" fill="#F79BB4" stroke="#FFFFFF" stroke-width="1.5"/>

          <!-- Main Palace Body -->
          <rect x="-46" y="-56" width="92" height="62" rx="6" fill="url(#sp_marble)" stroke="#E3BFD0" stroke-width="1.6"/>
          <!-- Grand Pink Dome Roof -->
          <path d="M-52,-56 Q0,-106 52,-56 Z" fill="#FF94B2" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="0" cy="-86" r="6" fill="url(#sp_gold)"/>

          <!-- Arched Mirror Door -->
          <path d="M-15,6 L-15,-22 Q0,-36 15,-22 L15,6 Z" fill="#E05A80" stroke="url(#sp_gold)" stroke-width="2"/>
          <!-- Signature Ribbon Crest -->
          <path d="M-14,-46 L0,-39 L14,-46 L11,-34 L0,-39 L-11,-34 Z" fill="#FF8FAB" stroke="#FFFFFF" stroke-width="1.2"/>
          <!-- Glowing Arched Windows -->
          <path d="M-36,-22 L-36,-36 Q-30,-42 -24,-36 L-24,-22 Z" class="palace-window" fill="#CBEBFF" stroke="#FFFFFF" stroke-width="1.5"/>
          <path d="M24,-22 L24,-36 Q30,-42 36,-36 L36,-22 Z" class="palace-window" fill="#CBEBFF" stroke="#FFFFFF" stroke-width="1.5"/>
        </g>

        ${luminousFlowerPatch(-68, 22, ['#FF8FAB', '#FFD6E4', '#FFE07D'])}
        ${luminousFlowerPatch(68, 22, ['#FF8FAB', '#B892FF', '#FFFFFF'])}

        <!-- Island Name Banner -->
        <g transform="translate(0, 56)">
          <rect x="-64" y="-14" width="128" height="28" rx="14" fill="#FFFFFF" stroke="#F59BB2" stroke-width="2.2"/>
          <text x="0" y="5" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="13.5" fill="#D95D82">جزيرة الأزياء</text>
        </g>
      </g>
    `;
  }

  function memoriesIslandSVG(x, y) {
    return `
      <g class="island-node interactive-island" data-island="museum" transform="translate(${x}, ${y})">
        ${floatingIslandBase({ rx: 162, ry: 78, depth: 96, grassGrad: 'sp_grass_purple', waterfallX: -62 })}
        ${treeSprite(-106, -18, 0.9, 'lavender')}
        ${treeSprite(108, -22, 0.92, 'lavender')}

        <!-- Starlight Glass Observatory -->
        <g transform="translate(0, -18)">
          <rect x="-56" y="-44" width="112" height="50" rx="8" fill="#FAF5FF" stroke="#D4C0F5" stroke-width="1.6"/>
          <!-- Translucent Glass Dome with Gold Ribs -->
          <path d="M-48,-44 C-48,-96 48,-96 48,-44 Z" fill="#D8C7FF" stroke="url(#sp_gold)" stroke-width="2.2"/>
          <path d="M-22,-44 C-22,-88 22,-88 22,-44" fill="none" stroke="url(#sp_gold)" stroke-width="1.6"/>
          <line x1="0" y1="-84" x2="0" y2="-44" stroke="url(#sp_gold)" stroke-width="1.6"/>
          <!-- Star Finial -->
          <circle cx="0" cy="-88" r="6" fill="url(#sp_gold)"/>

          <!-- Observatory Entrance -->
          <path d="M-16,6 L-16,-20 Q0,-34 16,-20 L16,6 Z" fill="#8E64DE" stroke="url(#sp_gold)" stroke-width="2"/>
          <!-- Stained Glass Windows -->
          <circle cx="-36" cy="-22" r="9" class="palace-window" fill="#E3D4FF" stroke="url(#sp_gold)" stroke-width="1.6"/>
          <circle cx="36" cy="-22" r="9" class="palace-window" fill="#E3D4FF" stroke="url(#sp_gold)" stroke-width="1.6"/>
        </g>

        ${luminousFlowerPatch(-72, 22, ['#B892FF', '#E2D4FF', '#7CC6FE'])}
        ${luminousFlowerPatch(72, 22, ['#B892FF', '#FF8FAB', '#FFE07D'])}

        <g transform="translate(0, 56)">
          <rect x="-66" y="-14" width="132" height="28" rx="14" fill="#FFFFFF" stroke="#B892FF" stroke-width="2.2"/>
          <text x="0" y="5" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="13.5" fill="#7D58C4">جزيرة الذكريات</text>
        </g>
      </g>
    `;
  }

  function studioIslandSVG(x, y) {
    return `
      <g class="island-node interactive-island" data-island="studio" transform="translate(${x}, ${y})">
        ${floatingIslandBase({ rx: 162, ry: 78, depth: 96, grassGrad: 'sp_grass_gold', waterfallX: 64 })}
        ${treeSprite(-105, -18, 0.88, 'green')}
        ${treeSprite(105, -20, 0.92, 'sakura')}

        <!-- Tower of Colors & Art Atelier -->
        <g transform="translate(0, -16)">
          <!-- Wooden Artist Terrace -->
          <rect x="-64" y="-4" width="128" height="10" rx="4" fill="#D4A373"/>
          <!-- Atelier Cottage & Color Tower -->
          <rect x="-52" y="-48" width="76" height="44" rx="5" fill="#FFFDF5" stroke="#E8D2A6" stroke-width="1.6"/>
          <polygon points="-58,-48 -14,-78 30,-48" fill="#F7CE68" stroke="#FFFFFF" stroke-width="1.8"/>

          <!-- Side Spiral Paint Tower -->
          <rect x="20" y="-66" width="34" height="62" rx="5" fill="#FFF9E6" stroke="#E8D2A6" stroke-width="1.6"/>
          <polygon points="15,-66 37,-94 59,-66" fill="#FF9EBB" stroke="#FFFFFF" stroke-width="1.8"/>

          <!-- Door & Atelier Skylight -->
          <path d="M-28,-4 L-28,-28 Q-16,-38 -4,-28 L-4,-4 Z" fill="#D99B26" stroke="#FFFFFF" stroke-width="1.8"/>
          <rect x="28" y="-50" width="18" height="22" rx="9" class="palace-window" fill="#CBEBFF" stroke="#FFFFFF" stroke-width="1.5"/>
          <!-- Decorative Palette Emblem -->
          <ellipse cx="-14" cy="-58" rx="11" ry="8" fill="#FFFFFF" stroke="#D99B26" stroke-width="1.4"/>
          <circle cx="-18" cy="-59" r="2" fill="#FF8FAB"/><circle cx="-12" cy="-60" r="2" fill="#7CC6FE"/><circle cx="-11" cy="-55" r="2" fill="#B892FF"/>
        </g>

        ${luminousFlowerPatch(-72, 22, ['#FFD166', '#FF8FAB', '#FFFFFF'])}
        ${luminousFlowerPatch(72, 22, ['#FF9F68', '#FFD166', '#B892FF'])}

        <g transform="translate(0, 56)">
          <rect x="-78" y="-14" width="156" height="28" rx="14" fill="#FFFFFF" stroke="#F7D070" stroke-width="2.2"/>
          <text x="0" y="5" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="13" fill="#B88218">جزيرة الخيال والإبداع</text>
        </g>
      </g>
    `;
  }

  function wishesIslandSVG(x, y) {
    return `
      <g class="island-node interactive-island" data-island="surprises" transform="translate(${x}, ${y})">
        ${floatingIslandBase({ rx: 162, ry: 78, depth: 96, grassGrad: 'sp_grass_blue', waterfallX: -64 })}
        ${treeSprite(-106, -18, 0.86, 'lavender')}

        <!-- Celestial Wish Tree & Gift Pavilion -->
        <g transform="translate(0, -14)">
          <!-- Grand Wish Tree Trunk & Roots -->
          <path d="M-16,4 Q-12,-28 -6,-52 L6,-52 Q12,-28 16,4 Z" fill="#9E735A"/>
          <!-- Lush Pastel Celestial Canopy -->
          <circle cx="0" cy="-68" r="42" fill="#9AD4F5"/>
          <circle cx="-30" cy="-58" r="28" fill="#B8E2FC"/>
          <circle cx="30" cy="-58" r="28" fill="#D5C7FF"/>
          <circle cx="0" cy="-84" r="26" fill="#E3F5FF" opacity="0.85"/>

          <!-- Hanging Star Lanterns & Ribbons from Branches -->
          <line x1="-34" y1="-42" x2="-34" y2="-22" stroke="url(#sp_gold)" stroke-width="1.5"/>
          <circle cx="-34" cy="-19" r="5.5" class="palace-window" fill="#FFE680" stroke="#D99B26" stroke-width="1.2"/>

          <line x1="34" y1="-42" x2="34" y2="-22" stroke="url(#sp_gold)" stroke-width="1.5"/>
          <circle cx="34" cy="-19" r="5.5" class="palace-window" fill="#FFE680" stroke="#D99B26" stroke-width="1.2"/>

          <!-- Royal Gift Boxes Nestled at Tree Base -->
          <g transform="translate(-22, -6)">
            <rect x="-12" y="-10" width="24" height="18" rx="4" fill="#FF9EBB" stroke="#FFFFFF" stroke-width="1.4"/>
            <rect x="-3" y="-10" width="6" height="18" fill="#FFE07D"/>
          </g>
          <g transform="translate(20, -4)">
            <rect x="-14" y="-12" width="28" height="20" rx="4" fill="#7CC6FE" stroke="#FFFFFF" stroke-width="1.4"/>
            <rect x="-3" y="-12" width="6" height="20" fill="#FFE07D"/>
          </g>
        </g>

        ${luminousFlowerPatch(-72, 22, ['#7CC6FE', '#FFE07D', '#FFFFFF'])}
        ${luminousFlowerPatch(72, 22, ['#B892FF', '#7CC6FE', '#FF8FAB'])}

        <g transform="translate(0, 56)">
          <rect x="-82" y="-14" width="164" height="28" rx="14" fill="#FFFFFF" stroke="#8AC6F7" stroke-width="2.2"/>
          <text x="0" y="5" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="13" fill="#367BB5">جزيرة الأمنيات والمفاجآت</text>
        </g>
      </g>
    `;
  }

  function gamesIslandSVG(x, y) {
    return `
      <g class="island-node interactive-island" data-island="games" transform="translate(${x}, ${y})">
        ${floatingIslandBase({ rx: 175, ry: 82, depth: 100, grassGrad: 'sp_grass_green', waterfallX: 0 })}
        ${treeSprite(-116, -20, 0.9, 'green')}
        ${treeSprite(116, -20, 0.9, 'sakura')}

        <!-- Starlight Amphitheater & Festival Pavilion -->
        <g transform="translate(0, -16)">
          <!-- Terraced Festival Stage -->
          <ellipse cx="0" cy="4" rx="68" ry="26" fill="#F2FBF5" stroke="#9AD9B4" stroke-width="2"/>
          <!-- Pavilion Pillars & Star Arch -->
          <rect x="-46" y="-44" width="10" height="44" rx="4" fill="url(#sp_marble)"/>
          <rect x="36" y="-44" width="10" height="44" rx="4" fill="url(#sp_marble)"/>
          <path d="M-50,-44 Q0,-86 50,-44" fill="none" stroke="#6BCB9B" stroke-width="12" stroke-linecap="round"/>
          <path d="M-50,-44 Q0,-86 50,-44" fill="none" stroke="url(#sp_gold)" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Golden Star Crest -->
          <polygon points="0,-78 4,-68 14,-68 6,-62 9,-52 0,-58 -9,-52 -6,-62 -14,-68 -4,-68" fill="url(#sp_gold)" stroke="#FFFFFF" stroke-width="1.2"/>
          <!-- Festival Bunting Flags -->
          <path d="M-36,-42 Q0,-28 36,-42" fill="none" stroke="#FF8FAB" stroke-width="2"/>
          <polygon points="-20,-38 -14,-28 -8,-36" fill="#FF8FAB"/>
          <polygon points="-4,-35 0,-25 4,-35" fill="#FFD166"/>
          <polygon points="8,-36 14,-28 20,-38" fill="#B892FF"/>
        </g>

        ${luminousFlowerPatch(-78, 22, ['#6BCB9B', '#FFE07D', '#FF8FAB'])}
        ${luminousFlowerPatch(78, 22, ['#6BCB9B', '#7CC6FE', '#FFFFFF'])}

        <g transform="translate(0, 58)">
          <rect x="-74" y="-14" width="148" height="28" rx="14" fill="#FFFFFF" stroke="#88CFA6" stroke-width="2.2"/>
          <text x="0" y="5" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="13" fill="#3A875C">جزيرة المرح والألعاب</text>
        </g>
      </g>
    `;
  }

  /* ==================== 6. Arched Magic Bridges Connecting Sanctuary to Islands ==================== */
  function magicBridgeSVG(x1, y1, x2, y2, accentColor) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 - 22;
    return `
      <g class="magic-bridge">
        <!-- Soft Bridge Shadow -->
        <path d="M${x1},${y1 + 10} Q${mx},${my + 10} ${x2},${y2 + 10}" fill="none" stroke="rgba(74, 53, 80, 0.12)" stroke-width="24" stroke-linecap="round"/>
        <!-- Main Luminous Bridge Deck -->
        <path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" fill="none" stroke="url(#sp_bridge)" stroke-width="22" stroke-linecap="round"/>
        <!-- Bridge Accent Border -->
        <path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" fill="none" stroke="${accentColor}" stroke-width="24" stroke-linecap="round" opacity="0.28"/>
        <!-- Stepping Stones & Starlight Dots -->
        <path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" fill="none" stroke="${accentColor}" stroke-width="4" stroke-dasharray="2 16" stroke-linecap="round"/>
      </g>
    `;
  }

  /* ==================== 7. Basboosa White Kitten Sprite (Multi-Pose) ==================== */
  function basboosaSVG(pose) {
    const isJump = pose === 'jump';
    const tailPath = isJump
      ? 'M11,4 Q26,-8 22,-18 Q18,-22 13,-12'
      : 'M10,6 Q24,0 21,-10 Q18,-14 13,-7';

    return `
      <g class="basboosa-sprite-inner">
        <ellipse cx="0" cy="15" rx="16" ry="6" fill="rgba(54, 42, 62, 0.16)"/>
        <!-- Fluffy White Tail -->
        <path d="${tailPath}" fill="none" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round"/>
        <path d="${tailPath}" fill="none" stroke="#E5D5DF" stroke-width="1.2" stroke-linecap="round"/>
        <!-- Little Paws -->
        <ellipse cx="-6" cy="12" rx="4" ry="3" fill="#FFFFFF" stroke="#DFD0D8" stroke-width="1"/>
        <ellipse cx="5" cy="12" rx="4" ry="3" fill="#FFFFFF" stroke="#DFD0D8" stroke-width="1"/>
        <!-- Soft Fluffy Body -->
        <ellipse cx="0" cy="4" rx="12.5" ry="10.5" fill="#FFFFFF" stroke="#DFD0D8" stroke-width="1.3"/>
        <!-- Kitten Head -->
        <circle cx="-3" cy="-9" r="11" fill="#FFFFFF" stroke="#DFD0D8" stroke-width="1.3"/>
        <!-- Pointed Ears with Pink Inner Triangles -->
        <polygon points="-12,-15 -9,-26 -3,-17" fill="#FFFFFF" stroke="#DFD0D8" stroke-width="1.2"/>
        <polygon points="-10,-16 -8,-23 -5,-17" fill="#FFB3C6"/>
        <polygon points="2,-17 7,-26 8,-14" fill="#FFFFFF" stroke="#DFD0D8" stroke-width="1.2"/>
        <polygon points="3,-17 6,-23 7,-16" fill="#FFB3C6"/>
        <!-- Signature Pink Collar & Golden Bell -->
        <path d="M-11,-1 Q-3,3 5,-1" fill="none" stroke="#FF8FAB" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="-3" cy="2.5" r="2.8" fill="url(#sp_gold)" stroke="#B88024" stroke-width="0.8"/>
        <!-- Expressive Kitten Eyes, Blush & Whiskers -->
        <circle cx="-7" cy="-10" r="1.9" fill="#2E1A11"/><circle cx="-7.6" cy="-10.6" r="0.7" fill="#FFFFFF"/>
        <circle cx="1" cy="-10" r="1.9" fill="#2E1A11"/><circle cx="0.4" cy="-10.6" r="0.7" fill="#FFFFFF"/>
        <ellipse cx="-10" cy="-7" rx="2.2" ry="1.2" fill="#FF9EBB" opacity="0.55"/>
        <ellipse cx="4" cy="-7" rx="2.2" ry="1.2" fill="#FF9EBB" opacity="0.55"/>
        <circle cx="-3" cy="-7" r="1.4" fill="#FF8FAB"/>
        <path d="M-13,-8 L-18,-9 M-13,-6 L-18,-5 M7,-8 L12,-9 M7,-6 L12,-5" stroke="#C9B8C2" stroke-width="1" stroke-linecap="round"/>
      </g>
    `;
  }

  window.NoorySprites = {
    defs,
    entryPortalSVG,
    sanctuaryIslandSVG,
    fashionIslandSVG,
    memoriesIslandSVG,
    studioIslandSVG,
    wishesIslandSVG,
    gamesIslandSVG,
    magicBridgeSVG,
    basboosaSVG
  };
})();
