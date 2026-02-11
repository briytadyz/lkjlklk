import { createClient } from '@supabase/supabase-js';
// Ensure the path below correctly points to where your file is located
import { Database } from './database.types.ts';

// Use import.meta.env with the VITE_ prefix for Vite apps
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Optional: Add a check to ensure environment variables are loaded correctly
if (!supabaseUrl || !supabaseAnonKey) {
  // Update the error message to match the new variable names
  throw new Error('Missing Supabase environment variables VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY');
}

// Pass the Database type to createClient
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
