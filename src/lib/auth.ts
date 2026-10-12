/* Cliente de Autenticação com Supabase Auth */
import { supabase } from './supabase'

export interface Usuario {
  id: string
  nome: string
  email: string
  estuda: string | null
  meta_diaria: string | null
  destino: string | null
  resumo_semanal: number
  criado_em: string
}

const CHAVE_TOKEN = 'focus:token'
const CHAVE_USUARIO = 'focus:usuario'

function formatarUsuario(user: {
  id: string
  email?: string
  created_at?: string
  user_metadata?: Record<string, unknown>
}): Usuario {
  const meta = user.user_metadata || {}
  return {
    id: user.id,
    nome: (meta.nome as string) || user.email?.split('@')[0] || 'Focado',
    email: user.email || '',
    estuda: (meta.estuda as string) ?? null,
    meta_diaria: (meta.meta_diaria as string) ?? null,
    destino: (meta.destino as string) ?? null,
    resumo_semanal: meta.resumo_semanal ? 1 : 0,
    criado_em: user.created_at || new Date().toISOString(),
  }
}

function salvarSessaoLocal(token: string, usuario: Usuario) {
  try {
    localStorage.setItem(CHAVE_TOKEN, token)
    localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario))
  } catch (err) {
    console.error('Erro ao salvar sessão local:', err)
  }
}

export async function cadastrar(dados: {
  nome: string
  email: string
  senha: string
  estuda?: string
  metaDiaria?: string
  destino?: string
  resumoSemanal?: boolean
}): Promise<Usuario> {
  const { data, error } = await supabase.auth.signUp({
    email: dados.email,
    password: dados.senha,
    options: {
      data: {
        nome: dados.nome,
        estuda: dados.estuda ?? null,
        meta_diaria: dados.metaDiaria ?? null,
        destino: dados.destino ?? null,
        resumo_semanal: dados.resumoSemanal ? 1 : 0,
      },
    },
  })

  if (error) {
    throw new Error(error.message)
  }

  if (!data.user) {
    throw new Error('Não foi possível criar a conta. Verifique os dados informados.')
  }

  const usuario = formatarUsuario(data.user)
  if (data.session?.access_token) {
    salvarSessaoLocal(data.session.access_token, usuario)
  } else {
    // Se confirmação de e-mail estiver ativa, salva dados do usuário preliminar
    localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario))
  }

  return usuario
}

export async function entrar(email: string, senha: string): Promise<Usuario> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: senha,
  })

  if (error) {
    if (error.message.includes('Email not confirmed')) {
      throw new Error('Por favor, confirme seu e-mail ou desative a confirmação no painel do Supabase.')
    }
    if (error.message.includes('Invalid login credentials')) {
      throw new Error('E-mail ou senha incorretos.')
    }
    throw new Error(error.message)
  }

  if (!data.user || !data.session) {
    throw new Error('Erro ao iniciar sessão.')
  }

  const usuario = formatarUsuario(data.user)
  salvarSessaoLocal(data.session.access_token, usuario)
  return usuario
}

export async function sair() {
  try {
    await supabase.auth.signOut()
  } finally {
    localStorage.removeItem(CHAVE_TOKEN)
    localStorage.removeItem(CHAVE_USUARIO)
  }
}

export function usuarioAtual(): Usuario | null {
  try {
    const bruto = localStorage.getItem(CHAVE_USUARIO)
    return bruto ? (JSON.parse(bruto) as Usuario) : null
  } catch {
    return null
  }
}

export async function obterUsuarioRemoto(): Promise<Usuario | null> {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const usuario = formatarUsuario(user)
  localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario))
  return usuario
}

export function logado(): boolean {
  return Boolean(localStorage.getItem(CHAVE_TOKEN))
}
