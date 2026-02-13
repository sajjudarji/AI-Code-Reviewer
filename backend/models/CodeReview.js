const mongoose = require('mongoose');

const codeReviewSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    code: {
        type: String,
        required: true
    },
    language: {
        type: String,
        required: true
    },
    reviewResult: {
        type: Object, // Stores the JSON response from Gemini
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('CodeReview', codeReviewSchema);
