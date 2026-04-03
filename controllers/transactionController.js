const Transaction = require('../models/Transaction');
const { sendSuccess, sendError } = require('../utils/responseHelper');

// @route   POST /api/transactions
// @access  analyst, admin
const createTransaction = async (req, res) => {
  try {
    const { type, category, amount, description, date } = req.body;

    const transaction = await Transaction.create({
      userId: req.user._id,   // comes from authMiddleware
      type,
      category,
      amount,
      description,
      date
    });

    sendSuccess(res, 201, 'Transaction created successfully', transaction);
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// @route   GET /api/transactions
// @access  all roles
const getTransactions = async (req, res) => {
  try {
    // Admin sees all transactions, others see only their own
    const filter = req.user.role === 'admin' ? {} : { userId: req.user._id };

    const transactions = await Transaction.find(filter)
      .sort({ date: -1 });  // newest first

    sendSuccess(res, 200, 'Transactions fetched successfully', transactions);
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// @route   GET /api/transactions/:id
// @access  all roles
const getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return sendError(res, 404, 'Transaction not found');
    }

    // Viewers/analysts can only see their own
    if (req.user.role !== 'admin' &&
        transaction.userId.toString() !== req.user._id.toString()) {
      return sendError(res, 403, 'Not authorized to view this transaction');
    }

    sendSuccess(res, 200, 'Transaction fetched successfully', transaction);
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// @route   PUT /api/transactions/:id
// @access  analyst, admin
const updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return sendError(res, 404, 'Transaction not found');
    }

    // Only owner or admin can update
    if (req.user.role !== 'admin' &&
        transaction.userId.toString() !== req.user._id.toString()) {
      return sendError(res, 403, 'Not authorized to update this transaction');
    }

    const updated = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }  // return updated doc + run schema validations
    );

    sendSuccess(res, 200, 'Transaction updated successfully', updated);
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// @route   DELETE /api/transactions/:id
// @access  admin only
const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return sendError(res, 404, 'Transaction not found');
    }

    await transaction.deleteOne();

    sendSuccess(res, 200, 'Transaction deleted successfully', null);
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

module.exports = {
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction
};