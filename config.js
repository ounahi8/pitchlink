// PitchUp - Shared Supabase Configuration
const SUPABASE_URL = "https://qbvmpauibcrnzqpvcsxk.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_FmLlvaOJ9CnB7LOPNWZ4Rw_rDJ-GvhM";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
