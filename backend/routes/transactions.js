const router = require('express').Router();
const { addIncome, getIncomes, deleteIncome, getIncomeStats } = require('../controllers/income');
const { addExpense, getExpenses, deleteExpense, getExpenseStats } = require('../controllers/expense');
const { protect } = require('../middleware/authMiddleware');

// All transaction routes are protected — require valid JWT
router.post('/add-income', protect, addIncome);
router.get('/get-incomes', protect, getIncomes);
router.delete('/delete-income/:id', protect, deleteIncome);
router.get('/income-stats', protect, getIncomeStats);

router.post('/add-expense', protect, addExpense);
router.get('/get-expenses', protect, getExpenses);
router.delete('/delete-expense/:id', protect, deleteExpense);
router.get('/expense-stats', protect, getExpenseStats);

module.exports = router;
