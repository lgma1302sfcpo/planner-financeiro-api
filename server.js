require('dotenv').config({ path: __dirname + '/.env' });

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const transactionRoutes = require('./routes/transactions');
app.use('/api/transactions', transactionRoutes);

app.get('/', (req, res) => res.send('API do Planner Financeiro funcionando 🚀'));

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ Conectado ao MongoDB');
        app.listen(process.env.PORT || 3000, () =>
            console.log(`🚀 Servidor rodando na porta ${process.env.PORT || 3000}`)
        );
    })
    .catch((err) => console.error('Erro ao conectar no MongoDB:', err));
