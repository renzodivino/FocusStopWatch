const Usuario = require('../models/Usuario');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');

exports.registrar = async (req, res) => {
    try {
        // Codigo assincrono
        const { username, email, password } = req.body;

        if( !email || !email.includes('@')){
            return res.status(400).json({
                message: 'Email invalido'
            })
        }

        if(!password || password.length < 6){
            return res.status(400).json({
                message: 'a senha deve ter no minimo 6 caracteres'
            })
        }


        if (!username || !email || !password) {
            return res.status(400).json({ 
                message: 'Todos os campos são obrigatórios' 
            });
        }
        // Aguarda a busca no banco de dados
        const existe = await Usuario.findOne({
            where: {
                [Op.or]: [{ username }, { email }]
            }
        });

        if (existe) {
            return res.status(400).json({ 
                message: 'Usuário ou email já existe' 
            });
        }
        // Aguarda a criação do usuário
        const usuario = await Usuario.create({ 
            username, 
            email, 
            password 
        });

        const token = jwt.sign(
            { id: usuario.id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'Usuário criado com sucesso',
            token,
            user: {
                id: usuario.id,
                username: usuario.username,
                email: usuario.email
            }
        });

    } catch (error) {
        //o catch vai capturar cada erro que ocorrer nas operacoes async
        console.error('Erro no registro:', error);
        res.status(500).json({ 
            message: 'Erro interno do servidor',
            error: error.message 
        });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ 
                message: 'Usuário e senha são obrigatórios' 
            });
        }

        const usuario = await Usuario.findOne({ 
            where: { username } 
        });

        if (!usuario) {
            return res.status(401).json({ 
                message: 'Credenciais inválidas' 
            });
        }

        const valido = await usuario.validarSenha(password);

        if (!valido) {
            return res.status(401).json({ 
                message: 'Credenciais inválidas' 
            });
        }

        const token = jwt.sign(
            { id: usuario.id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            message: 'Login realizado com sucesso',
            token,
            user: {
                id: usuario.id,
                username: usuario.username,
                email: usuario.email
            }
        });

    } catch (error) {
        console.error('Erro no login:', error);
        res.status(500).json({ 
            message: 'Erro interno do servidor' 
        });
    }
};