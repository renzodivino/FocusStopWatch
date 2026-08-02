const express = require('express');
const cors = require('cors');
require('dotenv').config();

require('./db'); // cria o banco e a tabela na subida

const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Focus API rodando na porta ${PORT}`);
});
