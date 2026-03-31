const router = require('express').Router();
const { register, login, getMe, deleteMyData } = require('../controllers/auth');
const { protect } = require('../middleware/authMiddleware');

router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/auth/me', protect, getMe);

// Deletes all expenses + incomes for the logged-in user on logout
router.delete('/auth/delete-my-data', protect, deleteMyData);

module.exports = router;
