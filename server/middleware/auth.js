const jwt = require('jsonwebtoken');

//os middleware sao funcoes que interceptam req para adicionar funcionalidades de logging(registrar requisicoes)
//validacao de dados
//tratamento de erros
// cors(permitir requisicoes de outros dominios)

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: 'Token não fornecido' });
    }

    const parts = authHeader.split(' ');

    if (parts.length !== 2) {
        return res.status(401).json({ message: 'Token mal formatado' });
    }

    const [scheme, token] = parts;

    if (!/^Bearer$/i.test(scheme)) {
        return res.status(401).json({ message: 'Token mal formatado' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ 
                message: 'Token inválido' 
            });
        }

        req.userId = decoded.id;
        next();
    });
};