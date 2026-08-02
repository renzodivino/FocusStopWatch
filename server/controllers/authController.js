const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');

const SEM_SENHA = 'id, nome, email, estuda, meta_diaria, destino, resumo_semanal, criado_em';

function assinarToken(usuario) {
  return jwt.sign({ id: usuario.id, email: usuario.email }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
}

function publico(usuario) {
  const { senha_hash, ...resto } = usuario;
  return resto;
}

exports.register = async (req, res) => {
  try {
    const { nome, email, senha, estuda, metaDiaria, destino, resumoSemanal } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({ error: 'Nome, e-mail e senha são obrigatórios' });
    }
    if (senha.length < 6) {
      return res.status(400).json({ error: 'A senha precisa de pelo menos 6 caracteres' });
    }

    const existente = db.prepare('SELECT id FROM usuarios WHERE email = ?').get(email);
    if (existente) {
      return res.status(400).json({ error: 'Email já cadastrado' });
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    const info = db
      .prepare(
        `INSERT INTO usuarios (nome, email, senha_hash, estuda, meta_diaria, destino, resumo_semanal)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(nome, email, senhaHash, estuda ?? null, metaDiaria ?? null, destino ?? null, resumoSemanal ? 1 : 0);

    const usuario = db
      .prepare(`SELECT ${SEM_SENHA} FROM usuarios WHERE id = ?`)
      .get(info.lastInsertRowid);

    res.status(201).json({ success: true, token: assinarToken(usuario), usuario });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao cadastrar usuário' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    const usuario = db.prepare('SELECT * FROM usuarios WHERE email = ?').get(email ?? '');
    if (!usuario) {
      return res.status(401).json({ error: 'Email ou senha inválidos' });
    }

    const senhaValida = await bcrypt.compare(senha ?? '', usuario.senha_hash);
    if (!senhaValida) {
      return res.status(401).json({ error: 'Email ou senha inválidos' });
    }

    res.json({ success: true, token: assinarToken(usuario), usuario: publico(usuario) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao fazer login' });
  }
};

exports.perfil = (req, res) => {
  const usuario = db.prepare(`SELECT ${SEM_SENHA} FROM usuarios WHERE id = ?`).get(req.usuarioId);
  if (!usuario) {
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }
  res.json({ usuario });
};
