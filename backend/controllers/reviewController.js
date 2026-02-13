const CodeReview = require('../models/CodeReview');
const { analyzeCode } = require('../services/aiService');

const createReview = async (req, res) => {
    try {
        const { code, language } = req.body;

        if (!code || !language) {
            return res.status(400).json({ message: 'Code and language are required' });
        }

        const reviewResult = await analyzeCode(code, language);

        const review = await CodeReview.create({
            userId: req.user._id,
            code,
            language,
            reviewResult
        });

        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const getUserReviews = async (req, res) => {
    try {
        const reviews = await CodeReview.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const deleteReview = async (req, res) => {
    try {
        const review = await CodeReview.findById(req.params.id);

        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        if (review.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await review.deleteOne();
        res.json({ message: 'Review removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    createReview,
    getUserReviews,
    deleteReview
};
