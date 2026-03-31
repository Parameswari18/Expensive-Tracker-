const Expense = require('../models/ExpenseModel');

// All handlers use req.user._id (injected by authMiddleware)
// so each user only ever sees and modifies their own data.

exports.addExpense = async (req, res) => {
  const { title, amount, category, description, date } = req.body;
  try {
    if (!title || !category || !description || !date) {
      return res.status(400).json({ message: 'All fields are required!' });
    }
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be a positive number!' });
    }

    const expense = await Expense.create({
      user: req.user._id,   // bind to logged-in user
      title,
      amount: parsedAmount,
      category,
      description,
      date,
    });
    res.status(201).json({ message: 'Expense added successfully', expense });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

exports.getExpenses = async (req, res) => {
  try {
    // Only fetch expenses belonging to this user
    const expenses = await Expense.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.deleteExpense = async (req, res) => {
  const { id } = req.params;
  try {
    // Ensure the expense belongs to the requesting user before deleting
    const expense = await Expense.findOne({ _id: id, user: req.user._id });
    if (!expense) {
      return res.status(404).json({ message: 'Expense not found or not authorized' });
    }
    await expense.deleteOne();
    res.status(200).json({ message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.getExpenseStats = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 });
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const byCategory = expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {});
    res.status(200).json({ total, byCategory, count: expenses.length });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
