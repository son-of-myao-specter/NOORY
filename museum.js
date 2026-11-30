(function () {
  'use strict';

  const DB_NAME = 'NooryMuseumDB';
  const DB_VERSION = 1;
  const STORE_NAME = 'memories';
  const SEED_FLAG_KEY = 'noory_museum_seeded_v1';

  const ALBUM_LABELS = {
    childhood: '🧸 صندوق الطفولة',
    moments: '📸 لحظاتي',
    favorites: '🌸 أشياء أحبها',
    likeme: '🎀 تفاصيل تشبهني'
  };

  let dbInstance = null;
  let allMemories = [];
  let activeAlbum = 'all';
  let selectedEmoji = '🌸';
  let pendingImageDataUrl = null;
  let currentlyViewedMemory = null;

  function openDatabase() {
    return new Promise((resolve, reject) => {
      if (dbInstance) {
        resolve(dbInstance);
        return;
      }
      if (!window.indexedDB) {
        reject(new Error('IndexedDB not supported'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('album', 'album', { unique: false });
          store.createIndex('createdAt', 'createdAt', { unique: false });
        }
      };
      req.onsuccess = (e) => {
        dbInstance = e.target.result;
        resolve(dbInstance);
      };
      req.onerror = (e) => reject(e.target.error);
    });
  }

  function dbGetAll() {
    return openDatabase().then((db) => {
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => {
          const items = req.result || [];
          items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          resolve(items);
        };
        req.onerror = () => reject(req.error);
      });
    });
  }

  function dbPut(record) {
    return openDatabase().then((db) => {
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.put(record);
        req.onsuccess = () => resolve(record);
        req.onerror = () => reject(req.error);
      });
    });
  }

  function dbDelete(id) {
    return openDatabase().then((db) => {
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.delete(id);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    });
  }

  async function seedStarterCardsIfNeeded() {
    if (localStorage.getItem(SEED_FLAG_KEY)) return;
    const existing = await dbGetAll();
    if (existing.length > 0) {
      localStorage.setItem(SEED_FLAG_KEY, '1');
      return;
    }

    const starters = [
      {
        id: 'seed_cat_1',
        album: 'favorites',
        title: 'القطط البيضاء اللطيفة',
        description: 'بسبوسة وكل القطط المنفوشة ذات الطوق الوردي والجرس الصغير 🐾',
        emoji: '🐱',
        imageData: null,
        createdAt: Date.now() - 3000
      },
      {
        id: 'seed_pastel_2',
        album: 'likeme',
        title: 'الألوان الهادئة والتفاصيل الناعمة',
        description: 'الوردي الهادئ، البنفسجي الحالم، والأجواء المريحة بعد يوم طويل ✨',
        emoji: '🌸',
        imageData: null,
        createdAt: Date.now() - 2000
      },
      {
        id: 'seed_grad_3',
        album: 'moments',
        title: 'إنجاز انتهاء الاختبارات',
        description: 'بداية أجمل إجازة بعد التعب والاجتهاد.. كل الفخر بك يا بطلة 👑',
        emoji: '👑',
        imageData: null,
        createdAt: Date.now() - 1000
      }
    ];

    for (const item of starters) {
      await dbPut(item);
    }
    localStorage.setItem(SEED_FLAG_KEY, '1');
  }

  function compressImageFile(file, maxDimension, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > maxDimension || h > maxDimension) {
            if (w > h) {
              h = Math.round((h * maxDimension) / w);
              w = maxDimension;
            } else {
              w = Math.round((w * maxDimension) / h);
              h = maxDimension;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(compressedDataUrl);
        };
        img.onerror = () => reject(new Error('Invalid image file'));
        img.src = ev.target.result;
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  }

  function formatDateArabic(timestamp) {
    try {
      return new Date(timestamp).toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (e) {
      return '';
    }
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  async function refreshMuseumGrid() {
    try {
      allMemories = await dbGetAll();
    } catch (e) {
      allMemories = [];
    }

    const countEl = document.getElementById('museum-total-count');
    if (countEl) {
      countEl.textContent = allMemories.length + ' ذكرى';
    }

    const filtered = activeAlbum === 'all'
      ? allMemories
      : allMemories.filter((m) => m.album === activeAlbum);

    const grid = document.getElementById('museum-memories-grid');
    if (!grid) return;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-album-box">
          لا توجد ذكريات في هذا الألبوم بعد 💜<br>
          اضغطي على <strong>+ أضيفي ذكرى</strong> في الأعلى لحفظ أول صورة أو بطاقة لكِ!
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map((mem) => {
      const mediaHTML = mem.imageData
        ? `<img src="${mem.imageData}" alt="${escapeHTML(mem.title || 'ذكرى نور')}" loading="lazy">`
        : `<span class="polaroid-emoji-art">${mem.emoji || '🌸'}</span>`;

      const titleText = mem.title || ALBUM_LABELS[mem.album] || 'ذكرى جميلة';
      const descText = mem.description || 'لحظة محفوظة في عالم نور ✨';

      return `
        <article class="memory-polaroid" data-memory-id="${mem.id}">
          <div class="polaroid-frame">${mediaHTML}</div>
          <span class="polaroid-tag">${ALBUM_LABELS[mem.album] || 'ذكرى'}</span>
          <h4 class="polaroid-title">${escapeHTML(titleText)}</h4>
          <p class="polaroid-desc">${escapeHTML(descText)}</p>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.memory-polaroid').forEach((card) => {
      card.addEventListener('click', () => {
        const found = allMemories.find((m) => m.id === card.dataset.memoryId);
        if (found) openMemoryViewer(found);
      });
    });
  }

  function openAddMemoryModal(existingMemory) {
    const modal = document.getElementById('modal-memory-form');
    const titleHeader = document.getElementById('memory-form-title');
    const editIdInput = document.getElementById('memory-edit-id');
    const albumSelect = document.getElementById('memory-album-select');
    const titleInput = document.getElementById('memory-title-input');
    const descInput = document.getElementById('memory-desc-input');
    const previewImg = document.getElementById('memory-photo-preview');
    const placeholder = document.getElementById('memory-photo-placeholder');
    const fileInput = document.getElementById('memory-photo-input');

    if (fileInput) fileInput.value = '';

    if (existingMemory) {
      titleHeader.textContent = 'تعديل الذكرى';
      editIdInput.value = existingMemory.id;
      albumSelect.value = existingMemory.album || 'moments';
      titleInput.value = existingMemory.title || '';
      descInput.value = existingMemory.description || '';
      selectedEmoji = existingMemory.emoji || '🌸';
      pendingImageDataUrl = existingMemory.imageData || null;

      if (pendingImageDataUrl) {
        previewImg.src = pendingImageDataUrl;
        previewImg.classList.remove('hidden');
        placeholder.classList.add('hidden');
      } else {
        previewImg.classList.add('hidden');
        placeholder.classList.remove('hidden');
      }
    } else {
      titleHeader.textContent = 'أضيفي ذكرى جديدة';
      editIdInput.value = '';
      albumSelect.value = activeAlbum !== 'all' ? activeAlbum : 'moments';
      titleInput.value = '';
      descInput.value = '';
      selectedEmoji = '🌸';
      pendingImageDataUrl = null;
      previewImg.classList.add('hidden');
      placeholder.classList.remove('hidden');
    }

    document.querySelectorAll('#memory-emoji-chips .emoji-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.emoji === selectedEmoji);
    });

    modal.classList.add('open');
  }

  function closeAddMemoryModal() {
    const modal = document.getElementById('modal-memory-form');
    if (modal) modal.classList.remove('open');
  }

  function openMemoryViewer(memory) {
    currentlyViewedMemory = memory;
    const modal = document.getElementById('modal-memory-viewer');
    const badge = document.getElementById('viewer-album-badge');
    const mediaBox = document.getElementById('viewer-media-container');
    const titleEl = document.getElementById('viewer-memory-title');
    const descEl = document.getElementById('viewer-memory-desc');
    const dateEl = document.getElementById('viewer-memory-date');

    badge.textContent = ALBUM_LABELS[memory.album] || '📸 ذكرى';
    if (memory.imageData) {
      mediaBox.innerHTML = `<img src="${memory.imageData}" alt="${escapeHTML(memory.title || 'صورة')}">`;
    } else {
      mediaBox.innerHTML = `<div class="viewer-big-emoji">${memory.emoji || '🌸'}</div>`;
    }

    titleEl.textContent = memory.title || ALBUM_LABELS[memory.album] || 'ذكرى جميلة';
    descEl.textContent = memory.description || 'لحظة خاصة محفوظة في متحف نور 💜';
    dateEl.textContent = memory.createdAt ? 'تاريخ الحفظ: ' + formatDateArabic(memory.createdAt) : '';

    modal.classList.add('open');
  }

  function closeMemoryViewer() {
    const modal = document.getElementById('modal-memory-viewer');
    if (modal) modal.classList.remove('open');
    currentlyViewedMemory = null;
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    const editId = document.getElementById('memory-edit-id').value;
    const album = document.getElementById('memory-album-select').value;
    const title = document.getElementById('memory-title-input').value.trim();
    const description = document.getElementById('memory-desc-input').value.trim();

    if (!pendingImageDataUrl && !title && !description) {
      if (window.NooryApp) window.NooryApp.showToast('اختاري صورة أو اكتبي وصفًا قصيرًا للذكرى 💜');
      return;
    }

    const existing = editId ? allMemories.find((m) => m.id === editId) : null;
    const record = {
      id: editId || ('mem_' + Date.now()),
      album,
      title,
      description,
      emoji: selectedEmoji,
      imageData: pendingImageDataUrl,
      createdAt: existing ? existing.createdAt : Date.now()
    };

    try {
      await dbPut(record);
      closeAddMemoryModal();
      await refreshMuseumGrid();
      if (window.NooryApp) window.NooryApp.showToast('تم حفظ الذكرى بأمان على جهازك 💜');
    } catch (err) {
      if (window.NooryApp) window.NooryApp.showToast('تعذر الحفظ، تأكدي من توفر مساحة على الهاتف');
    }
  }

  async function exportBackupJSON() {
    try {
      const items = await dbGetAll();
      if (items.length === 0) {
        if (window.NooryApp) window.NooryApp.showToast('لا توجد ذكريات لتصديرها بعد');
        return;
      }
      const payload = {
        app: 'NOORY',
        exportedAt: new Date().toISOString(),
        memories: items
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'NOORY_Memories_Backup.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      if (window.NooryApp) window.NooryApp.showToast('تم تنزيل ملف النسخة الاحتياطية 💾');
    } catch (e) {
      if (window.NooryApp) window.NooryApp.showToast('حدث خطأ أثناء إنشاء النسخة الاحتياطية');
    }
  }

  async function importBackupJSON(file) {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : (parsed.memories || []);
      if (!Array.isArray(list) || list.length === 0) {
        if (window.NooryApp) window.NooryApp.showToast('ملف النسخة الاحتياطية فارغ أو غير صالح');
        return;
      }
      for (const item of list) {
        if (item && item.id) {
          await dbPut(item);
        }
      }
      await refreshMuseumGrid();
      if (window.NooryApp) window.NooryApp.showToast('تمت استعادة ' + list.length + ' ذكرى بنجاح 🎉');
    } catch (e) {
      if (window.NooryApp) window.NooryApp.showToast('تعذر قراءة ملف النسخة الاحتياطية');
    }
  }

  async function initMuseum() {
    try {
      await openDatabase();
      await seedStarterCardsIfNeeded();
      await refreshMuseumGrid();
    } catch (e) {}

    document.querySelectorAll('#museum-album-tabs .album-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeAlbum = tab.dataset.album;
        document.querySelectorAll('#museum-album-tabs .album-tab').forEach((t) => {
          t.classList.toggle('active', t.dataset.album === activeAlbum);
        });
        refreshMuseumGrid();
      });
    });

    const addBtn = document.getElementById('btn-add-memory');
    if (addBtn) addBtn.addEventListener('click', () => openAddMemoryModal(null));

    const closeFormBtn = document.getElementById('btn-close-memory-form');
    if (closeFormBtn) closeFormBtn.addEventListener('click', closeAddMemoryModal);

    const photoInput = document.getElementById('memory-photo-input');
    if (photoInput) {
      photoInput.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          pendingImageDataUrl = await compressImageFile(file, 1080, 0.82);
          const previewImg = document.getElementById('memory-photo-preview');
          const placeholder = document.getElementById('memory-photo-placeholder');
          previewImg.src = pendingImageDataUrl;
          previewImg.classList.remove('hidden');
          placeholder.classList.add('hidden');
        } catch (err) {
          if (window.NooryApp) window.NooryApp.showToast('تعذر تحميل الصورة، جربي صورة أخرى');
        }
      });
    }

    document.querySelectorAll('#memory-emoji-chips .emoji-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        selectedEmoji = chip.dataset.emoji;
        document.querySelectorAll('#memory-emoji-chips .emoji-chip').forEach((c) => {
          c.classList.toggle('active', c.dataset.emoji === selectedEmoji);
        });
      });
    });

    const form = document.getElementById('form-memory');
    if (form) form.addEventListener('submit', handleFormSubmit);

    const closeViewerBtn = document.getElementById('btn-close-memory-viewer');
    if (closeViewerBtn) closeViewerBtn.addEventListener('click', closeMemoryViewer);

    const editViewerBtn = document.getElementById('btn-viewer-edit');
    if (editViewerBtn) {
      editViewerBtn.addEventListener('click', () => {
        if (!currentlyViewedMemory) return;
        const memToEdit = currentlyViewedMemory;
        closeMemoryViewer();
        openAddMemoryModal(memToEdit);
      });
    }

    const delViewerBtn = document.getElementById('btn-viewer-delete');
    if (delViewerBtn) {
      delViewerBtn.addEventListener('click', async () => {
        if (!currentlyViewedMemory) return;
        const ok = window.confirm('هل أنتِ متأكدة من حذف هذه الذكرى؟');
        if (!ok) return;
        await dbDelete(currentlyViewedMemory.id);
        closeMemoryViewer();
        await refreshMuseumGrid();
        if (window.NooryApp) window.NooryApp.showToast('تم حذف الذكرى');
      });
    }

    const exportBtn = document.getElementById('btn-export-memories');
    if (exportBtn) exportBtn.addEventListener('click', exportBackupJSON);

    const importInput = document.getElementById('input-import-memories');
    if (importInput) {
      importInput.addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (f) importBackupJSON(f);
        e.target.value = '';
      });
    }
  }

  window.NoorMuseum = {
    init: initMuseum,
    refresh: refreshMuseumGrid
  };
})();
