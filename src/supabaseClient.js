import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://sexovhulumzdbdgosopt.supabase.co';
const supabaseAnonKey = 'sb_publishable_SExjey70MXpDLcVXcaa3wg_ryn9HV';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);