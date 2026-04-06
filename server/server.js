const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const pomodoroRoutes = require('./routes/pomodoroRoutes');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB conectado com sucesso'))
    .catch(err => console.error('Erro ao conectar MongoDB:', err));

app.use('/api/auth', authRoutes);
app.use('/api/pomodoro', pomodoroRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});