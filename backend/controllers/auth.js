const jwt = require('jsonwebtoken');
const User = require('../models/UserModel');
const Expense = require('../models/ExpenseModel');
const Income = require('../models/IncomeModel');

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// @route  POST /api/v1/auth/register
exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }
    const user = await User.create({ name, email, password });
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// @route  POST /api/v1/auth/login
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

// @route  GET /api/v1/auth/me
exports.getMe = async (req, res) => {
  res.status(200).json(req.user);
};

// @route  DELETE /api/v1/auth/delete-my-data
// Permanently deletes ALL expenses and incomes for the logged-in user.
// The user account itself is kept — only transaction data is removed.
exports.deleteMyData = async (req, res) => {
  try {
    const userId = req.user._id;
    const [expenseResult, incomeResult] = await Promise.all([
      Expense.deleteMany({ user: userId }),
      Income.deleteMany({ user: userId }),
    ]);
    res.status(200).json({
      message: 'All your data has been deleted successfully',
      deletedExpenses: expenseResult.deletedCount,
      deletedIncomes: incomeResult.deletedCount,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Failed to delete data' });
  }
};
