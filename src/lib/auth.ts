/* Cliente de Autenticação — API Local (/api/auth) com fallback para Supabase */
import { supabase } from './supabase'

export interface Usuario {
  id: string | number
  nome: string
  email: string
  estuda: string | null
  meta_diaria: string | null
  destino: string | null
  resumo_semanal: number
  criado_em: string
}

interface RespostaAuth {
  success: boolean
  token: string
  usuario: Usuario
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

async function chamarApiLocal<T>(rota: string, corpo: unknown): Promise<T> {
  let resp: Response
  try {
    resp = await fetch(`/api/auth/${rota}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
    })
  } catch {
    throw new Error('Sem conexão com a API local')
  }
  // Sem back-end (ex.: site estático no Vercel) a resposta não é JSON — cai para o Supabase
  if (!(resp.headers.get('content-type') ?? '').includes('application/json')) {
    throw new Error('Sem conexão com a API local')
  }
  const dados = await resp.json().catch(() => ({}))
  if (!resp.ok) {
    throw new Error((dados as { error?: string }).error ?? 'Erro na requisição')
  }
  return dados as T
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
  // 1. Tenta API do back-end local primeiro
  try {
    const r = await chamarApiLocal<RespostaAuth>('register', dados)
    salvarSessaoLocal(r.token, r.usuario)
    return r.usuario
  } catch (localErr) {
    // Se o backend local respondeu com erro de validação (ex: email duplicado), repassa
    if (localErr instanceof Error && !localErr.message.includes('Failed to fetch') && !localErr.message.includes('conexão')) {
      throw localErr
    }

    // 2. Tenta Supabase apenas se a API local estiver inacessível
    try {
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

      if (error) throw new Error(error.message)
      if (!data.user) throw new Error('Não foi possível criar a conta. Verifique os dados informados.')

      const usuario = formatarUsuario(data.user)
      if (data.session?.access_token) {
        salvarSessaoLocal(data.session.access_token, usuario)
      } else {
        localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario))
      }
      return usuario
    } catch (supabaseErr) {
      // Mostra o erro real do Supabase (ex.: senha incorreta) em vez do erro de conexão local
      throw supabaseErr instanceof Error ? supabaseErr : localErr
    }
  }
}

export async function entrar(email: string, senha: string): Promise<Usuario> {
  // 1. Tenta API do back-end local primeiro
  try {
    const r = await chamarApiLocal<RespostaAuth>('login', { email, senha })
    salvarSessaoLocal(r.token, r.usuario)
    return r.usuario
  } catch (localErr) {
    // Se foi erro de credenciais inválidas na API local, repassa
    if (localErr instanceof Error && !localErr.message.includes('Failed to fetch') && !localErr.message.includes('conexão')) {
      throw localErr
    }

    // 2. Tenta Supabase se API local não estiver acessível
    try {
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
    } catch (supabaseErr) {
      // Mostra o erro real do Supabase (ex.: senha incorreta) em vez do erro de conexão local
      throw supabaseErr instanceof Error ? supabaseErr : localErr
    }
  }
}

export async function sair() {
  try {
    await supabase.auth.signOut().catch(() => {})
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
  const local = usuarioAtual()
  if (local) return local
  try {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null
    const usuario = formatarUsuario(user)
    localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario))
    return usuario
  } catch {
    return null
  }
}

export function logado(): boolean {
  return Boolean(localStorage.getItem(CHAVE_TOKEN))
}
