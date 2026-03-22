const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// Middleware de autenticação para todas as rotas daqui
router.use(authMiddleware);

// Rota de teste protegida
router.get('/teste', (req, res) => {
    res.json({ 
        message: 'Rota protegida funcionando!',
        userId: req.userId,
        timestamp: new Date().toISOString()
    });
});

module.exports = router;