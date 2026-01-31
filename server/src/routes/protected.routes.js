const express = require('express');
const verifyRole = require('../middlewares/auth.middleware');

const router = express.Router();

// Public route (for testing/generating token - normally this would be in auth.routes)
// NOTE: In a real app, do NOT expose a token generator like this without auth!
// This is strictly for demonstration purposes as requested.
const jwt = require('jsonwebtoken');
router.get('/generate-token/:role', (req, res) => {
    const { role } = req.params;
    const token = jwt.sign({ id: 1, username: 'testuser', role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
});

// Admin only route
router.get('/admin', verifyRole(['Admin']), (req, res) => {
    res.json({ message: 'Welcome Admin', user: req.user });
});

// User or Admin route
router.get('/user', verifyRole(['User', 'Admin']), (req, res) => {
    res.json({ message: 'Welcome User', user: req.user });
});

module.exports = router;
