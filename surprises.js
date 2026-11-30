/* ==========================================================================
   ملف المفاجآت الخاص بتطبيق NOORY (surprises.js)
   ==========================================================================
   طريقة إضافة مفاجآت أو أفلام أو رسائل جديدة من هاتفك Android بسهولة:
   1. افتح هذا الملف (surprises.js) في مستودع NOORY على GitHub واضغط أيقونة القلم (Edit).
   2. انسخ أي كتلة بين القوسين { ... }, وألصقها داخل قائمة NOORY_SURPRISES_DATA.
   3. أعطها رقم id جديد (مثل: "my_movie_1") واكتب العنوان والنص.
   4. اضغط (Commit changes) في الأعلى وسيصل التحديث إلى تطبيق نور تلقائيًا!

   أنواع المفاجآت المدعومة في خانة (category):
   - "message"   : رسالة تشجيعية 💌
   - "movie"     : ترشيح فيلم أو مسلسل 🎬
   - "fact"      : معلومة وحقيقة ممتعة 💡
   - "activity"  : اقتراح نشاط ممتع 🌸
   - "wallpaper" : خلفية لطيفة للهاتف 📱 (تُنشأ كصورة جاهزة للتنزيل!)
   - "sticker"   : ملصق لطيف 🎀 (يُنشأ كملصق جاهز للحفظ!)
   - "drawing"   : فكرة للرسم 🎨
   - "challenge" : تحدي بسيط وممتع ⭐
   - "special"   : مفاجأة خاصة 👑
   ========================================================================== */

const NOORY_SURPRISES_DATA = [
  {
    id: 'msg_1',
    category: 'message',
    title: 'فخورون بكِ يا بطلة! 👑',
    body: 'انتهاء الاختبارات ليس مجرد إجازة، بل هو تتويج لتعبك وصبرك واجتهادك. استمتعي بكل لحظة راحة فأنتِ تستحقينها بجدارة يا نور ✨',
    note: 'رسالة خاصة بمناسبة التخرج من الاختبارات 💌'
  },
  {
    id: 'msg_2',
    category: 'message',
    title: 'ابتسامتك تضيء المكان 🌸',
    body: 'تذكري دائمًا أنكِ قادرة على تحقيق أي حلم تضعينه في بالك، وأن خطواتك الصغيرة اليوم تصنع مستقبلك الجميل غدًا 💕',
    note: 'جرعة طاقة إيجابية ليومك ☀️'
  },
  {
    id: 'special_1',
    category: 'special',
    title: 'تذكرة دلع ملكية مفتوحة 🎟️👑',
    body: 'هذه البطاقة تمنحكِ الحق في اختيار مشروبك المفضل أو وجبتك المفضلة للاحتفال بانتهاء الاختبارات دون أي نقاش! ☺️',
    note: 'صالحة للاستخدام الفوري بأمر ملكي ✨'
  },
  {
    id: 'movie_1',
    category: 'movie',
    title: 'سهرة فيلم دافئ وممتع 🎬🍿',
    body: 'جهّزي الفشار ومشروبك المفضل، واختاري فيلم أنيميشن أو كوميديا خفيفة تضحكك وتفصلك عن أجواء الدراسة تمامًا.',
    note: 'يمكنك إضافة أسماء أفلامك ومسلسلاتك المفضلة هنا في ملف surprises.js!'
  },
  {
    id: 'movie_2',
    category: 'movie',
    title: 'مسلسل قصير لليالي الإجازة 📺✨',
    body: 'اختاري مسلسلًا من 8 حلقات مليئًا بالمغامرات اللطيفة والقصص الملهمة لتستمتعي بمتابعته على مهل في الإجازة.',
    note: 'ترشيح سهرة هادئة 🌙'
  },
  {
    id: 'fact_1',
    category: 'fact',
    title: 'حقيقة لطيفة عن القطط 🐱💡',
    body: 'هل تعلمين أن القطط عندما تغمض عينيها ببطء وهي تنظر إليكِ، فهذه طريقتها الخاصة لقول "أنا أحبكِ وأشعر بالأمان معكِ"؟ تمامًا مثل بسبوسة!',
    note: 'معلومة ممتعة من عالم بسبوسة 🐾'
  },
  {
    id: 'fact_2',
    category: 'fact',
    title: 'سر السعادة في الألوان الهادئة 🎨',
    body: 'تشير دراسات علم النفس البصري إلى أن درجات الوردي الفاتح والأزرق السماوي تساعد الدماغ على الاسترخاء وتخفيف التوتر بعد فترات التركيز الطويلة.',
    note: 'لهذا صُمم عالم NOORY بهذه الألوان 🌸'
  },
  {
    id: 'activity_1',
    category: 'activity',
    title: 'جلسة عناية واسترخاء مسائية 🕯️🌸',
    body: 'ضعي قناعًا مرطبًا، شغّلي إضاءة غرفتك الدافئة، واستمتعي بكوب شاي أو مشروب دافئ بعيدًا عن أي كتب أو مذاكرة.',
    note: 'اقتراح نشاط مريح للإجازة ✨'
  },
  {
    id: 'activity_2',
    category: 'activity',
    title: 'التقطي صورة جميلة اليوم 📸🌷',
    body: 'التقطي صورة لشيء بسيط أسعدك اليوم—كوب قهوة، سماء الغروب، أو إطلالتك—واحفظيها في بيت الذكريات داخل التطبيق!',
    note: 'ذكريات صغيرة تصنع ألبومًا لا يُنسى 💜'
  },
  {
    id: 'wallpaper_1',
    category: 'wallpaper',
    title: 'خلفية NOORY الوردية لهاتفك 📱🌸',
    body: 'خلفية مصممة خصيصًا لشاشة هاتفك iPhone بألوان هادئة ونجوم لطيفة وشعار NOORY.',
    note: 'اضغطي زر الحفظ بالأسفل لتنزيلها مباشرة على هاتفك!',
    wallpaperTheme: 'pink_stars'
  },
  {
    id: 'wallpaper_2',
    category: 'wallpaper',
    title: 'خلفية سماء الليل وبسبوسة 🌙🐱',
    body: 'خلفية ليلية حالمة مع قمر ذهبي ونجوم متلألئة لتزيين شاشة القفل في هاتفك.',
    note: 'اضغطي زر الحفظ بالأسفل لتنزيلها بدقة عالية!',
    wallpaperTheme: 'dreamy_night'
  },
  {
    id: 'sticker_1',
    category: 'sticker',
    title: 'ملصق التاج الذهبي للملكة 👑✨',
    body: 'ملصق لطيف بعبارة "ملكة الإجازة" يمكنك حفظه ومشاركته في المحادثات!',
    note: 'اضغطي حفظ لحفظ الملصق في ألبوم الصور 📱',
    stickerTheme: 'queen_crown'
  },
  {
    id: 'drawing_1',
    category: 'drawing',
    title: 'فكرة رسمة اليوم 🎨🖌️',
    body: 'ارسمي فنجان قهوة يخرج منه بخار على شكل قلوب ونجوم، ولونيه بدرجات الوردي والبنفسجي في بيت الإبداع!',
    note: 'تحدي الرسم السريع 🌸'
  },
  {
    id: 'challenge_1',
    category: 'challenge',
    title: 'تحدي الـ 5 دقائق للسعادة ⭐',
    body: 'اكتبي 3 أشياء جميلة تتمنين القيام بها في هذه الإجازة، ثم ادخلي بيت الملابس ونسّقي إطلالة تناسب أول مغامرة!',
    note: 'تحدي بسيط وممتع 🎀'
  }
];

/* ==========================================================================
   محرك بيت المفاجآت التفاعلي (لا حاجة لتعديل الكود أدناه عند إضافة مفاجآت)
   ========================================================================== */
(function () {
  'use strict';

  const FAVORITES_KEY = 'noory_favorite_surprises_v1';
  const HISTORY_KEY = 'noory_recent_surprises_v1';

  const CATEGORY_META = {
    message: { label: '💌 رسالة تشجيعية', icon: '💌' },
    movie: { label: '🎬 ترشيح مشاهدة', icon: '🍿' },
    fact: { label: '💡 حقيقة ممتعة', icon: '💡' },
    activity: { label: '🌸 اقتراح نشاط', icon: '🌷' },
    wallpaper: { label: '📱 خلفية هاتف', icon: '📱' },
    sticker: { label: '🎀 ملصق لطيف', icon: '🎀' },
    drawing: { label: '🎨 فكرة للرسم', icon: '🖌️' },
    challenge: { label: '⭐ تحدي بسيط', icon: '🏆' },
    special: { label: '👑 مفاجأة خاصة', icon: '👑' }
  };

  let favoriteIds = loadJsonArray(FAVORITES_KEY);
  let recentIds = loadJsonArray(HISTORY_KEY);
  let currentSurprise = null;
  let generatedAssetDataUrl = null;

  function loadJsonArray(key) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (e) {}
    return [];
  }

  function saveJsonArray(key, arr) {
    try {
      localStorage.setItem(key, JSON.stringify(arr));
    } catch (e) {}
  }

  function renderGiftBoxSVG(styleKey) {
    const themes = {
      royal: { box: '#7CC6FE', dark: '#4A9EE0', ribbon: '#FFD166', crown: true },
      pink: { box: '#FF9EBB', dark: '#E05A80', ribbon: '#FFF7FA', crown: false },
      purple: { box: '#BFA2FF', dark: '#8E64DE', ribbon: '#FFE08A', crown: false },
      yellow: { box: '#FFD166', dark: '#E0A82E', ribbon: '#FF8FAB', crown: false },
      mint: { box: '#72DFB8', dark: '#44A884', ribbon: '#FFFFFF', crown: false }
    };
    const t = themes[styleKey] || themes.pink;

    return `
      <svg viewBox="0 0 140 130" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="70" cy="116" rx="46" ry="10" fill="rgba(54, 42, 62, 0.14)"/>
        <rect x="28" y="54" width="84" height="58" rx="12" fill="${t.box}" stroke="${t.dark}" stroke-width="2"/>
        <rect x="62" y="54" width="16" height="58" fill="${t.ribbon}"/>
        <rect x="22" y="38" width="96" height="20" rx="8" fill="${t.box}" stroke="${t.dark}" stroke-width="2"/>
        <rect x="62" y="38" width="16" height="20" fill="${t.ribbon}"/>
        <path d="M70 38 C50 18, 36 30, 56 38 Z" fill="${t.ribbon}" stroke="${t.dark}" stroke-width="1.5"/>
        <path d="M70 38 C90 18, 104 30, 84 38 Z" fill="${t.ribbon}" stroke="${t.dark}" stroke-width="1.5"/>
        <circle cx="70" cy="37" r="6" fill="${t.dark}"/>
        ${t.crown ? '<path d="M52 22 L58 10 L70 18 L82 10 L88 22 Z" fill="#FFD166" stroke="#C98A18" stroke-width="1.5"/>' : ''}
      </svg>
    `;
  }

  function generateSurpriseCanvasAsset(item) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (item.category === 'wallpaper') {
      canvas.width = 720;
      canvas.height = 1280;
      const grad = ctx.createLinearGradient(0, 0, 0, 1280);
      if (item.wallpaperTheme === 'dreamy_night') {
        grad.addColorStop(0, '#232946');
        grad.addColorStop(0.55, '#4A4E7C');
        grad.addColorStop(1, '#B892FF');
      } else {
        grad.addColorStop(0, '#E8F6FD');
        grad.addColorStop(0.5, '#FFF5F8');
        grad.addColorStop(1, '#FFD1E0');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 720, 1280);

      for (let i = 0; i < 28; i++) {
        ctx.beginPath();
        const x = (i * 137) % 680 + 20;
        const y = (i * 251) % 1200 + 40;
        const r = (i % 4) * 3 + 3;
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = item.wallpaperTheme === 'dreamy_night'
          ? 'rgba(255, 243, 176, 0.75)'
          : 'rgba(255, 143, 171, 0.35)';
        ctx.fill();
      }

      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(140, 490, 440, 260, 44);
      } else {
        ctx.rect(140, 490, 440, 260);
      }
      ctx.fill();

      ctx.fillStyle = '#E05A80';
      ctx.font = 'bold 64px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('NOORY', 360, 605);

      ctx.fillStyle = '#7E6572';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('A Little World Made Just for You ✨', 360, 665);

      return canvas.toDataURL('image/png');
    }

    if (item.category === 'sticker') {
      canvas.width = 512;
      canvas.height = 512;
      ctx.clearRect(0, 0, 512, 512);

      ctx.beginPath();
      ctx.arc(256, 256, 210, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 14;
      ctx.strokeStyle = '#FF9EBB';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(256, 256, 188, 0, Math.PI * 2);
      ctx.fillStyle = '#FFF5F8';
      ctx.fill();

      ctx.font = '120px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('👑', 256, 235);

      ctx.fillStyle = '#D95D82';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText('ملكة الإجازة', 256, 325);

      ctx.fillStyle = '#936FE6';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText('NOORY ✨', 256, 375);

      return canvas.toDataURL('image/png');
    }

    return null;
  }

  function pickNextSurprise(boxStyle) {
    const list = Array.isArray(NOORY_SURPRISES_DATA) && NOORY_SURPRISES_DATA.length > 0
      ? NOORY_SURPRISES_DATA
      : [{ id: 'default_1', category: 'message', title: 'أهلاً بكِ يا نور ✨', body: 'نتمنى لكِ إجازة مليئة بالفرح والراحة!' }];

    let pool = list;
    if (boxStyle === 'royal') {
      const royalPool = list.filter((s) => ['special', 'movie', 'wallpaper', 'message'].includes(s.category));
      if (royalPool.length > 0) pool = royalPool;
    }

    const maxHistory = Math.min(6, Math.max(1, pool.length - 1));
    const blocked = new Set(recentIds.slice(0, maxHistory));
    let candidates = pool.filter((item) => !blocked.has(item.id));
    if (candidates.length === 0) {
      candidates = list.filter((item) => item.id !== (currentSurprise && currentSurprise.id));
    }
    if (candidates.length === 0) candidates = list;

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    recentIds = [chosen.id, ...recentIds.filter((id) => id !== chosen.id)].slice(0, 10);
    saveJsonArray(HISTORY_KEY, recentIds);
    return chosen;
  }

  function renderRevealedSurprise(item) {
    currentSurprise = item;
    generatedAssetDataUrl = null;

    const meta = CATEGORY_META[item.category] || { label: '🎁 مفاجأة', icon: '🎁' };
    const badgeEl = document.getElementById('reveal-category-badge');
    const visualEl = document.getElementById('reveal-visual-area');
    const titleEl = document.getElementById('reveal-title');
    const bodyEl = document.getElementById('reveal-body');
    const noteEl = document.getElementById('reveal-extra-note');
    const downloadBtn = document.getElementById('btn-download-surprise-asset');
    const heartBtn = document.getElementById('btn-fav-current-surprise');

    if (badgeEl) badgeEl.textContent = meta.label;
    if (titleEl) titleEl.textContent = item.title;
    if (bodyEl) bodyEl.textContent = item.body;
    if (noteEl) noteEl.textContent = item.note || '';

    if (item.category === 'wallpaper' || item.category === 'sticker') {
      generatedAssetDataUrl = generateSurpriseCanvasAsset(item);
      if (visualEl && generatedAssetDataUrl) {
        visualEl.innerHTML = `<img src="${generatedAssetDataUrl}" alt="${item.title}">`;
      }
      if (downloadBtn) downloadBtn.classList.remove('hidden');
    } else {
      if (visualEl) {
        visualEl.innerHTML = `<div class="reveal-big-icon">${meta.icon}</div>`;
      }
      if (downloadBtn) downloadBtn.classList.add('hidden');
    }

    const isFav = favoriteIds.includes(item.id);
    if (heartBtn) heartBtn.textContent = isFav ? '❤️' : '🤍';

    const arena = document.getElementById('gift-boxes-arena');
    const card = document.getElementById('surprise-reveal-card');
    if (arena) arena.classList.add('hidden');
    if (card) card.classList.remove('hidden');
  }

  function resetToGiftBoxes() {
    const arena = document.getElementById('gift-boxes-arena');
    const card = document.getElementById('surprise-reveal-card');
    if (card) card.classList.add('hidden');
    if (arena) arena.classList.remove('hidden');
  }

  function toggleCurrentFavorite() {
    if (!currentSurprise) return;
    const id = currentSurprise.id;
    const idx = favoriteIds.indexOf(id);
    if (idx === -1) {
      favoriteIds.unshift(id);
      if (window.NooryApp) window.NooryApp.showToast('تم حفظ المفاجأة في المفضلة ❤️');
    } else {
      favoriteIds.splice(idx, 1);
      if (window.NooryApp) window.NooryApp.showToast('تمت الإزالة من المفضلة');
    }
    saveJsonArray(FAVORITES_KEY, favoriteIds);
    updateFavoritesBadge();

    const heartBtn = document.getElementById('btn-fav-current-surprise');
    if (heartBtn) {
      heartBtn.textContent = favoriteIds.includes(id) ? '❤️' : '🤍';
    }
  }

  function updateFavoritesBadge() {
    const badge = document.getElementById('fav-surprises-count');
    if (badge) badge.textContent = String(favoriteIds.length);
  }

  function renderFavoritesList() {
    const container = document.getElementById('fav-surprises-list');
    if (!container) return;

    const favItems = NOORY_SURPRISES_DATA.filter((s) => favoriteIds.includes(s.id));
    if (favItems.length === 0) {
      container.innerHTML = `<div class="empty-album-box">لم تحفظي أي مفاجأة في المفضلة بعد ⭐<br>افتحي الهدايا واضغطي على القلب لحفظ ما يعجبكِ!</div>`;
      return;
    }

    container.innerHTML = favItems.map((item) => {
      const meta = CATEGORY_META[item.category] || { label: '🎁 مفاجأة' };
      return `
        <div class="fav-surprise-item">
          <div class="fav-item-top">
            <span class="reveal-cat-pill">${meta.label}</span>
            <button type="button" class="btn-del-look" data-remove-fav="${item.id}">حذف ✕</button>
          </div>
          <strong>${item.title}</strong>
          <p style="margin:0;font-size:0.84rem;line-height:1.55;color:#5A4450;">${item.body}</p>
        </div>
      `;
    }).join('');

    container.querySelectorAll('[data-remove-fav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idToRemove = btn.dataset.removeFav;
        favoriteIds = favoriteIds.filter((id) => id !== idToRemove);
        saveJsonArray(FAVORITES_KEY, favoriteIds);
        updateFavoritesBadge();
        renderFavoritesList();
      });
    });
  }

  function initSurprises() {
    ['royal', 'pink', 'purple', 'yellow', 'mint'].forEach((styleKey) => {
      const wrap = document.getElementById('gift-art-' + styleKey);
      if (wrap) wrap.innerHTML = renderGiftBoxSVG(styleKey);
    });

    updateFavoritesBadge();

    document.querySelectorAll('.gift-box-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('unwrapping')) return;
        btn.classList.add('unwrapping');
        if (window.NooryApp && window.NooryApp.playStepChime) {
          window.NooryApp.playStepChime();
        }
        const style = btn.dataset.boxStyle;
        setTimeout(() => {
          btn.classList.remove('unwrapping');
          const surprise = pickNextSurprise(style);
          renderRevealedSurprise(surprise);
        }, 480);
      });
    });

    const anotherBtn = document.getElementById('btn-open-another-gift');
    if (anotherBtn) anotherBtn.addEventListener('click', resetToGiftBoxes);

    const favBtn = document.getElementById('btn-fav-current-surprise');
    if (favBtn) favBtn.addEventListener('click', toggleCurrentFavorite);

    const dlBtn = document.getElementById('btn-download-surprise-asset');
    if (dlBtn) {
      dlBtn.addEventListener('click', () => {
        if (!generatedAssetDataUrl || !currentSurprise) return;
        const a = document.createElement('a');
        a.href = generatedAssetDataUrl;
        a.download = 'NOORY_' + currentSurprise.id + '.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        if (window.NooryApp) window.NooryApp.showToast('تم حفظ الصورة على هاتفك 📱✨');
      });
    }

    const toggleFavViewBtn = document.getElementById('btn-toggle-fav-surprises');
    const backToBoxesBtn = document.getElementById('btn-back-to-boxes');
    const roomView = document.getElementById('surprise-room-view');
    const favView = document.getElementById('surprise-favorites-view');

    if (toggleFavViewBtn && roomView && favView) {
      toggleFavViewBtn.addEventListener('click', () => {
        const showingFavs = !favView.classList.contains('hidden');
        if (showingFavs) {
          favView.classList.add('hidden');
          roomView.classList.remove('hidden');
        } else {
          renderFavoritesList();
          roomView.classList.add('hidden');
          favView.classList.remove('hidden');
        }
      });
    }

    if (backToBoxesBtn && roomView && favView) {
      backToBoxesBtn.addEventListener('click', () => {
        favView.classList.add('hidden');
        roomView.classList.remove('hidden');
      });
    }
  }

  window.NoorySurprises = {
    init: initSurprises
  };
})();
