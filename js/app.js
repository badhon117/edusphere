/* ============================================
   EduSphere — App Bootstrap & Auth Guard
   ============================================ */

(async function () {
  'use strict';

  // 1. Supabase Auth সেশন চেক করা
  await Auth.init();

  // 2. Routes রেজিস্টার করা
  Router.register('/', () => HomePage.render());
  Router.register('/login', () => LoginPage.render());
  Router.register('/signup', () => SignupPage.render());
  Router.register('/admin', () => AdminDashboard.render());
  Router.register('/teacher', () => TeacherDashboard.render());
  Router.register('/student', () => StudentDashboard.render());

  Router.setNotFound(() => `
    <div class="container text-center" style="padding:80px 24px;">
      <h1 style="font-size:72px;color:var(--primary);margin-bottom:8px;">404</h1>
      <h2 style="margin-bottom:8px;">Page not found</h2>
      <p class="text-muted mb-6">The page you're looking for doesn't exist.</p>
      <a href="#/" class="btn btn-primary">Go Home</a>
    </div>
  `);

  // 3. 🛡️ Role-Based Access Control (RBAC) Guard
  Router.setBeforeEach(async (path) => {
    const isLoggedIn = Auth.isLoggedIn();
    const profile = Auth.getProfile();
    const role = profile ? profile.role : 'student'; // 'admin', 'teacher', 'student'

    // পাবলিক রুট (লগইন ছাড়াও ঢোকা যাবে)
    const publicRoutes = ['/', '/login', '/signup'];
    if (publicRoutes.includes(path)) {
      // যদি লগইন করা থাকে, তবুও লগইন বা সাইনআপ পেজে ঢুকতে দেব না
      if (isLoggedIn && (path === '/login' || path === '/signup')) {
        return role === 'admin' ? '/admin' : `/${role}`;
      }
      return true;
    }

    // প্রোটেক্টেড রুট (লগইন বাধ্যতামূলক)
    if (!isLoggedIn) {
      UI.toast('Please login to continue', 'warning');
      return '/login';
    }

    // Role Checking
    if (path === '/admin' && role !== 'admin') {
      UI.toast('Access Denied: Admin only', 'error');
      return `/${role}`;
    }
    if (path === '/teacher' && role !== 'teacher' && role !== 'admin') {
      UI.toast('Access Denied: Teacher only', 'error');
      return `/${role}`;
    }
    if (path === '/student' && role !== 'student') {
      UI.toast('Access Denied: Student only', 'error');
      return `/${role}`;
    }

    return true;
  });

  // 4. Router চালু করা
  Router.start();
})();
