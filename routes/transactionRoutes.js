const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction
} = require('../controllers/transactionController');
const { validateTransaction } = require('../validators/transactionValidator');

router.use(protect);

router.post('/',      authorize('analyst', 'admin'), validateTransaction, createTransaction);
router.get('/',       getTransactions);
router.get('/:id',    getTransactionById);
router.put('/:id',    authorize('analyst', 'admin'), validateTransaction, updateTransaction);
router.delete('/:id', authorize('admin'), deleteTransaction);

module.exports = router;