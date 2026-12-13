(function () {
  const ACCENTS = ['amber', 'cyan', 'mint'];
  const STORAGE_KEY = 'zc95_accent';
  const REFERRALS_EMAIL = 'referrals.akash@gmail.com';
  const LINKS = {
    g: 'https://github.com/zerocool95',
    l: 'https://www.linkedin.com/in/akash-basudevan/',
    t: 'https://topmate.io/akashbasudevan'
  };

  const root = document.documentElement;
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('current-year');
  const accentBtns = document.querySelectorAll('[data-set-accent]');
  const copyBtns = document.querySelectorAll('[data-copy-email]');

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 1800);
  }

  function applyAccent(accent, announce) {
    const valid = ACCENTS.indexOf(accent) !== -1 ? accent : 'amber';
    root.setAttribute('data-accent', valid);
    accentBtns.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-set-accent') === valid);
    });
    try {
      localStorage.setItem(STORAGE_KEY, valid);
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }
    if (announce) {
      showToast('ACCENT // ' + valid.toUpperCase());
    }
  }

  function copyAddress(email) {
    const onCopied = function () {
      showToast('COPIED // ' + email);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(onCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        onCopied();
      } catch (_) {
        window.location.href = 'mailto:' + email;
      }
      document.body.removeChild(textarea);
    }
  }

  // Initialize accent from storage
  try {
    applyAccent(localStorage.getItem(STORAGE_KEY) || 'amber', false);
  } catch (_) {
    applyAccent('amber', false);
  }

  // Footer year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Accent buttons
  accentBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyAccent(btn.getAttribute('data-set-accent'), true);
    });
  });

  // Copy email buttons
  copyBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const email = btn.getAttribute('data-copy-email');
      if (email) copyAddress(email);
    });
  });

  // Keyboard shortcuts (l, g, t, r, a)
  window.addEventListener('keydown', function (event) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = (event.target && event.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const key = event.key.toLowerCase();
    if (key === 'r') {
      copyAddress(REFERRALS_EMAIL);
    } else if (key === 'a') {
      const current = root.getAttribute('data-accent') || 'amber';
      const next = ACCENTS[(ACCENTS.indexOf(current) + 1) % ACCENTS.length];
      applyAccent(next, true);
    } else if (LINKS[key]) {
      window.open(LINKS[key], '_blank', 'noopener,noreferrer');
    }
  });
})();
