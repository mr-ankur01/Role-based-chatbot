const chatService = require('../services/chat.service');

const sendMessage = async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) {
            return res.status(400).json({ message: 'Message content is required' });
        }

        // req.user is set by the auth middleware
        const result = await chatService.sendMessage(req.user.id, message);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getHistory = async (req, res) => {
    try {
        const history = await chatService.getHistory(req.user.id);
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const clearHistory = async (req, res) => {
    try {
        await chatService.clearHistory(req.user.id);
        res.json({ message: 'Chat history cleared successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    sendMessage,
    getHistory,
    clearHistory,
};
