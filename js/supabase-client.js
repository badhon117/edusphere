/* ============================================
   EduSphere — Supabase Client
   ============================================ */

// Supabase ইনিশিয়ালাইজ করা হচ্ছে
const supabaseClient = supabase.createClient(
  CONFIG.SUPABASE_URL,
  CONFIG.SUPABASE_ANON_KEY
);

