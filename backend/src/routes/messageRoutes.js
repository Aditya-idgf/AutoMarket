const express = require('express');
const { 
  getConversations, 
  getMessages, 
  sendMessage,
  getUnreadCount
} = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.route('/conversations')
  .get(getConversations);

router.route('/conversations/:id')
  .get(getMessages);

router.route('/')
  .post(sendMessage);

router.route('/unread')
  .get(getUnreadCount);

module.exports = router;
