// controllers/transactionController.js
const Transaction = require('../models/Transaction');

// 🔹 Criar nova transação
exports.createTransaction = async (req, res) => {
    try {
        const transaction = new Transaction(req.body);
        const savedTransaction = await transaction.save();
        res.status(201).json(savedTransaction);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao criar transação' });
    }
};

// 🔹 Listar todas as transações
exports.getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find().sort({ date: -1 });
        res.json(transactions);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao buscar transações' });
    }
};

// 🔹 Buscar uma transação específica
exports.getTransactionById = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);
        if (!transaction) {
            return res.status(404).json({ message: 'Transação não encontrada' });
        }
        res.json(transaction);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao buscar transação' });
    }
};

// 🔹 Atualizar transação
exports.updateTransaction = async (req, res) => {
    try {
        const updatedTransaction = await Transaction.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedTransaction) {
            return res.status(404).json({ message: 'Transação não encontrada' });
        }
        res.json(updatedTransaction);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao atualizar transação' });
    }
};

// 🔹 Deletar transação
exports.deleteTransaction = async (req, res) => {
    try {
        const deletedTransaction = await Transaction.findByIdAndDelete(req.params.id);
        if (!deletedTransaction) {
            return res.status(404).json({ message: 'Transação não encontrada' });
        }
        res.json({ message: 'Transação removida com sucesso' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao deletar transação' });
    }
};
