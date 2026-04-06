const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        
        const usuarioExistente = await Usuario.findOne({ email });
        if (usuarioExistente) {
            return res.status(400).json({ error: 'Email já cadastrado' });
        }
        
        const hashedSenha = await bcrypt.hash(senha, 10);
        
        const usuario = new Usuario({
            nome,
            email,
            senha: hashedSenha
        });
        
        await usuario.save();
        
        const token = jwt.sign(
            { id: usuario._id, email: usuario.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
        
        res.status(201).json({
            success: true,
            token,
            usuario: {
                id: usuario._id,
                nome: usuario.nome,
                email: usuario.email,
                tempoTotalFoco: usuario.tempoTotalFoco,
                ciclosCompletos: usuario.ciclosCompletos,
                conquistas: usuario.conquistas
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao cadastrar usuário' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;
        
        const usuario = await Usuario.findOne({ email });
        if (!usuario) {
            return res.status(401).json({ error: 'Email ou senha inválidos' });
        }
        
        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        if (!senhaValida) {
            return res.status(401).json({ error: 'Email ou senha inválidos' });
        }
        
        usuario.ultimoAcesso = new Date();
        await usuario.save();
        
        const token = jwt.sign(
            { id: usuario._id, email: usuario.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
        
        res.json({
            success: true,
            token,
            usuario: {
                id: usuario._id,
                nome: usuario.nome,
                email: usuario.email,
                tempoTotalFoco: usuario.tempoTotalFoco,
                ciclosCompletos: usuario.ciclosCompletos,
                conquistas: usuario.conquistas
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao fazer login' });
    }
};