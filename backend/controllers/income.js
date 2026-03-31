const Income = require('../models/IncomeModel');

// All handlers use req.user._id (injected by authMiddleware)
// so each user only ever sees and modifies their own data.

exports.addIncome = async (req, res) => {
  const { title, amount, category, description, date } = req.body;
  try {
    if (!title || !category || !description || !date) {
      return res.status(400).json({ message: 'All fields are required!' });
    }
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be a positive number!' });
    }

    const income = await Income.create({
      user: req.user._id,   // bind to logged-in user
      title,
      amount: parsedAmount,
      category,
      description,
      date,
    });
    res.status(201).json({ message: 'Income added successfully', income });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

exports.getIncomes = async (req, res) => {
  try {
    // Only fetch incomes belonging to this user
    const incomes = await Income.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(incomes);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.deleteIncome = async (req, res) => {
  const { id } = req.params;
  try {
    // Ensure the income belongs to the requesting user before deleting
    const income = await Income.findOne({ _id: id, user: req.user._id });
    if (!income) {
      return res.status(404).json({ message: 'Income not found or not authorized' });
    }
    await income.deleteOne();
    res.status(200).json({ message: 'Income deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.getIncomeStats = async (req, res) => {
  try {
    const incomes = await Income.find({ user: req.user._id }).sort({ date: -1 });
    const total = incomes.reduce((sum, i) => sum + i.amount, 0);
    const byCategory = incomes.reduce((acc, i) => {
      acc[i.category] = (acc[i.category] || 0) + i.amount;
      return acc;
    }, {});
    res.status(200).json({ total, byCategory, count: incomes.length });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
