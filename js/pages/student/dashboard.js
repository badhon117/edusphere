/* ============================================
   EduSphere — Student Dashboard (Enrollment System)
   ============================================ */

const StudentDashboard = (() => {
  let activeTab = 'courses';
  let enrollments = [];
  let materialsData = [];

  async function render() {
    window.__pageTitle = 'Student Dashboard';
    try {
      enrollments = await DB.getEnrollmentsForStudent();
      materialsData = await DB.getMaterials();
    } catch (err) { UI.toast('Failed to load', 'error'); }

    return `
      <div class="dashboard-layout">
        <aside class="sidebar">
          <div class="sidebar-brand">
            <span class="brand-mark">E</span>
            <span>EduSphere</span>
          </div>
          <nav class="sidebar-nav">
            <a class="sidebar-link ${activeTab === 'courses' ? 'active' : ''}" onclick="StudentDashboard.setTab('courses')">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              My Courses
            </a>
            <a class="sidebar-link ${activeTab === 'materials' ? 'active' : ''}" onclick="StudentDashboard.setTab('materials')">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
              Study Materials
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
              <h2 class="header-title">${activeTab === 'courses' ? 'My Learning' : 'Study Materials'}</h2>
            </div>
            <div class="header-right">
              <div class="avatar">${Auth.getProfile()?.full_name?.charAt(0) || 'S'}</div>
            </div>
          </header>

          <div class="page-content">
            ${activeTab === 'courses' ? renderCourses() : renderMaterials()}
          </div>
        </div>
      </div>
    `;
  }

  function renderCourses() {
    let html = `<div class="flex-between mb-6"><h3 class="card-title">Enrolled Courses</h3><button class="btn btn-primary btn-sm" onclick="StudentDashboard.joinBatch()">+ Join New Batch</button></div>`;
    
    if (enrollments.length === 0) {
      return html + `<div class="empty-state"><h3>Not enrolled yet</h3><p>Click "Join New Batch" to get started.</p></div>`;
    }

    html += `<div class="grid grid-2">${enrollments.map(e => `
      <div class="card card-hover">
        <div class="stat-icon accent mb-4">📘</div>
        <h4 style="font-size:18px;">${e.batches?.name || 'Unknown Batch'}</h4>
        <p class="text-sm text-muted mt-1">Status: <span class="badge badge-accent">${e.status}</span></p>
      </div>
    `).join('')}</div>`;
    return html;
  }

  function renderMaterials() {
    if (materialsData.length === 0) return `<div class="empty-state"><h3>No materials available</h3></div>`;
    return `<div class="grid grid-2">${materialsData.map(m => `
      <div class="card flex-between items-center">
        <div class="flex items-center gap-3">
          <div class="stat-icon info" style="width:44px;height:44px;border-radius:10px;">📄</div>
          <div>
            <h4 style="font-size:15px; margin-bottom:2px;">${m.title}</h4>
            <span class="text-muted" style="font-size:12px;">${m.program_or_batch || 'General'}</span>
          </div>
        </div>
        <a href="${m.drive_link}" target="_blank" class="btn btn-sm btn-outline">Open</a>
      </div>
    `).join('')}</div>`;
  }

  function setTab(tab) { activeTab = tab; document.getElementById('app').innerHTML = render(); }

  function joinBatch() {
    UI.modal({
      title: 'Join a Batch',
      content: `
        <p class="text-sm text-secondary mb-4">আপনার শিক্ষকের দেওয়া Batch ID এখানে পেস্ট করুন।</p>
        <div class="form-group"><label class="form-label">Batch ID</label><input type="text" id="batchId" class="form-input" placeholder="e.g. 550e8400-e29b-41d4-a716..."></div>
        <button class="btn btn-primary btn-block" id="joinBtn">Join</button>
      `,
      size: 'md'
    });
    document.getElementById('joinBtn').addEventListener('click', async () => {
      const id = document.getElementById('batchId').value.trim();
      if (!id) return UI.toast('Batch ID required', 'error');
      try {
        // টিচারের আইডি বের করা
        const { data: batch, error: bErr } = await supabaseClient.from('batches').select('teacher_id').eq('id', id).single();
        if (bErr || !batch) throw new Error('Invalid Batch ID');
        
        await DB.joinBatch(id, batch.teacher_id);
        UI.toast('Joined successfully!', 'success');
        document.getElementById('modal-container').innerHTML = '';
        setTab('courses');
      } catch (err) { UI.toast(err.message, 'error'); }
    });
  }

  return { render, setTab, joinBatch };
})();