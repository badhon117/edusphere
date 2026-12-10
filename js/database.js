/* ============================================
   EduSphere — Database Service
   ============================================ */

const DB = (() => {
  // ===== MATERIALS =====
  async function getMaterials() {
    const { data, error } = await supabaseClient.from('materials').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  }
  async function addMaterial(material) {
    const user = Auth.getUser();
    const { data, error } = await supabaseClient.from('materials').insert([{ ...material, teacher_id: user.id }]).select();
    if (error) throw error;
    return data[0];
  }

  // ===== SUBJECTS =====
  async function getSubjects() {
    const { data, error } = await supabaseClient.from('subjects').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  }
  async function addSubject(subject) {
    const user = Auth.getUser();
    const { data, error } = await supabaseClient.from('subjects').insert([{ ...subject, teacher_id: user.id }]).select();
    if (error) throw error;
    return data[0];
  }

  // ===== BATCHES =====
  async function getMyBatches() {
    const user = Auth.getUser();
    const { data, error } = await supabaseClient.from('batches').select('*').eq('teacher_id', user.id).order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  }
  async function addBatch(batch) {
    const user = Auth.getUser();
    const { data, error } = await supabaseClient.from('batches').insert([{ ...batch, teacher_id: user.id }]).select();
    if (error) throw error;
    return data[0];
  }
  async function deleteBatch(id) {
    const { error } = await supabaseClient.from('batches').delete().eq('id', id);
    if (error) throw error;
  }

  // ===== ENROLLMENTS =====
  async function getEnrollmentsForTeacher() {
    const user = Auth.getUser();
    // ব্যাচ এবং স্টুডেন্টের প্রোফাইল জয়েন করে ডেটা আনা
    const { data, error } = await supabaseClient
      .from('enrollments')
      .select('*, batches(name), profiles(full_name, email)')
      .eq('teacher_id', user.id);
    if (error) throw error;
    return data;
  }

  async function getEnrollmentsForStudent() {
    const user = Auth.getUser();
    const { data, error } = await supabaseClient
      .from('enrollments')
      .select('*, batches(name), subjects(name)')
      .eq('student_id', user.id);
    if (error) throw error;
    return data;
  }

  // স্টুডেন্ট নিজে কোনো ব্যাচে জয়েন করবে (ব্যাচ আইডি দিয়ে)
  async function joinBatch(batchId, teacherId) {
    const user = Auth.getUser();
    const { error } = await supabaseClient
      .from('enrollments')
      .insert([{ batch_id: batchId, student_id: user.id, teacher_id: teacherId, status: 'active' }]);
    if (error) throw error;
  }

  return { 
    getMaterials, addMaterial, 
    getSubjects, addSubject, 
    getMyBatches, addBatch, deleteBatch,
    getEnrollmentsForTeacher, getEnrollmentsForStudent, joinBatch 
  };
})();