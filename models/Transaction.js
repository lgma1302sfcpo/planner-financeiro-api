// models/Transaction.js
const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    type: {
        type: String,
        enum: ['entrada', 'saida'], // entrada = receita / saída = despesa
        required: true,
    },
    category: {
        type: String,
        required: false,
    },
    date: {
        type: Date,
        default: Date.now,
    },
    userId: {
        type: String, // futuramente pode referenciar um usuário
        required: false,
    }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);
