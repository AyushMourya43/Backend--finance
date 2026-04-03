const Transaction = require('../models/Transaction');
const { sendSuccess, sendError } = require('../utils/responseHelper');

// @route   GET /api/dashboard/summary
// @access  all roles
const getSummary = async (req, res) => {
  try {
    // Admin sees all, others see only their own
    const matchStage = req.user.role === 'admin' 
      ? {} 
      : { userId: req.user._id };

    const summary = await Transaction.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' }
        }
      }
    ]);

    // Format the result into a clean object
    let totalIncome = 0;
    let totalExpenses = 0;

    summary.forEach(item => {
      if (item._id === 'income')  totalIncome = item.total;
      if (item._id === 'expense') totalExpenses = item.total;
    });

    const balance = totalIncome - totalExpenses;

    sendSuccess(res, 200, 'Summary fetched successfully', {
      totalIncome,
      totalExpenses,
      balance
    });
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// @route   GET /api/dashboard/trends
// @access  analyst, admin
const getTrends = async (req, res) => {
  try {
    const matchStage = req.user.role === 'admin'
      ? {}
      : { userId: req.user._id };

    const trends = await Transaction.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            year:  { $year: '$date' },
            month: { $month: '$date' },
            type:  '$type'
          },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Format into clean monthly breakdown
    const formatted = {};

    trends.forEach(item => {
      const key = `${item._id.year}-${String(item._id.month).padStart(2, '0')}`;
      if (!formatted[key]) {
        formatted[key] = { month: key, income: 0, expenses: 0 };
      }
      if (item._id.type === 'income')  formatted[key].income   = item.total;
      if (item._id.type === 'expense') formatted[key].expenses = item.total;
    });

    const result = Object.values(formatted);

    sendSuccess(res, 200, 'Trends fetched successfully', result);
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

module.exports = { getSummary, getTrends };