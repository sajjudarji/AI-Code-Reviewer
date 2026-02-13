const express = require('express');
const router = express.Router();
const { getAllUsers, getAllReviews, deleteUser, deleteReviewAdmin } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/users', protect, admin, getAllUsers);
router.get('/reviews', protect, admin, getAllReviews);
router.delete('/users/:id', protect, admin, deleteUser);
router.delete('/reviews/:id', protect, admin, deleteReviewAdmin);

module.exports = router;
