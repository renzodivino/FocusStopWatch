const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

//servidor express

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Rotas - SEM o /src/
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/pomodoro', require('./routes/pomodoroRoutes'));

app.get('/api/status', (req, res) => {
    res.json({ 
        status: 'online', 
        message: 'API do Pomodoro funcionando!',
        timestamp: new Date().toISOString()
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});