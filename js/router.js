/* ============================================
   EduSphere — Hash Router with Auth Guard
   ============================================ */

const Router = (() => {
  const routes = {};
  let notFoundHandler = null;
  let currentPath = null;
  let beforeEachHook = null;

  function register(path, handler) { routes[path] = handler; }
  function setNotFound(handler) { notFoundHandler = handler; }
  function setBeforeEach(hook) { beforeEachHook = hook; }

  function parseHash() {
    const hash = window.location.hash.replace(/^#/, '') || '/';
    const [path, queryString] = hash.split('?');
    const query = {};
    if (queryString) {
      queryString.split('&').forEach(pair => {
        const [k, v] = pair.split('=');
        if (k) query[decodeURIComponent(k)] = decodeURIComponent(v || '');
      });
    }
    return { path: path || '/', query };
  }

  function navigate(path, query = {}) {
    const qs = Object.keys(query).length ? '?' + new URLSearchParams(query).toString() : '';
    window.location.hash = '#' + path + qs;
  }

  async function render() {
    const { path, query } = parseHash();
    const fullPath = path + (Object.keys(query).length ? '?' + JSON.stringify(query) : '');
    if (currentPath === fullPath) return;
    currentPath = fullPath;

    // 🛡️ AUTH GUARD (লগইন চেক)
    if (beforeEachHook) {
      const result = await beforeEachHook(path, query);
      if (result === false) return;
      if (typeof result === 'string') {
        navigate(result);
        return;
      }
    }

    const handler = routes[path] || notFoundHandler;
    const appRoot = document.getElementById('app');

    if (!handler) {
      appRoot.innerHTML = `<div class="container mt-8 text-center"><h1>404</h1><p>Page not found</p><a href="#/">Go Home</a></div>`;
      return;
    }

    try {
      appRoot.innerHTML = `<div class="app-loading"><div class="spinner"></div></div>`;
      let content = handler({ path, query });
      if (content instanceof Promise) content = await content;
      if (typeof content === 'string') appRoot.innerHTML = content;
      else if (content instanceof HTMLElement) {
        appRoot.innerHTML = '';
        appRoot.appendChild(content);
      }
      const firstChild = appRoot.firstElementChild;
      if (firstChild) firstChild.classList.add('page-enter');
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (window.__pageTitle) {
        document.title = window.__pageTitle + ' — EduSphere';
        window.__pageTitle = null;
      }
    } catch (err) {
      console.error('[Router] Render error:', err);
      appRoot.innerHTML = `<div class="container mt-8 text-center"><h2>Something went wrong</h2><p class="text-muted">${err.message}</p><a href="#/">Go Home</a></div>`;
    }
  }

  function start() {
    window.addEventListener('hashchange', render);
    if (!window.location.hash) window.location.hash = '#/';
    render();
  }

  return { register, setNotFound, setBeforeEach, navigate, start, parseHash };
})();