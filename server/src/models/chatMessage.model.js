const mongoose = require('mongoose');

const chatMessageSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    message: {
        type: String,
        required: true,
    },
    sender: {
        type: String,
        enum: ['User', 'Bot'],
        required: true,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('ChatMessage', chatMessageSchema);
