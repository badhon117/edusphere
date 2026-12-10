/* ============================================
   EduSphere — Signup Page
   ============================================ */

const SignupPage = (() => {

  let selectedRole = 'student';

  function render() {
    window.__pageTitle = 'Sign Up';

    setTimeout(() => {
      // Theme toggle
      const themeBtn = document.getElementById('themeToggleSignup');
      if (themeBtn) themeBtn.addEventListener('click', () => UI.toggleTheme());

      // Role selection
      document.querySelectorAll('.role-option').forEach(el => {
        el.addEventListener('click', () => {
          document.querySelectorAll('.role-option').forEach(o => o.classList.remove('active'));
          el.classList.add('active');
          selectedRole = el.dataset.role;
        });
      });

      // Form submit
      const form = document.getElementById('signupForm');
      if (form) form.addEventListener('submit', handleSubmit);
    }, 0);

    return `
      <div class="auth-wrap">
        <aside class="auth-side">
          <div class="auth-side-content">
            <a href="#/" class="brand" style="color:#fff;">
              <span class="brand-mark" style="background:rgba(255,255,255,0.2)">E</span>
              <span>EduSphere</span>
            </a>
          </div>
          <div class="auth-side-content">
            <h2>Start your learning journey today.</h2>
            <p>Join thousands of teachers and students building a better learning experience together.</p>
            <div class="auth-benefits">
              <div class="auth-benefit">
                <span class="auth-benefit-icon">✓</span>
                <span>100% free — no credit card required</span>
              </div>
              <div class="auth-benefit">
                <span class="auth-benefit-icon">✓</span>
                <span>Your own workspace (for teachers)</span>
              </div>
              <div class="auth-benefit">
                <span class="auth-benefit-icon">✓</span>
                <span>Learn from multiple teachers in one place</span>
              </div>
            </div>
          </div>
          <div class="auth-side-content" style="font-size:13px;opacity:0.8;">
            © ${new Date().getFullYear()} EduSphere
          </div>
        </aside>

        <main class="auth-main">
          <div class="auth-card">
            <div class="auth-card-head">
              <div class="flex-between">
                <a href="#/" class="brand">
                  <span class="brand-mark">E</span>
                  <span>EduSphere</span>
                </a>
                <button class="icon-btn" id="themeToggleSignup" title="Toggle theme">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                </button>
              </div>
              <h1 class="mt-6">Create your account</h1>
              <p class="text-secondary">Join EduSphere for free</p>
            </div>

            <form id="signupForm" novalidate>
              <div class="form-group">
                <label class="form-label">I am a...</label>
                <div class="role-selector">
                  <div class="role-option active" data-role="student">
                    <div class="role-icon">🎓</div>
                    <div class="role-name">Student</div>
                  </div>
                  <div class="role-option" data-role="teacher">
                    <div class="role-icon">👨‍🏫</div>
                    <div class="role-name">Teacher</div>
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="fullName">Full Name</label>
                <div class="input-group">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  <input type="text" id="fullName" class="form-input" placeholder="Your full name" required />
                </div>
              </div>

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
                <label class="form-label" for="password">Password</label>
                <div class="input-group">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="11" rx="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  <input type="password" id="password" class="form-input" placeholder="Minimum 8 characters" required minlength="8" autocomplete="new-password" />
                </div>
                <div class="form-hint">Use at least 8 characters with a mix of letters and numbers.</div>
              </div>

              <button type="submit" class="btn btn-primary btn-block btn-lg">
                Create Account
              </button>

              <p class="auth-footer-text">
                Already have an account? <a href="#/login">Sign in</a>
              </p>

              <p style="font-size:11px;color:var(--text-muted);text-align:center;margin-top:16px;">
                By signing up, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.
              </p>
            </form>
          </div>
        </main>
      </div>
    `;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const btn = e.target.querySelector('button[type="submit"]');

    if (!name || !email || !password) {
      UI.toast('Please fill in all fields', 'error');
      return;
    }
    if (password.length < 8) {
      UI.toast('Password must be at least 8 characters', 'error');
      return;
    }

    try {
      btn.disabled = true;
      btn.innerHTML = 'Creating account...';
      
      await Auth.signup(email, password, name, selectedRole);
      UI.toast('Account created! Please check your email to verify.', 'success');
      Router.navigate('/login');

    } catch (error) {
      UI.toast(error.message, 'error');
      btn.disabled = false;
      btn.innerHTML = 'Create Account';
    }
  }
  // handleSubmit শেষ হওয়ার পর এই অংশটুকু বসবে
  return { render };
})();
