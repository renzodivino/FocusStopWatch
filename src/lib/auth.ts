/* Cliente da Focus API — cadastro, login e sessão no localStorage */

export interface Usuario {
  id: number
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

async function chamar<T>(rota: string, corpo: unknown): Promise<T> {
  const resp = await fetch(`/api/auth/${rota}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(corpo),
  })
  const dados = await resp.json().catch(() => ({}))
  if (!resp.ok) {
    throw new Error((dados as { error?: string }).error ?? 'Erro de conexão com a API')
  }
  return dados as T
}

function guardarSessao(r: RespostaAuth) {
  localStorage.setItem(CHAVE_TOKEN, r.token)
  localStorage.setItem(CHAVE_USUARIO, JSON.stringify(r.usuario))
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
  const r = await chamar<RespostaAuth>('register', dados)
  guardarSessao(r)
  return r.usuario
}

export async function entrar(email: string, senha: string): Promise<Usuario> {
  const r = await chamar<RespostaAuth>('login', { email, senha })
  guardarSessao(r)
  return r.usuario
}

export function sair() {
  localStorage.removeItem(CHAVE_TOKEN)
  localStorage.removeItem(CHAVE_USUARIO)
}

export function usuarioAtual(): Usuario | null {
  try {
    const bruto = localStorage.getItem(CHAVE_USUARIO)
    return bruto ? (JSON.parse(bruto) as Usuario) : null
  } catch {
    return null
  }
}

export function logado(): boolean {
  return Boolean(localStorage.getItem(CHAVE_TOKEN))
}
