(function () {
  'use strict';

  let soundEnabled = false;
  let audioCtx = null;

  function ensureAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playMeowSound() {
    if (!soundEnabled) return;
    ensureAudioContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const bellOsc = audioCtx.createOscillator();
    const bellGain = audioCtx.createGain();
    bellOsc.type = 'sine';
    bellOsc.frequency.setValueAtTime(1320, now);
    bellGain.gain.setValueAtTime(0.06, now);
    bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    bellOsc.connect(bellGain).connect(audioCtx.destination);
    bellOsc.start(now);
    bellOsc.stop(now + 0.26);

    const meowOsc = audioCtx.createOscillator();
    const meowGain = audioCtx.createGain();
    meowOsc.type = 'triangle';
    meowOsc.frequency.setValueAtTime(520, now + 0.05);
    meowOsc.frequency.exponentialRampToValueAtTime(760, now + 0.22);
    meowOsc.frequency.exponentialRampToValueAtTime(440, now + 0.48);

    meowGain.gain.setValueAtTime(0.001, now + 0.05);
    meowGain.gain.linearRampToValueAtTime(0.09, now + 0.16);
    meowGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    meowOsc.connect(meowGain).connect(audioCtx.destination);
    meowOsc.start(now + 0.05);
    meowOsc.stop(now + 0.52);
  }

  function playStepChime() {
    if (!soundEnabled) return;
    ensureAudioContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach((sec) => {
      sec.classList.toggle('active', sec.id === screenId);
    });
    if (window.NooryWorld && typeof window.NooryWorld.onScreenChange === 'function') {
      window.NooryWorld.onScreenChange(screenId);
    }
  }

  function openRoom(roomKey) {
    const targetId = 'screen-' + roomKey;
    if (document.getElementById(targetId)) {
      switchScreen(targetId);
    }
  }

  function showToast(message) {
    const toast = document.getElementById('global-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  function initApp() {
    if (window.NoorCharacter) window.NoorCharacter.init();
    if (window.NooryWorld) window.NooryWorld.init();
    if (window.NoorMuseum) window.NoorMuseum.init();
    if (window.NoorySurprises) window.NoorySurprises.init();
    if (window.NooryStudio) window.NooryStudio.init();
    if (window.NooryGames) window.NooryGames.init();

    const enterBtn = document.getElementById('btn-enter-world');
    if (enterBtn) {
      enterBtn.addEventListener('click', () => {
        const splash = document.getElementById('screen-splash');
        if (splash) splash.classList.add('portal-opening');
        playStepChime();
        setTimeout(() => {
          switchScreen('screen-village');
          if (splash) splash.classList.remove('portal-opening');
        }, 420);
      });
    }

    document.querySelectorAll('[data-back-village]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchScreen('screen-village');
      });
    });

    const soundBtn = document.getElementById('btn-toggle-sound');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
        if (soundEnabled) {
          ensureAudioContext();
          showToast('تم تفعيل المؤثرات اللطيفة 🔊');
        } else {
          showToast('تم كتم الصوت 🔇');
        }
      });
    }

    const iosModal = document.getElementById('modal-ios-guide');
    const openIosBtn = document.getElementById('btn-ios-help');
    const closeIosBtn = document.getElementById('btn-close-ios-modal');
    const confirmIosBtn = document.getElementById('btn-confirm-ios-modal');

    if (openIosBtn && iosModal) {
      openIosBtn.addEventListener('click', () => iosModal.classList.add('open'));
    }
    if (closeIosBtn && iosModal) {
      closeIosBtn.addEventListener('click', () => iosModal.classList.remove('open'));
    }
    if (confirmIosBtn && iosModal) {
      confirmIosBtn.addEventListener('click', () => iosModal.classList.remove('open'));
    }

    registerServiceWorker();
  }

  window.NooryApp = {
    openRoom,
    switchScreen,
    showToast,
    playMeowSound,
    playStepChime
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
