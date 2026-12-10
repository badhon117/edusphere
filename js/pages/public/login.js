/* ============================================
   EduSphere — Login Page
   ============================================ */

const LoginPage = (() => {

  function render() {
    window.__pageTitle = 'Login';

    setTimeout(() => {
      const form = document.getElementById('loginForm');
      if (form) {
        form.addEventListener('submit', handleSubmit);
      }
      const themeBtn = document.getElementById('themeToggleLogin');
      if (themeBtn) themeBtn.addEventListener('click', () => UI.toggleTheme());
    }, 0);

    return `
      <div class="auth-wrap">
        <!-- Left side (branding) -->
        <aside class="auth-side">
          <div class="auth-side-content">
            <a href="#/" class="brand" style="color:#fff;">
              <span class="brand-mark" style="background:rgba(255,255,255,0.2)">E</span>
              <span>EduSphere</span>
            </a>
          </div>
          <div class="auth-side-content">
            <h2>Welcome back to your learning journey.</h2>
            <p>Pick up right where you left off. Access your courses, quizzes, and materials anytime.</p>
            <div class="auth-benefits">
              <div class="auth-benefit">
                <span class="auth-benefit-icon">✓</span>
                <span>Track your progress across all your teachers</span>
              </div>
              <div class="auth-benefit">
                <span class="auth-benefit-icon">✓</span>
                <span>Instant access to quizzes and study materials</span>
              </div>
              <div class="auth-benefit">
                <span class="auth-benefit-icon">✓</span>
                <span>Stay updated with routines and notices</span>
              </div>
            </div>
          </div>
          <div class="auth-side-content" style="font-size:13px;opacity:0.8;">
            © ${new Date().getFullYear()} EduSphere
          </div>
        </aside>

        <!-- Right side (form) -->
        <main class="auth-main">
          <div class="auth-card">
            <div class="auth-card-head">
              <div class="flex-between">
                <a href="#/" class="brand">
                  <span class="brand-mark">E</span>
                  <span>EduSphere</span>
                </a>
                <button class="icon-btn" id="themeToggleLogin" title="Toggle theme">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                </button>
              </div>
              <h1 class="mt-6">Welcome back</h1>
              <p class="text-secondary">Login to your EduSphere account</p>
            </div>

            <form id="loginForm" novalidate>
              <div class="form-group">
                <label class="form-label" for="email">Email Address</label>
                <div class="input-group">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <path d="m22 6-10 7L2 6"/>
                  </svg>
                  <input type="email" id="email" class="form-input" placeholder="you@example.com" required autocomplete="email" />
                </div>
              </div>

              <div class="form-group">
                <div class="flex-between mb-2">
                  <label class="form-label" for="password" style="margin-bottom:0;">Password</label>
                  <a href="#forgot" style="font-size:12px;">Forgot?</a>
                </div>
                <div class="input-group">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="11" rx="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  <input type="password" id="password" class="form-input" placeholder="Enter your password" required autocomplete="current-password" />
                </div>
              </div>

              <button type="submit" class="btn btn-primary btn-block btn-lg">
                Sign In
              </button>

              <div class="auth-divider">or continue with</div>

              <button type="button" class="social-btn" disabled title="Coming soon">
                <svg viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google (Coming Soon)
              </button>

              <p class="auth-footer-text">
                Don't have an account? <a href="#/signup">Sign up</a>
              </p>
            </form>
          </div>
        </main>
      </div>
    `;
  }

  async function handleSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const btn = e.target.querySelector('button[type="submit"]');

  if (!email || !password) {
    UI.toast('Please fill in all fields', 'error');
    return;
  }

  try {
    btn.disabled = true;
    btn.innerHTML = 'Signing in...';
    
    const profile = await Auth.login(email, password);
    UI.toast('Login successful!', 'success');
    
    // রোল অনুযায়ী রিডাইরেক্ট
    if (profile.role === 'admin') Router.navigate('/admin');
    else if (profile.role === 'teacher') Router.navigate('/teacher');
    else Router.navigate('/student');

  } catch (error) {
    UI.toast(error.message, 'error');
    btn.disabled = false;
    btn.innerHTML = 'Sign In';
  }
}
     // handleSubmit শেষ হওয়ার পর এই অংশটুকু বসবে
  return { render };
})();
