/* ============================================
   EduSphere — Auth Service
   ============================================ */

const Auth = (() => {
  let currentUser = null;
  let currentProfile = null;

  // সেশন চেক করা
  async function init() {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (session) {
      currentUser = session.user;
      await fetchProfile();
    }
  }

    // লগইন
  async function login(email, password) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });
    if (error) throw error;
    
    currentUser = data.user;
    await fetchProfile(); // প্রোফাইল আনার চেষ্টা করবে
    
    // যদি প্রোফাইল না পাওয়া যায়, তবে ডিফল্ট 'student' ধরে নেবে
    if (!currentProfile) {
      currentProfile = { role: 'student' }; 
    }
    
    return currentProfile;
  }

  // সাইনআপ
  async function signup(email, password, fullName, role) {
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: role // 'admin', 'teacher', 'student'
        }
      }
    });
    if (error) throw error;
    
    // Supabase-এ ট্রিগার দিয়ে অটোমেটিক প্রোফাইল তৈরি হবে (পরের ধাপে)
    return data;
  }

  // লগআউট
  async function logout() {
    await supabaseClient.auth.signOut();
    currentUser = null;
    currentProfile = null;
    window.location.hash = '#/';
  }

  // ইউজারের প্রোফাইল (রোল) ডাটাবেস থেকে আনা
  async function fetchProfile() {
    if (!currentUser) return null;
    const { data, error } = await supabaseClient
      .from('profiles')
      .select('*')
      .eq('id', currentUser.id)
      .single();
    
    if (!error && data) {
      currentProfile = data;
    }
    return currentProfile;
  }

  function getUser() { return currentUser; }
  function getProfile() { return currentProfile; }
  function isLoggedIn() { return !!currentUser; }

  return { init, login, signup, logout, fetchProfile, getUser, getProfile, isLoggedIn };
})();

