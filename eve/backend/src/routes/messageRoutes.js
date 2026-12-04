const express = require('express');
const { getConversations, getConversation, sendMessage, getUnreadCount } = require('../controllers/messageController');
const protect = require('../middleware/protect');

const router = express.Router();

router.use(protect);

router.get('/conversations', getConversations);
router.get('/unread-count', getUnreadCount);
router.get('/conversation/:userId', getConversation);
router.post('/', sendMessage);

module.exports = router;
