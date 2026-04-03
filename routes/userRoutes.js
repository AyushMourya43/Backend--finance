const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getAllUsers, updateUserRole, deleteUser } = require('../controllers/userController');

// All routes — admin only
router.use(protect);
router.use(authorize('admin'));

router.get('/',           getAllUsers);
router.patch('/:id/role', updateUserRole);
router.delete('/:id',     deleteUser);

module.exports = router;