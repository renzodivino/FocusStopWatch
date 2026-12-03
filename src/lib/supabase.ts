import { createClient } from '@supabase/supabase-js'

const DEFAULT_SUPABASE_URL = 'https://sexovlwlumzdbdogsopt.supabase.co'
const DEFAULT_SUPABASE_ANON_KEY = 'sua-anon-key-aqui'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY

if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
  console.warn('Variáveis VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY não configuradas no .env. Usando configuração padrão.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
