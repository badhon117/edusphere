/* ============================================
   EduSphere — Public Home Page
   ============================================ */

const HomePage = (() => {

  // Mock data (পরবর্তী ধাপে Supabase থেকে আসবে)
  const mockTeachers = [
    {
      name: 'Rahim Ahmed',
      initial: 'RA',
      subject: 'Mathematics & Physics',
      tags: ['HSC', 'SSC', 'Olympiad'],
      students: 245,
      courses: 6,
      color: 'linear-gradient(135deg, #6366f1, #4338ca)'
    },
    {
      name: 'Fatima Khan',
      initial: 'FK',
      subject: 'English Literature',
      tags: ['IELTS', 'BCS', 'Admission'],
      students: 180,
      courses: 4,
      color: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      name: 'Sabbir Hossain',
      initial: 'SH',
      subject: 'Bangla & GK',
      tags: ['Job Prep', 'BCS'],
      students: 320,
      courses: 8,
      color: 'linear-gradient(135deg, #f59e0b, #ef4444)'
    }
  ];

  function navBar() {
    return `
      <nav class="public-nav">
        <div class="public-nav-inner">
          <a href="#/" class="brand">
            <span class="brand-mark">E</span>
            <span>EduSphere</span>
          </a>
          <div class="nav-links">
            <a href="#/">Home</a>
            <a href="#teachers">Teachers</a>
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
          </div>
          <div class="flex gap-2 items-center">
            <button class="icon-btn" id="themeToggle" title="Toggle theme">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </button>
            <a href="#/login" class="btn btn-ghost btn-sm">Login</a>
            <a href="#/signup" class="btn btn-primary btn-sm">Sign Up</a>
          </div>
        </div>
      </nav>
    `;
  }

  function hero() {
    return `
      <section class="hero">
        <div class="container">
          <div class="hero-inner">
            <div class="hero-text">
              <span class="hero-badge">
                <span style="width:6px;height:6px;border-radius:50%;background:var(--accent);display:inline-block;"></span>
                Multi-Teacher Educational Platform
              </span>
              <h1>
                Learn from the best,
                <span class="gradient-text">your way.</span>
              </h1>
              <p class="hero-sub">
                EduSphere connects students with passionate teachers. Create your workspace,
                manage your courses, and grow together — all in one beautiful platform.
              </p>
              <div class="hero-actions">
                <a href="#/signup" class="btn btn-primary btn-lg">
                  Get Started Free
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
                <a href="#teachers" class="btn btn-outline btn-lg">Explore Teachers</a>
              </div>
            </div>

            <div class="hero-visual">
              <div class="hero-card-preview">
                <div class="hero-card-header">
                  <div class="avatar avatar-lg">RA</div>
                  <div>
                    <div class="hero-card-title">Rahim Ahmed</div>
                    <div class="hero-card-sub">Mathematics • 245 students</div>
                  </div>
                </div>
                <div class="hero-quiz-row">
                  <span>📝 Weekly Quiz — Algebra</span>
                  <span class="quiz-score">92%</span>
                </div>
                <div class="hero-quiz-row">
                  <span>📚 Chapter 5 — Trigonometry</span>
                  <span class="badge badge-accent">New</span>
                </div>
                <div class="hero-quiz-row">
                  <span>🎯 Overall Progress</span>
                  <span style="font-weight:700;color:var(--primary);">78%</span>
                </div>
                <div class="progress mt-2">
                  <div class="progress-bar" style="width:78%"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function features() {
    const items = [
      {
        icon: '🎓',
        color: 'indigo',
        title: 'Personal Workspace',
        desc: 'Every teacher gets their own branded workspace. Manage subjects, batches, and students independently.'
      },
      {
        icon: '📝',
        color: 'green',
        title: 'Smart Quizzes',
        desc: 'Build question banks, create quizzes with time limits, and get instant automated results.'
      },
      {
        icon: '📊',
        color: 'amber',
        title: 'Progress Tracking',
        desc: 'Track student performance, quiz scores, and study progress — all in one clear dashboard.'
      }
    ];
    return `
      <section class="section section-alt" id="features">
        <div class="container">
          <div class="section-head">
            <span class="section-label">Features</span>
            <h2 class="section-title">Everything you need to teach & learn</h2>
            <p class="section-desc">Built for independent teachers and modern students.</p>
          </div>
          <div class="features-grid">
            ${items.map(f => `
              <div class="feature-card">
                <div class="feature-icon ${f.color}">${f.icon}</div>
                <h3>${f.title}</h3>
                <p>${f.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function howItWorks() {
    const steps = [
      { n: '1', title: 'Create Account', desc: 'Sign up as a Teacher or Student in seconds.' },
      { n: '2', title: 'Set Up Workspace', desc: 'Teachers build their branded space. Students enroll with a code.' },
      { n: '3', title: 'Start Learning', desc: 'Access quizzes, materials, routines, and track progress.' }
    ];
    return `
      <section class="section" id="how">
        <div class="container">
          <div class="section-head">
            <span class="section-label">How It Works</span>
            <h2 class="section-title">Get started in 3 simple steps</h2>
          </div>
          <div class="steps-grid">
            ${steps.map(s => `
              <div class="step-card">
                <div class="step-number">${s.n}</div>
                <h3>${s.title}</h3>
                <p>${s.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function teachers() {
    return `
      <section class="section section-alt" id="teachers">
        <div class="container">
          <div class="section-head">
            <span class="section-label">Meet Our Teachers</span>
            <h2 class="section-title">Learn from experienced educators</h2>
          </div>
          <div class="teachers-grid">
            ${mockTeachers.map(t => `
              <div class="teacher-card">
                <div class="teacher-header">
                  <div class="avatar avatar-lg" style="background:${t.color}">${t.initial}</div>
                  <div class="teacher-info">
                    <div class="teacher-name">${t.name}</div>
                    <div class="teacher-subject">${t.subject}</div>
                  </div>
                </div>
                <div class="teacher-tags">
                  ${t.tags.map(tag => `<span class="badge badge-neutral">${tag}</span>`).join('')}
                </div>
                <div class="teacher-footer">
                  <div class="teacher-stats">
                    <span><strong>${t.students}</strong> students</span>
                    <span><strong>${t.courses}</strong> courses</span>
                  </div>
                  <span style="color:var(--primary);font-weight:600;">View →</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function cta() {
    return `
      <section class="cta-section">
        <div class="container">
          <div class="cta-box">
            <h2>Ready to start your journey?</h2>
            <p>Join EduSphere today and be part of a growing learning community.</p>
            <div class="cta-actions">
              <a href="#/signup" class="btn btn-primary btn-lg">Create Free Account</a>
              <a href="#/login" class="btn btn-outline btn-lg">Login</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function footer() {
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div class="footer-brand">
                <span class="brand-mark">E</span>
                <span>EduSphere</span>
              </div>
              <p>A multi-teacher educational platform. Learn, teach, and grow together — completely free.</p>
            </div>
            <div class="footer-col">
              <h4>Platform</h4>
              <a href="#/">Home</a>
              <a href="#teachers">Teachers</a>
              <a href="#features">Features</a>
              <a href="#how">How it works</a>
            </div>
            <div class="footer-col">
              <h4>For Teachers</h4>
              <a href="#/signup">Become a Teacher</a>
              <a href="#features">Features</a>
              <a href="#/login">Login</a>
            </div>
            <div class="footer-col">
              <h4>Support</h4>
              <a href="#contact">Contact</a>
              <a href="#privacy">Privacy</a>
              <a href="#terms">Terms</a>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} EduSphere. Built with ❤️ for learners.</span>
            <span>Made in Bangladesh 🇧🇩</span>
          </div>
        </div>
      </footer>
    `;
  }

  function render() {
    window.__pageTitle = 'Home';
    const html = `
      ${navBar()}
      <main>
        ${hero()}
        ${features()}
        ${howItWorks()}
        ${teachers()}
        ${cta()}
      </main>
      ${footer()}
    `;

    // Wire up theme toggle after render
    setTimeout(() => {
      const btn = document.getElementById('themeToggle');
      if (btn) btn.addEventListener('click', () => UI.toggleTheme());
    }, 0);

    return html;
  }

  return { render };
})();

