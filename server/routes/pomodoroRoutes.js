const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Usuario = require('../models/Usuario');

router.post('/atualizar-tempo', authMiddleware, async (req, res) => {
    try {
        const { tempoAdicional, ciclosAdicionais, conquistas } = req.body;
        const usuarioId = req.usuarioId;

        const usuario = await Usuario.findById(usuarioId);
        if (!usuario) {
            return res.status(404).json({ error: 'Usuário não encontrado' });
        }

        usuario.tempoTotalFoco += tempoAdicional;
        usuario.ciclosCompletos += ciclosAdicionais;
        
        if (conquistas) {
            usuario.conquistas = { ...usuario.conquistas, ...conquistas };
        }
        
        usuario.ultimoAcesso = new Date();
        await usuario.save();

        res.json({
            success: true,
            tempoTotalFoco: usuario.tempoTotalFoco,
            ciclosCompletos: usuario.ciclosCompletos,
            conquistas: usuario.conquistas
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao atualizar tempo' });
    }
});

router.get('/ranking', async (req, res) => {
    try {
        const ranking = await Usuario.find({}, 'nome email tempoTotalFoco ciclosCompletos')
            .sort({ tempoTotalFoco: -1 })
            .limit(50);
        
        res.json(ranking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao buscar ranking' });
    }
});

router.get('/usuario/perfil', authMiddleware, async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.usuarioId, '-senha');
        if (!usuario) {
            return res.status(404).json({ error: 'Usuário não encontrado' });
        }
        res.json({ usuario });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao buscar usuário' });
    }
});

module.exports = router;