const express = require('express');
const protectedRoutes = require('./protected.routes');
const knowledgeBaseRoutes = require('./knowledgeBase.routes');
const authRoutes = require('./auth.routes');
const chatRoutes = require('./chat.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/secure', protectedRoutes);
router.use('/knowledge-base', knowledgeBaseRoutes);
router.use('/chat', chatRoutes);

module.exports = router;
