const mongoose = require('mongoose');

const knowledgeBaseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    content: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    tags: [{
        type: String,
    }],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Assuming you have a User model, or will have one
        required: false, // Optional for now if User model isn't strictly linked yet
    },
}, {
    timestamps: true,
});

// If mongoose is not actually connected, this model won't do much but defines the structure.
// For the purpose of this mock/demo without a real DB connection, we might rely on the service to mock behavior if DB fails.
// But standard practice is to export the model.

let KnowledgeBase;
try {
    KnowledgeBase = mongoose.model('KnowledgeBase');
} catch (error) {
    KnowledgeBase = mongoose.model('KnowledgeBase', knowledgeBaseSchema);
}

module.exports = KnowledgeBase;
