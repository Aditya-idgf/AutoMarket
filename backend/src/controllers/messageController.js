const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const Car = require('../models/Car');
const { successResponse, errorResponse } = require('../utils/responseHandler');

// @desc    Get all conversations for the logged in user
// @route   GET /api/messages/conversations
// @access  Private
const getConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user.id
    })
      .populate('participants', 'name email')
      .populate('listing', 'brand model images price')
      .sort({ lastMessageAt: -1 });

    successResponse(res, 200, 'Conversations fetched successfully', conversations);
  } catch (error) {
    next(error);
  }
};

// @desc    Get messages for a conversation
// @route   GET /api/messages/conversations/:id
// @access  Private
const getMessages = async (req, res, next) => {
  try {
    const conversation = await Conversation.findById(req.params.id);
    
    if (!conversation) {
      return errorResponse(res, 404, 'Conversation not found');
    }

    // Verify participation
    if (!conversation.participants.includes(req.user.id)) {
      return errorResponse(res, 403, 'Not authorized to view this conversation');
    }

    const messages = await Message.find({ conversationId: conversation._id }).sort({ createdAt: 1 });

    // Mark unread messages as read (where sender is not the current user)
    await Message.updateMany(
      { conversationId: conversation._id, sender: { $ne: req.user.id }, read: false },
      { $set: { read: true } }
    );

    successResponse(res, 200, 'Messages fetched successfully', { conversation, messages });
  } catch (error) {
    next(error);
  }
};

// @desc    Send a message
// @route   POST /api/messages
// @access  Private
const sendMessage = async (req, res, next) => {
  try {
    const { receiverId, listingId, content, conversationId } = req.body;

    if (!content) {
      return errorResponse(res, 400, 'Message content is required');
    }

    let conversation;

    // If conversationId is provided, we use it
    if (conversationId) {
      conversation = await Conversation.findById(conversationId);
      if (!conversation) return errorResponse(res, 404, 'Conversation not found');
      if (!conversation.participants.includes(req.user.id)) {
        return errorResponse(res, 403, 'Not authorized to send messages to this conversation');
      }
    } else {
      // Otherwise find or create based on participants and listing
      if (!receiverId || !listingId) {
        return errorResponse(res, 400, 'receiverId and listingId are required to start a conversation');
      }
      
      if (receiverId === req.user.id) {
        return errorResponse(res, 400, 'You cannot message yourself');
      }

      conversation = await Conversation.findOne({
        participants: { $all: [req.user.id, receiverId] },
        listing: listingId
      });

      if (!conversation) {
        conversation = await Conversation.create({
          participants: [req.user.id, receiverId],
          listing: listingId
        });
      }
    }

    // Create the message
    const message = await Message.create({
      conversationId: conversation._id,
      sender: req.user.id,
      content
    });

    // Update conversation
    conversation.lastMessage = content;
    conversation.lastMessageAt = Date.now();
    await conversation.save();

    // Populate the message to return with sender details
    await message.populate('sender', 'name email');

    // Emit via Socket.io if available
    const io = req.app.get('io');
    if (io) {
      // Find receiver ID from participants array
      const receiver = conversation.participants.find(p => p.toString() !== req.user.id.toString());
      if (receiver) {
        io.to(receiver.toString()).emit('newMessage', message);
        io.to(req.user.id.toString()).emit('newMessage', message); // also send to self
      }
    }

    successResponse(res, 201, 'Message sent successfully', message);
  } catch (error) {
    next(error);
  }
};

// @desc    Get unread count
// @route   GET /api/messages/unread
// @access  Private
const getUnreadCount = async (req, res, next) => {
  try {
    // Find all conversations for user
    const conversations = await Conversation.find({ participants: req.user.id }).select('_id');
    const convIds = conversations.map(c => c._id);

    const count = await Message.countDocuments({
      conversationId: { $in: convIds },
      sender: { $ne: req.user.id },
      read: false
    });

    successResponse(res, 200, 'Unread count fetched', { count });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getConversations,
  getMessages,
  sendMessage,
  getUnreadCount
};
