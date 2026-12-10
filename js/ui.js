/* ============================================
   EduSphere — UI Utilities
   Toast, Modal, Confirm, Theme
   ============================================ */

const UI = (() => {

  /* ---------- Toast ---------- */
  function toast(message, type = 'info', duration = 3200) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const colors = {
      info:    { bg: 'var(--info)',    icon: 'ℹ' },
      success: { bg: 'var(--accent)', icon: '✓' },
      error:   { bg: 'var(--danger)', icon: '✕' },
      warning: { bg: 'var(--warning)', icon: '!' }
    };
    const c = colors[type] || colors.info;

    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `
      <span class="toast-icon" style="background:${c.bg}">${c.icon}</span>
      <span class="toast-msg">${escapeHtml(message)}</span>
    `;

    // Inline styles (since components.css not loaded yet in step 1)
    Object.assign(el.style, {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '12px 16px',
      background: 'var(--bg-elevated)',
      color: 'var(--text)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      boxShadow: 'var(--shadow-lg)',
      fontSize: '14px',
      fontWeight: '500',
      minWidth: '240px',
      maxWidth: '380px',
      animation: 'toastIn 0.25s ease'
    });

    const iconEl = el.querySelector('.toast-icon');
    Object.assign(iconEl.style, {
      width: '22px',
      height: '22px',
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontSize: '12px',
      fontWeight: '700',
      flexShrink: '0'
    });

    container.appendChild(el);

    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(100%)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 250);
    }, duration);
  }

  /* ---------- Modal ---------- */
  function modal({ title, content, onClose, size = 'md' }) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    const sizes = { sm: '380px', md: '480px', lg: '640px', xl: '800px' };
    const maxWidth = sizes[size] || sizes.md;

    container.innerHTML = `
      <div class="modal-overlay" style="
        position: fixed; inset: 0;
        background: rgba(15,23,42,0.55);
        display: flex; align-items: center; justify-content: center;
        padding: 16px; z-index: var(--z-modal);
        animation: fadeIn 0.2s ease;
        backdrop-filter: blur(3px);
      ">
        <div class="modal-box" style="
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
          width: 100%; max-width: ${maxWidth};
          max-height: 90vh; overflow-y: auto;
          animation: modalIn 0.25s ease;
        ">
          ${title ? `
            <div class="modal-header" style="
              display: flex; align-items: center; justify-content: space-between;
              padding: 20px 24px; border-bottom: 1px solid var(--border);
            ">
              <h3 style="font-size: 18px; font-weight: 700; margin: 0;">${escapeHtml(title)}</h3>
              <button class="modal-close icon-btn" aria-label="Close">✕</button>
            </div>
          ` : ''}
          <div class="modal-body" style="padding: 24px;">
            ${typeof content === 'string' ? content : ''}
          </div>
        </div>
      </div>
    `;

    if (typeof content !== 'string' && content instanceof HTMLElement) {
      container.querySelector('.modal-body').appendChild(content);
    }

    const overlay = container.querySelector('.modal-overlay');
    const closeBtn = container.querySelector('.modal-close');

    function close() {
      overlay.style.opacity = '0';
      overlay.style.transition = 'opacity 0.2s ease';
      setTimeout(() => {
        container.innerHTML = '';
        if (onClose) onClose();
      }, 200);
    }

    if (closeBtn) closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });

    // Esc key
    const escHandler = (e) => {
      if (e.key === 'Escape') { close(); document.removeEventListener('keydown', escHandler); }
    };
    document.addEventListener('keydown', escHandler);

    return { close };
  }

  /* ---------- Confirm ---------- */
  function confirm({ title = 'Are you sure?', message = '', confirmText = 'Confirm', cancelText = 'Cancel', danger = false } = {}) {
    return new Promise((resolve) => {
      const content = document.createElement('div');
      content.innerHTML = `
        <p style="color: var(--text-secondary); margin-bottom: 24px;">${escapeHtml(message)}</p>
        <div style="display: flex; gap: 10px; justify-content: flex-end;">
          <button class="btn-cancel" style="
            padding: 10px 20px; border-radius: var(--radius);
            background: var(--bg-subtle); color: var(--text);
            font-weight: 600; font-size: 14px;
          ">${escapeHtml(cancelText)}</button>
          <button class="btn-confirm" style="
            padding: 10px 20px; border-radius: var(--radius);
            background: ${danger ? 'var(--danger)' : 'var(--primary)'};
            color: #fff; font-weight: 600; font-size: 14px;
          ">${escapeHtml(confirmText)}</button>
        </div>
      `;

      const m = modal({ title, content });

      content.querySelector('.btn-cancel').addEventListener('click', () => {
        m.close();
        resolve(false);
      });
      content.querySelector('.btn-confirm').addEventListener('click', () => {
        m.close();
        resolve(true);
      });
    });
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    const saved = localStorage.getItem('edusphere_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    return theme;
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('edusphere_theme', next);

    // Update theme-color meta
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#0b1120' : '#6366f1');

    return next;
  }

  /* ---------- Helpers ---------- */
  function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function formatDate(date, locale = 'en-GB') {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function timeAgo(date) {
    const d = typeof date === 'string' ? new Date(date) : date;
    const seconds = Math.floor((Date.now() - d.getTime()) / 1000);
    const intervals = [
      { label: 'year', secs: 31536000 },
      { label: 'month', secs: 2592000 },
      { label: 'week', secs: 604800 },
      { label: 'day', secs: 86400 },
      { label: 'hour', secs: 3600 },
      { label: 'minute', secs: 60 }
    ];
    for (const i of intervals) {
      const count = Math.floor(seconds / i.secs);
      if (count >= 1) return `${count} ${i.label}${count > 1 ? 's' : ''} ago`;
    }
    return 'just now';
  }

  return { toast, modal, confirm, initTheme, toggleTheme, escapeHtml, formatDate, timeAgo };
})();

/* ---------- Global Animations ---------- */
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes toastIn {
    from { opacity: 0; transform: translateX(100%); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes modalIn {
    from { opacity: 0; transform: scale(0.96) translateY(8px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }
  .toast-container {
    position: fixed;
    top: 20px;
    right: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    z-index: var(--z-toast);
    pointer-events: none;
  }
  .toast-container > * { pointer-events: auto; }
  @media (max-width: 500px) {
    .toast-container { left: 12px; right: 12px; top: 12px; }
    .toast-container > * { min-width: 0 !important; max-width: none !important; }
  }
`;
document.head.appendChild(styleEl);

/* ---------- Init theme on load ---------- */
UI.initTheme();

