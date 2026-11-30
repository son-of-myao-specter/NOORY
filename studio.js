(function () {
  'use strict';

  const STUDIO_DB_NAME = 'NooryStudioDB';
  const STUDIO_DB_VERSION = 1;
  const STUDIO_STORE = 'creations';

  // High-DPI scale factor (renders at 960x810 for razor-sharp Arabic text & lines)
  const DPR = 3;
  const LOGICAL_W = 320;
  const LOGICAL_H = 270;

  const STUDIO_COLORS = [
    '#FF8FAB', '#E05A80', '#B892FF', '#7CC6FE', '#6BCB9B',
    '#FFD166', '#FF9F68', '#F4ACB7', '#4A3540', '#FFFFFF'
  ];

  const STICKERS_LIST = ['🌸', '💖', '⭐', '👑', '🐱', '🎀', '🦋', '🌷', '✨', '🍓'];

  let studioDb = null;
  let activeActivity = 'coloring';
  let currentColor = '#FF8FAB';
  let brushSize = 8;
  let coloringTool = 'brush'; // 'brush' | 'fill' | 'eraser'

  // Activity 1: Coloring state
  let coloringTemplate = 'cat';
  let coloringStrokes = [];
  let coloringFills = [];
  let activeStroke = null;

  // Activity 2: Wallpaper Designer state
  let wpBgIndex = 0;
  let wpItems = [];
  let wpText = 'NOORY ✨';
  let selectedCanvasItemIdx = -1;

  // Activity 3: Card Maker state
  let cardBgIndex = 0;
  let cardTitle = 'ألف مبروك النجاح يا نور 👑';
  let cardSub = 'بداية إجازة سعيدة مليئة بالفرح والراحة ✨';
  let cardStickers = [];

  // Activity 4: Flower Arranging state
  let selectedFlowerType = 'rose';
  let selectedFlowerColor = '#FF8FAB';
  let selectedVase = 'glass';
  let bouquetFlowers = [
    { type: 'rose', color: '#FF8FAB', x: 160, y: 112, size: 22 },
    { type: 'tulip', color: '#B892FF', x: 122, y: 126, size: 20 },
    { type: 'daisy', color: '#FFD166', x: 198, y: 126, size: 20 }
  ];

  // Activity 5: Design Corner state
  let designMode = 'notebook';
  let designPrimaryColor = '#FF8FAB';
  let designSecondaryColor = '#E3F3FF';
  let designLabelText = 'نور • NOORY';
  let designDecoEmoji = '🌸';

  const BG_PRESETS = [
    { name: 'وردي وسماوي', c1: '#E8F6FD', c2: '#FFE5EC' },
    { name: 'بنفسجي حالم', c1: '#F3E8FF', c2: '#FFD6E7' },
    { name: 'غروب دافئ', c1: '#FFF1D0', c2: '#FFC4D6' },
    { name: 'نعناعي هادئ', c1: '#E3F9EE', c2: '#E7F5FC' },
    { name: 'ليل النجوم', c1: '#232946', c2: '#4A4E7C', dark: true }
  ];

  function openStudioDB() {
    return new Promise((resolve, reject) => {
      if (studioDb) { resolve(studioDb); return; }
      if (!window.indexedDB) { reject(new Error('No IndexedDB')); return; }
      const req = indexedDB.open(STUDIO_DB_NAME, STUDIO_DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STUDIO_STORE)) {
          db.createObjectStore(STUDIO_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = (e) => { studioDb = e.target.result; resolve(studioDb); };
      req.onerror = (e) => reject(e.target.error);
    });
  }

  function saveCreationToDB(record) {
    return openStudioDB().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(STUDIO_STORE, 'readwrite');
      tx.objectStore(STUDIO_STORE).put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => reject(tx.error);
    }));
  }

  function getAllCreationsFromDB() {
    return openStudioDB().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(STUDIO_STORE, 'readonly');
      const req = tx.objectStore(STUDIO_STORE).getAll();
      req.onsuccess = () => {
        const list = req.result || [];
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    }));
  }

  function deleteCreationFromDB(id) {
    return openStudioDB().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(STUDIO_STORE, 'readwrite');
      tx.objectStore(STUDIO_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    }));
  }

  function renderNoorAtDesk() {
    const host = document.getElementById('studio-noor-desk-scene');
    if (!host) return;
    const miniNoor = window.NoorCharacter ? window.NoorCharacter.renderMiniSVG('studio_noor', 'happy') : '';
    host.innerHTML = `
      <div class="desk-scene-inner">
        <div class="desk-noor-figure">${miniNoor}</div>
        <div class="desk-table-surface">
          <span class="desk-prop" title="باقة زهور">🌷</span>
          <span class="desk-prop" title="لوحة ألوان">🎨</span>
          <span class="desk-prop" title="أوراق رسم">📄</span>
          <span class="desk-prop" title="أقلام ملونة">🖍️</span>
        </div>
        <div class="desk-caption">مرسم نور الخاص • أبدعي واحفظي أعمالك ✨</div>
      </div>
    `;
  }

  function setupHiDPICanvas(canvas) {
    if (!canvas) return null;
    if (canvas.width !== LOGICAL_W * DPR) {
      canvas.width = LOGICAL_W * DPR;
      canvas.height = LOGICAL_H * DPR;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    return ctx;
  }

  function getCanvasCoords(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * LOGICAL_W,
      y: ((clientY - rect.top) / rect.height) * LOGICAL_H
    };
  }

  function downloadDataUrl(dataUrl, filename) {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  /* ==================== Activity 1: Smooth Storybook Coloring Templates ==================== */
  function drawColoringOutline(ctx, w, h, tpl) {
    ctx.save();
    ctx.strokeStyle = '#3D2E36';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tpl === 'cat') {
      // Cute Basboosa Kitten Outline (each shape cleanly separated with beginPath)
      // Body
      ctx.beginPath();
      ctx.ellipse(w / 2, h * 0.66, 46, 38, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Fluffy Tail
      ctx.beginPath();
      ctx.moveTo(w / 2 + 44, h * 0.68);
      ctx.bezierCurveTo(w / 2 + 88, h * 0.56, w / 2 + 85, h * 0.34, w / 2 + 66, h * 0.36);
      ctx.bezierCurveTo(w / 2 + 54, h * 0.38, w / 2 + 62, h * 0.54, w / 2 + 42, h * 0.58);
      ctx.stroke();
      // Head
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.36, 42, 0, Math.PI * 2);
      ctx.stroke();
      // Left Ear
      ctx.beginPath();
      ctx.moveTo(w / 2 - 34, h * 0.24);
      ctx.lineTo(w / 2 - 24, h * 0.09);
      ctx.lineTo(w / 2 - 8, h * 0.20);
      ctx.closePath();
      ctx.stroke();
      // Right Ear
      ctx.beginPath();
      ctx.moveTo(w / 2 + 34, h * 0.24);
      ctx.lineTo(w / 2 + 24, h * 0.09);
      ctx.lineTo(w / 2 + 8, h * 0.20);
      ctx.closePath();
      ctx.stroke();
      // Eyes & Bell
      ctx.beginPath();
      ctx.arc(w / 2 - 15, h * 0.35, 4.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w / 2 + 15, h * 0.35, 4.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.52, 8.5, 0, Math.PI * 2);
      ctx.stroke();
      // Smile & Whiskers
      ctx.beginPath();
      ctx.moveTo(w / 2 - 8, h * 0.43);
      ctx.quadraticCurveTo(w / 2, h * 0.48, w / 2 + 8, h * 0.43);
      ctx.stroke();
    } else if (tpl === 'crown') {
      // Royal Queen Crown with Jewels
      ctx.beginPath();
      ctx.moveTo(w * 0.24, h * 0.68);
      ctx.lineTo(w * 0.19, h * 0.32);
      ctx.lineTo(w * 0.36, h * 0.48);
      ctx.lineTo(w * 0.50, h * 0.24);
      ctx.lineTo(w * 0.64, h * 0.48);
      ctx.lineTo(w * 0.81, h * 0.32);
      ctx.lineTo(w * 0.76, h * 0.68);
      ctx.closePath();
      ctx.stroke();
      // Crown Base Band
      ctx.beginPath();
      ctx.rect(w * 0.24, h * 0.68, w * 0.52, h * 0.08);
      ctx.stroke();
      // Top Pearls & Center Heart Jewel
      [[0.19, 0.27], [0.50, 0.19], [0.81, 0.27]].forEach(([rx, ry]) => {
        ctx.beginPath();
        ctx.arc(w * rx, h * ry, 7, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(w * 0.50, h * 0.54, 11, 0, Math.PI * 2);
      ctx.stroke();
    } else if (tpl === 'flower') {
      const cx = w / 2, cy = h * 0.42;
      // Stem & Leaves
      ctx.beginPath();
      ctx.moveTo(cx, cy + 56);
      ctx.lineTo(cx, h * 0.88);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx - 24, h * 0.74, 20, 10, -0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx + 24, h * 0.70, 20, 10, 0.4, 0, Math.PI * 2);
      ctx.stroke();
      // 8 Separate Petals
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.ellipse(cx + Math.cos(ang) * 40, cy + Math.sin(ang) * 40, 20, 13, ang, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Center Circle
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Cute Kawaii Cupcake
      ctx.beginPath();
      ctx.moveTo(w * 0.30, h * 0.54);
      ctx.lineTo(w * 0.36, h * 0.82);
      ctx.lineTo(w * 0.64, h * 0.82);
      ctx.lineTo(w * 0.70, h * 0.54);
      ctx.closePath();
      ctx.stroke();
      // Frosting Dome
      ctx.beginPath();
      ctx.arc(w * 0.50, h * 0.54, 64, Math.PI, 0);
      ctx.closePath();
      ctx.stroke();
      // Cherry on Top
      ctx.beginPath();
      ctx.arc(w * 0.50, h * 0.25, 13, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function redrawColoringCanvas() {
    const canvas = document.getElementById('studio-main-canvas');
    const ctx = setupHiDPICanvas(canvas);
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Paint dabs / fills
    coloringFills.forEach((fl) => {
      ctx.save();
      ctx.fillStyle = fl.color;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, fl.radius || 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Freehand brush strokes
    coloringStrokes.forEach((st) => {
      if (st.points.length < 1) return;
      ctx.save();
      ctx.strokeStyle = st.eraser ? '#FFFFFF' : st.color;
      ctx.lineWidth = st.size;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length; i++) {
        ctx.lineTo(st.points[i].x, st.points[i].y);
      }
      if (st.points.length === 1) {
        ctx.lineTo(st.points[0].x + 0.1, st.points[0].y + 0.1);
      }
      ctx.stroke();
      ctx.restore();
    });

    drawColoringOutline(ctx, LOGICAL_W, LOGICAL_H, coloringTemplate);
  }

  /* ==================== Activity 2: HiDPI Wallpaper Designer ==================== */
  function redrawWallpaperCanvas() {
    const canvas = document.getElementById('studio-main-canvas');
    const ctx = setupHiDPICanvas(canvas);
    if (!ctx) return;

    const bg = BG_PRESETS[wpBgIndex % BG_PRESETS.length];
    const grad = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
    grad.addColorStop(0, bg.c1);
    grad.addColorStop(1, bg.c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    ctx.strokeStyle = bg.dark ? 'rgba(255,255,255,0.32)' : 'rgba(255,143,171,0.45)';
    ctx.lineWidth = 3.5;
    ctx.strokeRect(14, 14, LOGICAL_W - 28, LOGICAL_H - 28);

    wpItems.forEach((it) => {
      ctx.font = `${it.size || 32}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(it.emoji, it.x, it.y);
    });

    if (wpText) {
      ctx.fillStyle = bg.dark ? '#FFF3B0' : '#D95D82';
      ctx.font = 'bold 25px -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(wpText, LOGICAL_W / 2, LOGICAL_H * 0.5);
    }
  }

  /* ==================== Activity 3: HiDPI Card Maker ==================== */
  function redrawCardCanvas() {
    const canvas = document.getElementById('studio-main-canvas');
    const ctx = setupHiDPICanvas(canvas);
    if (!ctx) return;

    const bg = BG_PRESETS[cardBgIndex % BG_PRESETS.length];
    const grad = ctx.createLinearGradient(0, 0, LOGICAL_W, LOGICAL_H);
    grad.addColorStop(0, bg.c1);
    grad.addColorStop(1, bg.c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillRect(22, 22, LOGICAL_W - 44, LOGICAL_H - 44);
    ctx.strokeStyle = '#FF9EBB';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(28, 28, LOGICAL_W - 56, LOGICAL_H - 56);

    cardStickers.forEach((st) => {
      ctx.font = '30px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.emoji, st.x, st.y);
    });

    ctx.fillStyle = '#D95D82';
    ctx.font = 'bold 20px -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cardTitle || 'تهنئة خاصة لنور 👑', LOGICAL_W / 2, LOGICAL_H * 0.43);

    ctx.fillStyle = '#5C4450';
    ctx.font = '600 14.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, sans-serif';
    ctx.fillText(cardSub || '', LOGICAL_W / 2, LOGICAL_H * 0.57);
  }

  /* ==================== Activity 4: HiDPI Flower Arranging ==================== */
  function redrawFlowersCanvas() {
    const canvas = document.getElementById('studio-main-canvas');
    const ctx = setupHiDPICanvas(canvas);
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
    grad.addColorStop(0, '#FFFDF9');
    grad.addColorStop(1, '#FFF0F5');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    const cx = LOGICAL_W / 2;
    const vaseTopY = LOGICAL_H * 0.62;

    bouquetFlowers.forEach((fl) => {
      ctx.save();
      ctx.strokeStyle = '#5EB57D';
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.moveTo(fl.x, fl.y + 8);
      ctx.quadraticCurveTo((fl.x + cx) / 2, vaseTopY - 10, cx, vaseTopY + 25);
      ctx.stroke();
      ctx.restore();
    });

    ctx.save();
    if (selectedVase === 'basket') {
      ctx.fillStyle = '#D4A373';
      ctx.beginPath();
      ctx.moveTo(cx - 48, vaseTopY);
      ctx.lineTo(cx + 48, vaseTopY);
      ctx.lineTo(cx + 36, vaseTopY + 75);
      ctx.lineTo(cx - 36, vaseTopY + 75);
      ctx.closePath();
      ctx.fill();
    } else if (selectedVase === 'pink_ceramic') {
      ctx.fillStyle = '#FF9EBB';
      ctx.beginPath();
      ctx.ellipse(cx, vaseTopY + 42, 42, 44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(cx - 24, vaseTopY - 6, 48, 22);
    } else {
      ctx.fillStyle = 'rgba(135, 206, 250, 0.42)';
      ctx.strokeStyle = '#7CC6FE';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(cx - 32, vaseTopY);
      ctx.lineTo(cx + 32, vaseTopY);
      ctx.lineTo(cx + 44, vaseTopY + 78);
      ctx.lineTo(cx - 44, vaseTopY + 78);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#FF8FAB';
    ctx.fillRect(cx - 34, vaseTopY + 12, 68, 8);
    ctx.restore();

    bouquetFlowers.forEach((fl) => {
      ctx.save();
      ctx.translate(fl.x, fl.y);
      const r = fl.size || 20;
      if (fl.type === 'tulip') {
        ctx.fillStyle = fl.color;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.85, 0, Math.PI);
        ctx.lineTo(-r * 0.85, -r * 0.8);
        ctx.lineTo(-r * 0.3, -r * 0.3);
        ctx.lineTo(0, -r * 0.9);
        ctx.lineTo(r * 0.3, -r * 0.3);
        ctx.lineTo(r * 0.85, -r * 0.8);
        ctx.closePath();
        ctx.fill();
      } else if (fl.type === 'daisy' || fl.type === 'sunflower') {
        ctx.fillStyle = fl.type === 'sunflower' ? '#FFD166' : fl.color;
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * (r * 0.55), Math.sin(a) * (r * 0.55), r * 0.42, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = fl.type === 'sunflower' ? '#6B4423' : '#FFE07D';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = fl.color;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.48, 0.4, Math.PI * 1.7);
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  /* ==================== Activity 5: HiDPI Design Corner ==================== */
  function redrawDesignCornerCanvas() {
    const canvas = document.getElementById('studio-main-canvas');
    const ctx = setupHiDPICanvas(canvas);
    if (!ctx) return;

    const w = LOGICAL_W, h = LOGICAL_H;
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(0, 0, w, h);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (designMode === 'notebook') {
      ctx.fillStyle = designPrimaryColor;
      ctx.fillRect(65, 22, w - 130, h - 44);
      ctx.fillStyle = '#FFFFFF';
      for (let y = 40; y < h - 35; y += 26) {
        ctx.beginPath();
        ctx.arc(72, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(96, 65, w - 178, h - 130);
      ctx.font = '42px sans-serif';
      ctx.fillText(designDecoEmoji, w / 2 + 8, h * 0.42);
      ctx.fillStyle = '#4A3540';
      ctx.font = 'bold 17px -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, sans-serif';
      ctx.fillText(designLabelText, w / 2 + 8, h * 0.62);
    } else if (designMode === 'sticker') {
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 108, 0, Math.PI * 2);
      ctx.fillStyle = designSecondaryColor;
      ctx.fill();
      ctx.lineWidth = 10;
      ctx.strokeStyle = designPrimaryColor;
      ctx.stroke();
      ctx.font = '64px sans-serif';
      ctx.fillText(designDecoEmoji, w / 2, h * 0.43);
      ctx.fillStyle = '#4A3540';
      ctx.font = 'bold 19px -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, sans-serif';
      ctx.fillText(designLabelText, w / 2, h * 0.67);
    } else if (designMode === 'nametag') {
      ctx.fillStyle = designSecondaryColor;
      ctx.fillRect(28, 60, w - 56, h - 120);
      ctx.strokeStyle = designPrimaryColor;
      ctx.lineWidth = 4.5;
      ctx.strokeRect(36, 68, w - 72, h - 136);
      ctx.font = '34px sans-serif';
      ctx.fillText(designDecoEmoji + ' 👑 ' + designDecoEmoji, w / 2, h * 0.40);
      ctx.fillStyle = '#4A3540';
      ctx.font = 'bold 23px -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, sans-serif';
      ctx.fillText(designLabelText, w / 2, h * 0.59);
    } else if (designMode === 'palette') {
      const swatches = [designPrimaryColor, designSecondaryColor, '#FFE5EC', '#F1E8FF', '#FFF5D6'];
      const swW = (w - 60) / swatches.length;
      swatches.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(30 + i * swW, 38, swW - 6, h - 105);
      });
      ctx.fillStyle = '#4A3540';
      ctx.font = 'bold 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, sans-serif';
      ctx.fillText('لوحة ألوان ' + designLabelText + ' ' + designDecoEmoji, w / 2, h - 30);
    } else {
      ctx.fillStyle = designSecondaryColor;
      ctx.fillRect(20, 20, w - 40, h * 0.62);
      ctx.fillStyle = '#F5E6D3';
      ctx.fillRect(20, h * 0.62, w - 40, h * 0.30);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(46, 42, 74, 68);
      ctx.fillStyle = designPrimaryColor;
      ctx.fillRect(145, h * 0.48, 125, 58);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(152, h * 0.45, 36, 18);
      ctx.beginPath();
      ctx.ellipse(w * 0.42, h * 0.78, 65, 22, 0, 0, Math.PI * 2);
      ctx.fillStyle = designPrimaryColor;
      ctx.fill();
      ctx.font = '28px sans-serif';
      ctx.fillText(designDecoEmoji, 83, 76);
      ctx.fillStyle = '#4A3540';
      ctx.font = 'bold 15px -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, sans-serif';
      ctx.fillText('غرفة أحلام ' + designLabelText, w / 2, h - 18);
    }
  }

  function redrawActiveStudioCanvas() {
    if (activeActivity === 'coloring') redrawColoringCanvas();
    else if (activeActivity === 'wallpaper') redrawWallpaperCanvas();
    else if (activeActivity === 'cards') redrawCardCanvas();
    else if (activeActivity === 'flowers') redrawFlowersCanvas();
    else if (activeActivity === 'design') redrawDesignCornerCanvas();
  }

  function renderActivityControls() {
    const box = document.getElementById('studio-subcontrols');
    if (!box) return;

    const paletteHTML = `
      <div class="studio-palette-row">
        ${STUDIO_COLORS.map((c) => `
          <button type="button" class="studio-swatch ${currentColor === c && coloringTool !== 'eraser' ? 'active' : ''}" data-scolor="${c}" style="background:${c};"></button>
        `).join('')}
      </div>
    `;

    if (activeActivity === 'coloring') {
      box.innerHTML = `
        <div class="subcontrol-row">
          <button type="button" class="mini-chip-btn ${coloringTemplate === 'cat' ? 'active' : ''}" data-ctpl="cat">🐱 بسبوسة</button>
          <button type="button" class="mini-chip-btn ${coloringTemplate === 'crown' ? 'active' : ''}" data-ctpl="crown">👑 تاج</button>
          <button type="button" class="mini-chip-btn ${coloringTemplate === 'flower' ? 'active' : ''}" data-ctpl="flower">🌸 زهرة</button>
          <button type="button" class="mini-chip-btn ${coloringTemplate === 'cupcake' ? 'active' : ''}" data-ctpl="cupcake">🧁 كب كيك</button>
        </div>
        ${paletteHTML}
        <div class="subcontrol-row">
          <button type="button" id="btn-st-brush" class="mini-chip-btn ${coloringTool === 'brush' ? 'active' : ''}">🖌️ فرشاة</button>
          <button type="button" id="btn-st-fill" class="mini-chip-btn ${coloringTool === 'fill' ? 'active' : ''}">🪣 تعبئة باللمس</button>
          <button type="button" id="btn-st-eraser" class="mini-chip-btn ${coloringTool === 'eraser' ? 'active' : ''}">🧽 ممحاة</button>
          <button type="button" id="btn-st-undo" class="mini-chip-btn">↩️ تراجع</button>
          <button type="button" id="btn-st-clear" class="mini-chip-btn">🗑️ مسح</button>
        </div>
      `;
    } else if (activeActivity === 'wallpaper') {
      box.innerHTML = `
        <div class="subcontrol-row">
          <button type="button" id="btn-wp-nextbg" class="mini-chip-btn">🌈 تغيير الخلفية</button>
          <button type="button" id="btn-wp-clear" class="mini-chip-btn">🗑️ مسح الملصقات</button>
        </div>
        <div class="subcontrol-row">
          <input type="text" id="input-wp-text" class="studio-text-input" value="${wpText}" placeholder="اكتبي نص الخلفية...">
        </div>
        <div class="studio-palette-row">
          ${STICKERS_LIST.map((em) => `<button type="button" class="mini-emoji-btn" data-wp-emoji="${em}">${em}</button>`).join('')}
        </div>
      `;
    } else if (activeActivity === 'cards') {
      box.innerHTML = `
        <div class="subcontrol-row">
          <button type="button" id="btn-card-nextbg" class="mini-chip-btn">🎨 لون البطاقة</button>
          <button type="button" id="btn-card-clear" class="mini-chip-btn">🗑️ مسح الزينة</button>
        </div>
        <div class="subcontrol-row">
          <input type="text" id="input-card-title" class="studio-text-input" value="${cardTitle}" placeholder="عنوان البطاقة...">
          <input type="text" id="input-card-sub" class="studio-text-input" value="${cardSub}" placeholder="نص التهنئة...">
        </div>
        <div class="studio-palette-row">
          ${STICKERS_LIST.map((em) => `<button type="button" class="mini-emoji-btn" data-card-emoji="${em}">${em}</button>`).join('')}
        </div>
      `;
    } else if (activeActivity === 'flowers') {
      box.innerHTML = `
        <div class="subcontrol-row">
          <button type="button" class="mini-chip-btn ${selectedFlowerType === 'rose' ? 'active' : ''}" data-ftype="rose">🌹 جوري</button>
          <button type="button" class="mini-chip-btn ${selectedFlowerType === 'tulip' ? 'active' : ''}" data-ftype="tulip">🌷 توليب</button>
          <button type="button" class="mini-chip-btn ${selectedFlowerType === 'daisy' ? 'active' : ''}" data-ftype="daisy">🌼 أقحوان</button>
          <button type="button" class="mini-chip-btn ${selectedFlowerType === 'sunflower' ? 'active' : ''}" data-ftype="sunflower">🌻 دوار الشمس</button>
        </div>
        ${paletteHTML}
        <div class="subcontrol-row">
          <button type="button" class="mini-chip-btn ${selectedVase === 'glass' ? 'active' : ''}" data-fvase="glass">🫙 مزهرية زجاجية</button>
          <button type="button" class="mini-chip-btn ${selectedVase === 'pink_ceramic' ? 'active' : ''}" data-fvase="pink_ceramic">🏺 مزهرية وردية</button>
          <button type="button" class="mini-chip-btn ${selectedVase === 'basket' ? 'active' : ''}" data-fvase="basket">🧺 سلة قش</button>
          <button type="button" id="btn-flower-reset" class="mini-chip-btn">🔄 باقة جديدة</button>
        </div>
        <div class="studio-hint-small">اضغطي في أي مكان أعلى المزهرية لإضافة زهرة جديدة 💐</div>
      `;
    } else {
      box.innerHTML = `
        <div class="subcontrol-row">
          <button type="button" class="mini-chip-btn ${designMode === 'notebook' ? 'active' : ''}" data-dmode="notebook">📓 غلاف دفتر</button>
          <button type="button" class="mini-chip-btn ${designMode === 'sticker' ? 'active' : ''}" data-dmode="sticker">🎀 ملصق</button>
          <button type="button" class="mini-chip-btn ${designMode === 'nametag' ? 'active' : ''}" data-dmode="nametag">🏷️ بطاقة اسم</button>
          <button type="button" class="mini-chip-btn ${designMode === 'palette' ? 'active' : ''}" data-dmode="palette">🎨 لوحة ألوان</button>
          <button type="button" class="mini-chip-btn ${designMode === 'roomboard' ? 'active' : ''}" data-dmode="roomboard">🛏️ تنسيق غرفة</button>
        </div>
        ${paletteHTML}
        <div class="subcontrol-row">
          <input type="text" id="input-design-label" class="studio-text-input" value="${designLabelText}" placeholder="اكتبي الاسم أو العبارة...">
          ${['🌸', '👑', '🐱', '💖', '⭐'].map((em) => `<button type="button" class="mini-emoji-btn" data-demoji="${em}">${em}</button>`).join('')}
        </div>
      `;
    }

    bindSubControlEvents();
  }

  function bindSubControlEvents() {
    document.querySelectorAll('[data-scolor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentColor = btn.dataset.scolor;
        selectedFlowerColor = currentColor;
        designPrimaryColor = currentColor;
        if (coloringTool === 'eraser') coloringTool = 'brush';
        renderActivityControls();
        redrawActiveStudioCanvas();
      });
    });

    document.querySelectorAll('[data-ctpl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        coloringTemplate = btn.dataset.ctpl;
        coloringStrokes = [];
        coloringFills = [];
        renderActivityControls();
        redrawColoringCanvas();
      });
    });

    const brushBtn = document.getElementById('btn-st-brush');
    if (brushBtn) brushBtn.addEventListener('click', () => { coloringTool = 'brush'; renderActivityControls(); });
    const fillBtn = document.getElementById('btn-st-fill');
    if (fillBtn) fillBtn.addEventListener('click', () => { coloringTool = 'fill'; renderActivityControls(); });
    const eraserBtn = document.getElementById('btn-st-eraser');
    if (eraserBtn) eraserBtn.addEventListener('click', () => { coloringTool = 'eraser'; renderActivityControls(); });

    const undoBtn = document.getElementById('btn-st-undo');
    if (undoBtn) {
      undoBtn.addEventListener('click', () => {
        if (coloringStrokes.length > 0) coloringStrokes.pop();
        else coloringFills.pop();
        redrawColoringCanvas();
      });
    }

    const clearBtn = document.getElementById('btn-st-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        coloringStrokes = [];
        coloringFills = [];
        redrawColoringCanvas();
      });
    }

    const wpNextBg = document.getElementById('btn-wp-nextbg');
    if (wpNextBg) wpNextBg.addEventListener('click', () => { wpBgIndex++; redrawWallpaperCanvas(); });
    const wpClear = document.getElementById('btn-wp-clear');
    if (wpClear) wpClear.addEventListener('click', () => { wpItems = []; redrawWallpaperCanvas(); });
    const wpInput = document.getElementById('input-wp-text');
    if (wpInput) wpInput.addEventListener('input', () => { wpText = wpInput.value; redrawWallpaperCanvas(); });
    document.querySelectorAll('[data-wp-emoji]').forEach((btn) => {
      btn.addEventListener('click', () => {
        wpItems.push({ emoji: btn.dataset.wpEmoji, x: 60 + Math.random() * 200, y: 45 + Math.random() * 190, size: 32 });
        redrawWallpaperCanvas();
      });
    });

    const cardNextBg = document.getElementById('btn-card-nextbg');
    if (cardNextBg) cardNextBg.addEventListener('click', () => { cardBgIndex++; redrawCardCanvas(); });
    const cardClear = document.getElementById('btn-card-clear');
    if (cardClear) cardClear.addEventListener('click', () => { cardStickers = []; redrawCardCanvas(); });
    const cardTitleIn = document.getElementById('input-card-title');
    if (cardTitleIn) cardTitleIn.addEventListener('input', () => { cardTitle = cardTitleIn.value; redrawCardCanvas(); });
    const cardSubIn = document.getElementById('input-card-sub');
    if (cardSubIn) cardSubIn.addEventListener('input', () => { cardSub = cardSubIn.value; redrawCardCanvas(); });
    document.querySelectorAll('[data-card-emoji]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cardStickers.push({ emoji: btn.dataset.cardEmoji, x: 55 + Math.random() * 210, y: 50 + Math.random() * 180 });
        redrawCardCanvas();
      });
    });

    document.querySelectorAll('[data-ftype]').forEach((btn) => {
      btn.addEventListener('click', () => { selectedFlowerType = btn.dataset.ftype; renderActivityControls(); });
    });
    document.querySelectorAll('[data-fvase]').forEach((btn) => {
      btn.addEventListener('click', () => { selectedVase = btn.dataset.fvase; renderActivityControls(); redrawFlowersCanvas(); });
    });
    const flowerReset = document.getElementById('btn-flower-reset');
    if (flowerReset) flowerReset.addEventListener('click', () => { bouquetFlowers = []; redrawFlowersCanvas(); });

    document.querySelectorAll('[data-dmode]').forEach((btn) => {
      btn.addEventListener('click', () => { designMode = btn.dataset.dmode; renderActivityControls(); redrawDesignCornerCanvas(); });
    });
    const designLabelIn = document.getElementById('input-design-label');
    if (designLabelIn) designLabelIn.addEventListener('input', () => { designLabelText = designLabelIn.value; redrawDesignCornerCanvas(); });
    document.querySelectorAll('[data-demoji]').forEach((btn) => {
      btn.addEventListener('click', () => { designDecoEmoji = btn.dataset.demoji; redrawDesignCornerCanvas(); });
    });
  }

  function bindStudioCanvasEvents() {
    const canvas = document.getElementById('studio-main-canvas');
    if (!canvas) return;

    const startDraw = (clientX, clientY) => {
      const pt = getCanvasCoords(canvas, clientX, clientY);
      if (activeActivity === 'coloring') {
        if (coloringTool === 'fill') {
          coloringFills.push({ x: pt.x, y: pt.y, color: currentColor, radius: 26 });
          redrawColoringCanvas();
          return;
        }
        activeStroke = {
          color: currentColor,
          size: coloringTool === 'eraser' ? 18 : brushSize,
          eraser: coloringTool === 'eraser',
          points: [pt]
        };
        coloringStrokes.push(activeStroke);
        redrawColoringCanvas();
      } else if (activeActivity === 'flowers') {
        if (pt.y < LOGICAL_H * 0.64) {
          bouquetFlowers.push({ type: selectedFlowerType, color: selectedFlowerColor, x: pt.x, y: pt.y, size: 20 });
          redrawFlowersCanvas();
        }
      } else if (activeActivity === 'wallpaper' && wpItems.length > 0) {
        selectedCanvasItemIdx = wpItems.length - 1;
        wpItems[selectedCanvasItemIdx].x = pt.x;
        wpItems[selectedCanvasItemIdx].y = pt.y;
        redrawWallpaperCanvas();
      } else if (activeActivity === 'cards' && cardStickers.length > 0) {
        cardStickers[cardStickers.length - 1].x = pt.x;
        cardStickers[cardStickers.length - 1].y = pt.y;
        redrawCardCanvas();
      }
    };

    const moveDraw = (clientX, clientY) => {
      const pt = getCanvasCoords(canvas, clientX, clientY);
      if (activeActivity === 'coloring' && activeStroke) {
        activeStroke.points.push(pt);
        redrawColoringCanvas();
      } else if (activeActivity === 'wallpaper' && selectedCanvasItemIdx >= 0 && wpItems[selectedCanvasItemIdx]) {
        wpItems[selectedCanvasItemIdx].x = pt.x;
        wpItems[selectedCanvasItemIdx].y = pt.y;
        redrawWallpaperCanvas();
      }
    };

    const endDraw = () => {
      activeStroke = null;
      selectedCanvasItemIdx = -1;
    };

    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (e.touches[0]) startDraw(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (e.touches[0]) moveDraw(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    canvas.addEventListener('touchend', endDraw);
    canvas.addEventListener('mousedown', (e) => startDraw(e.clientX, e.clientY));
    canvas.addEventListener('mousemove', (e) => { if (e.buttons === 1) moveDraw(e.clientX, e.clientY); });
    canvas.addEventListener('mouseup', endDraw);
  }

  async function refreshMyCreationsGallery() {
    const grid = document.getElementById('studio-creations-grid');
    const badge = document.getElementById('creations-count-badge');
    if (!grid) return;

    let items = [];
    try { items = await getAllCreationsFromDB(); } catch (e) {}
    if (badge) badge.textContent = String(items.length);

    if (items.length === 0) {
      grid.innerHTML = `<div class="empty-album-box">معرض أعمالي فارغ حاليًا 🎨<br>ارسمي أو صممي أي عمل واضغطي <strong>حفظ في أعمالي</strong>!</div>`;
      return;
    }

    grid.innerHTML = items.map((item) => `
      <div class="creation-card">
        <img src="${item.dataUrl}" alt="${item.title}">
        <div class="creation-title">${item.title}</div>
        <div class="look-actions-row">
          <button type="button" class="btn-wear-look" data-dl-creation="${item.id}">تنزيل ⬇️</button>
          <button type="button" class="btn-del-look" data-del-creation="${item.id}">✕</button>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('[data-dl-creation]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = items.find((i) => i.id === btn.dataset.dlCreation);
        if (found) {
          downloadDataUrl(found.dataUrl, found.id + '.png');
          if (window.NooryApp) window.NooryApp.showToast('تم تنزيل العمل إلى هاتفك 📱✨');
        }
      });
    });

    grid.querySelectorAll('[data-del-creation]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await deleteCreationFromDB(btn.dataset.delCreation);
        refreshMyCreationsGallery();
      });
    });
  }

  function initStudio() {
    renderNoorAtDesk();
    if (window.NoorCharacter && window.NoorCharacter.onChange) {
      window.NoorCharacter.onChange(renderNoorAtDesk);
    }

    const tabs = document.querySelectorAll('#studio-activity-tabs .studio-tab');
    const workspace = document.getElementById('studio-workspace-view');
    const galleryView = document.getElementById('studio-creations-view');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const act = tab.dataset.activity;
        tabs.forEach((t) => t.classList.toggle('active', t.dataset.activity === act));
        if (act === 'creations') {
          if (workspace) workspace.classList.add('hidden');
          if (galleryView) galleryView.classList.remove('hidden');
          refreshMyCreationsGallery();
        } else {
          activeActivity = act;
          if (galleryView) galleryView.classList.add('hidden');
          if (workspace) workspace.classList.remove('hidden');
          renderActivityControls();
          redrawActiveStudioCanvas();
        }
      });
    });

    const openCreationsTopBtn = document.getElementById('btn-open-mycreations');
    if (openCreationsTopBtn) {
      openCreationsTopBtn.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.toggle('active', t.dataset.activity === 'creations'));
        if (workspace) workspace.classList.add('hidden');
        if (galleryView) galleryView.classList.remove('hidden');
        refreshMyCreationsGallery();
      });
    }

    const saveCreationBtn = document.getElementById('btn-save-studio-creation');
    if (saveCreationBtn) {
      saveCreationBtn.addEventListener('click', async () => {
        const canvas = document.getElementById('studio-main-canvas');
        if (!canvas) return;
        const names = {
          coloring: 'لوحة تلوين',
          wallpaper: 'خلفية هاتف',
          cards: 'بطاقة تهنئة',
          flowers: 'باقة زهور',
          design: 'تصميم خاص'
        };
        const record = {
          id: 'art_' + Date.now(),
          title: (names[activeActivity] || 'عمل فني') + ' ✨',
          dataUrl: canvas.toDataURL('image/png'),
          createdAt: Date.now()
        };
        try {
          await saveCreationToDB(record);
          await refreshMyCreationsGallery();
          if (window.NooryApp) window.NooryApp.showToast('تم حفظ عملك في معرض أعمالي 🎨💖');
        } catch (e) {
          if (window.NooryApp) window.NooryApp.showToast('تعذر الحفظ المحلي');
        }
      });
    }

    const downloadNowBtn = document.getElementById('btn-download-studio-now');
    if (downloadNowBtn) {
      downloadNowBtn.addEventListener('click', () => {
        const canvas = document.getElementById('studio-main-canvas');
        if (!canvas) return;
        downloadDataUrl(canvas.toDataURL('image/png'), 'NOORY_Studio_' + Date.now() + '.png');
        if (window.NooryApp) window.NooryApp.showToast('تم تنزيل التصميم على هاتفك ⬇️📱');
      });
    }

    bindStudioCanvasEvents();
    renderActivityControls();
    redrawActiveStudioCanvas();
    refreshMyCreationsGallery();
  }

  window.NooryStudio = { init: initStudio };
})();
