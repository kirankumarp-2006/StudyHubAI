import { createClient } from '@supabase/supabase-js';

// Read VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY if available in environment
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;
