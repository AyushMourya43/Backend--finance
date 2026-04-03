const { body, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg
    });
  }
  next();
};

const validateTransaction = [
  body('type')
    .isIn(['income', 'expense']).withMessage('Type must be income or expense'),

  body('category')
    .trim()
    .notEmpty().withMessage('Category is required'),

  body('amount')
    .isFloat({ min: 0 }).withMessage('Amount must be a positive number'),

  handleValidation
];

module.exports = { validateTransaction };