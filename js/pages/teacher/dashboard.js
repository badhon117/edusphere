/* ============================================
   EduSphere — Teacher Dashboard (Batches & Students)
   ============================================ */

const TeacherDashboard = (() => {
  let activeTab = 'overview';
  let data = { materials: [], subjects: [], batches: [], students: [] };

  async function loadData() {
    try {
      data.materials = await DB.getMaterials();
      data.subjects = await DB.getSubjects();
      data.batches = await DB.getMyBatches();
      data.students = await DB.getEnrollmentsForTeacher();
    } catch (err) {
      UI.toast('Failed to load data', 'error');
    }
  }

  async function render() {
    window.__pageTitle = 'Teacher Workspace';
    await loadData();

    return `
      <div class="dashboard-layout">
        <aside class="sidebar">
          <div class="sidebar-brand">
            <span class="brand-mark">E</span>
            <span>EduSphere</span>
          </div>
          <nav class="sidebar-nav">
            <a class="sidebar-link ${activeTab === 'overview' ? 'active' : ''}" onclick="TeacherDashboard.setTab('overview')">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              Overview
            </a>
            <a class="sidebar-link ${activeTab === 'batches' ? 'active' : ''}" onclick="TeacherDashboard.setTab('batches')">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              Batches
            </a>
            <a class="sidebar-link ${activeTab === 'students' ? 'active' : ''}" onclick="TeacherDashboard.setTab('students')">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              My Students
            </a>
            <a class="sidebar-link ${activeTab === 'materials' ? 'active' : ''}" onclick="TeacherDashboard.setTab('materials')">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              Drive Documents
            </a>
            <a class="sidebar-link ${activeTab === 'subjects' ? 'active' : ''}" onclick="TeacherDashboard.setTab('subjects')">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              Subjects
            </a>
            <a class="sidebar-link" onclick="Auth.logout()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              Logout
            </a>
          </nav>
        </aside>

        <div class="main-area">
          <header class="top-header">
            <div class="header-left">
              <h2 class="header-title">
                ${activeTab === 'overview' ? 'Dashboard Overview' : 
                  activeTab === 'batches' ? 'Manage Batches' : 
                  activeTab === 'students' ? 'Enrolled Students' :
                  activeTab === 'materials' ? 'Drive Documents' : 'Subjects'}
              </h2>
            </div>
            <div class="header-right">
              <div class="avatar">${Auth.getProfile()?.full_name?.charAt(0) || 'T'}</div>
            </div>
          </header>

          <div class="page-content">
            ${activeTab === 'overview' ? renderOverview() : 
              activeTab === 'batches' ? renderBatches() : 
              activeTab === 'students' ? renderStudents() :
              activeTab === 'materials' ? renderMaterials() : renderSubjects()}
          </div>
        </div>
      </div>
    `;
  }

  function renderOverview() {
    return `
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon primary">🎓</div>
          <div class="stat-content"><div class="stat-value">${data.students.length}</div><div class="stat-label">Total Students</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon accent">📚</div>
          <div class="stat-content"><div class="stat-value">${data.batches.length}</div><div class="stat-label">Batches</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon info">📖</div>
          <div class="stat-content"><div class="stat-value">${data.subjects.length}</div><div class="stat-label">Subjects</div></div>
        </div>
      </div>
    `;
  }

  function renderBatches() {
    let html = `<div class="flex-between mb-6"><p class="text-secondary">Create and manage your student groups.</p><button class="btn btn-primary" onclick="TeacherDashboard.addBatch()">+ Create Batch</button></div>`;
    if (data.batches.length === 0) {
      html += `<div class="empty-state"><h3>No batches yet</h3><p>Create your first batch to start enrolling students.</p></div>`;
      return html;
    }
    html += `<div class="grid grid-3">${data.batches.map(b => `
      <div class="card">
        <div class="flex-between items-start">
          <div>
            <h4 style="font-size:16px;">${b.name}</h4>
            <p class="text-muted text-sm mt-1">${b.description || 'No description'}</p>
          </div>
          <button class="icon-btn text-danger" onclick="TeacherDashboard.deleteBatch('${b.id}')" title="Delete">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
        <div class="mt-4 pt-3" style="border-top:1px solid var(--border);">
          <span class="text-xs text-muted">Batch ID (শেয়ার করুন):</span>
          <div class="flex-between items-center mt-1">
            <code style="font-size:11px;">${b.id.split('-')[0]}...</code>
            <button class="btn btn-sm btn-ghost" onclick="navigator.clipboard.writeText('${b.id}'); UI.toast('Copied!', 'success');">Copy</button>
          </div>
        </div>
      </div>
    `).join('')}</div>`;
    return html;
  }

  function renderStudents() {
    if (data.students.length === 0) return `<div class="empty-state"><h3>No students enrolled yet</h3><p>Share your batch ID with students so they can enroll.</p></div>`;
    return `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Student Name</th><th>Email</th><th>Batch</th><th>Status</th></tr></thead>
          <tbody>
            ${data.students.map(s => `
              <tr>
                <td><strong>${s.profiles?.full_name || 'Unknown'}</strong></td>
                <td>${s.profiles?.email || 'N/A'}</td>
                <td><span class="badge badge-neutral">${s.batches?.name || 'N/A'}</span></td>
                <td><span class="badge badge-accent">${s.status}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ---- বাকি ফাংশনগুলো আগের মতোই থাকবে ----
  function renderMaterials() { /* আগের কোড */ return ''; }
  function renderSubjects() { /* আগের কোড */ return ''; }
  function setTab(tab) { activeTab = tab; document.getElementById('app').innerHTML = render(); }

  function addBatch() {
    UI.modal({
      title: 'Create New Batch',
      content: `
        <div class="form-group"><label class="form-label">Batch Name</label><input type="text" id="bName" class="form-input" placeholder="e.g. HSC 2026 - Batch A"></div>
        <div class="form-group"><label class="form-label">Description</label><textarea id="bDesc" class="form-textarea" placeholder="Optional"></textarea></div>
        <button class="btn btn-primary btn-block" id="saveBatchBtn">Create</button>
      `,
      size: 'md'
    });
    document.getElementById('saveBatchBtn').addEventListener('click', async () => {
      const name = document.getElementById('bName').value;
      const desc = document.getElementById('bDesc').value;
      if (!name) return UI.toast('Name required', 'error');
      try {
        await DB.addBatch({ name, description: desc });
        UI.toast('Batch created!', 'success');
        document.getElementById('modal-container').innerHTML = '';
        setTab('batches');
      } catch (err) { UI.toast(err.message, 'error'); }
    });
  }

  async function deleteBatch(id) {
    const yes = await UI.confirm({ title: 'Delete Batch?', message: 'This will also remove enrolled students.', danger: true });
    if (yes) {
      await DB.deleteBatch(id);
      UI.toast('Batch deleted', 'success');
      setTab('batches');
    }
  }

  return { render, setTab, addBatch, deleteBatch };
})();