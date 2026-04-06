const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    senha: {
        type: String,
        required: true
    },
    tempoTotalFoco: {
        type: Number,
        default: 0
    },
    ciclosCompletos: {
        type: Number,
        default: 0
    },
    conquistas: {
        primeiroCiclo: { type: Boolean, default: false },
        tresCiclos: { type: Boolean, default: false },
        umaHora: { type: Boolean, default: false },
        duasHoras: { type: Boolean, default: false },
        cincoHoras: { type: Boolean, default: false }
    },
    dataCadastro: {
        type: Date,
        default: Date.now
    },
    ultimoAcesso: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Usuario', UsuarioSchema);