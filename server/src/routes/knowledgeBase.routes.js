const express = require('express');
const knowledgeBaseController = require('../controllers/knowledgeBase.controller');
const verifyRole = require('../middlewares/auth.middleware');

const router = express.Router();

// Public / User Read Access
router.get('/', verifyRole(['Admin', 'User']), knowledgeBaseController.getAllEntries);
router.get('/:id', verifyRole(['Admin', 'User']), knowledgeBaseController.getEntryById);

// Admin Write Access
router.post('/', verifyRole(['Admin']), knowledgeBaseController.createEntry);
router.put('/:id', verifyRole(['Admin']), knowledgeBaseController.updateEntry);
router.delete('/:id', verifyRole(['Admin']), knowledgeBaseController.deleteEntry);

module.exports = router;
