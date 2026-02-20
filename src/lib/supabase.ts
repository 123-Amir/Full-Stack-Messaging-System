import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Email {
  id: number;
  recipient: string;
  subject: string;
  body: string;
  created_at: string;
}

export interface SMS {
  id: number;
  mobile: string;
  message: string;
  created_at: string;
}

export interface WhatsApp {
  id: number;
  number: string;
  message: string;
  created_at: string;
}
