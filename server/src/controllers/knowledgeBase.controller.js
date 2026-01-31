const knowledgeBaseService = require('../services/knowledgeBase.service');

const createEntry = async (req, res) => {
    try {
        const entry = await knowledgeBaseService.createEntry({ ...req.body, createdBy: req.user?.id });
        res.status(201).json(entry);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getAllEntries = async (req, res) => {
    try {
        const entries = await knowledgeBaseService.getAllEntries();
        res.json(entries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEntryById = async (req, res) => {
    try {
        const entry = await knowledgeBaseService.getEntryById(req.params.id);
        if (!entry) return res.status(404).json({ message: 'Entry not found' });
        res.json(entry);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateEntry = async (req, res) => {
    try {
        const entry = await knowledgeBaseService.updateEntry(req.params.id, req.body);
        if (!entry) return res.status(404).json({ message: 'Entry not found' });
        res.json(entry);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteEntry = async (req, res) => {
    try {
        const entry = await knowledgeBaseService.deleteEntry(req.params.id);
        if (!entry) return res.status(404).json({ message: 'Entry not found' });
        res.json({ message: 'Entry deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createEntry,
    getAllEntries,
    getEntryById,
    updateEntry,
    deleteEntry
};
