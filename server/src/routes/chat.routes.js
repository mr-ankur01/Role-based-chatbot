const express = require('express');
const chatController = require('../controllers/chat.controller');
const verifyRole = require('../middlewares/auth.middleware');

const router = express.Router();

// Apply authentication to all chat routes
// verifyRole() with empty args just checks for valid token (no specific role required)
router.use(verifyRole());

router.post('/message', chatController.sendMessage);
router.get('/history', chatController.getHistory);
router.delete('/history', chatController.clearHistory);

module.exports = router;
