/* ============================================
   EduSphere — Super Admin Dashboard
   ============================================ */

const AdminDashboard = (() => {
  function render() {
    window.__pageTitle = 'Super Admin';

    return `
      <div class="dashboard-layout">
        <aside class="sidebar" style="background: #0f172a;">
          <div class="sidebar-brand">
            <span class="brand-mark" style="background:#ef4444;">S</span>
            <span>Super Admin</span>
          </div>
          <nav class="sidebar-nav">
            <a class="sidebar-link active">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              Platform Overview
            </a>
            <a class="sidebar-link" href="#/teacher">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              My Teacher Workspace
            </a>
            <a class="sidebar-link" href="#/">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
              Back to Home
            </a>
          </nav>
        </aside>

        <div class="main-area">
          <header class="top-header">
            <div class="header-left">
              <h2 class="header-title">Platform Overview</h2>
            </div>
            <div class="header-right">
              <div class="avatar" style="background:#ef4444;">A</div>
            </div>
          </header>

          <div class="page-content">
            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-icon primary">👨‍🏫</div>
                <div class="stat-content">
                  <div class="stat-value">12</div>
                  <div class="stat-label">Total Teachers</div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-icon accent">👨‍🎓</div>
                <div class="stat-content">
                  <div class="stat-value">450</div>
                  <div class="stat-label">Total Students</div>
                </div>
              </div>
            </div>

            <div class="card mt-6">
              <h3 class="card-title mb-4">Recent Workspaces</h3>
              <div class="table-wrap">
                <table class="table">
                  <thead><tr><th>Teacher Name</th><th>Workspace</th><th>Students</th><th>Status</th></tr></thead>
                  <tbody>
                    <tr><td>Rahim Ahmed</td><td>ICT Master</td><td>245</td><td><span class="badge badge-accent">Active</span></td></tr>
                    <tr><td>Fatima Khan</td><td>English Pro</td><td>180</td><td><span class="badge badge-accent">Active</span></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return { render };
})();

