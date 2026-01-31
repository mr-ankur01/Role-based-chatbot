const KnowledgeBase = require('../models/knowledgeBase.model');

// Create a new entry
const createEntry = async (data) => {
    // Check if we are connected to DB, if not return mock or throw error
    // For this scaffold, we assume connection or handle graceful fail
    const entry = new KnowledgeBase(data);
    return await entry.save();
};

// Get all entries
const getAllEntries = async (filter = {}) => {
    return await KnowledgeBase.find(filter).sort({ createdAt: -1 });
};

// Get entry by ID
const getEntryById = async (id) => {
    return await KnowledgeBase.findById(id);
};

// Update entry
const updateEntry = async (id, data) => {
    return await KnowledgeBase.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

// Delete entry
const deleteEntry = async (id) => {
    return await KnowledgeBase.findByIdAndDelete(id);
};

module.exports = {
    createEntry,
    getAllEntries,
    getEntryById,
    updateEntry,
    deleteEntry
};
