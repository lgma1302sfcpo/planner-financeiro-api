// routes/transactions.js
const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');

// Rotas CRUD
router.post('/', transactionController.createTransaction);     // Criar
router.get('/', transactionController.getTransactions);        // Listar todas
router.get('/:id', transactionController.getTransactionById);  // Buscar por ID
router.put('/:id', transactionController.updateTransaction);   // Atualizar
router.delete('/:id', transactionController.deleteTransaction); // Deletar

module.exports = router;
