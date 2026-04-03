const User = require('../models/User');
const { sendSuccess, sendError } = require('../utils/responseHelper');

// @route   GET /api/users
// @access  admin only
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    sendSuccess(res, 200, 'Users fetched successfully', users);
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// @route   PATCH /api/users/:id/role
// @access  admin only
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    const validRoles = ['viewer', 'analyst', 'admin'];
    if (!validRoles.includes(role)) {
      return sendError(res, 400, 'Invalid role');
    }

    // Prevent admin from changing their own role
    if (req.params.id === req.user._id.toString()) {
      return sendError(res, 400, 'You cannot change your own role');
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    sendSuccess(res, 200, 'User role updated successfully', user);
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

// @route   DELETE /api/users/:id
// @access  admin only
const deleteUser = async (req, res) => {
  try {
    // Prevent admin from deleting themselves
    if (req.params.id === req.user._id.toString()) {
      return sendError(res, 400, 'You cannot delete your own account');
    }

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    sendSuccess(res, 200, 'User deleted successfully', null);
  } catch (error) {
    sendError(res, 500, error.message);
  }
};

module.exports = { getAllUsers, updateUserRole, deleteUser };