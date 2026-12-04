// =====================================================
// Message Controller
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Message = require('../models/Message');

// ── GET /api/messages/conversations ──────────────────
const getConversations = asyncHandler(async (req, res) => {
  // Get most recent message per unique conversationId for this user
  const conversations = await Message.aggregate([
    {
      $match: {
        $or: [
          { sender: req.user._id },
          { recipient: req.user._id },
        ],
      },
    },
    { $sort: { createdAt: -1 } },
    {
      $group: {
        _id: '$conversationId',
        lastMessage: { $first: '$$ROOT' },
      },
    },
    { $sort: { 'lastMessage.createdAt': -1 } },
    { $replaceRoot: { newRoot: '$lastMessage' } },
    {
      $lookup: {
        from: 'users',
        localField: 'sender',
        foreignField: '_id',
        as: 'senderInfo',
      },
    },
    {
      $lookup: {
        from: 'users',
        localField: 'recipient',
        foreignField: '_id',
        as: 'recipientInfo',
      },
    },
    {
      $project: {
        conversationId: 1,
        body: 1,
        isRead: 1,
        createdAt: 1,
        sender: { $arrayElemAt: ['$senderInfo', 0] },
        recipient: { $arrayElemAt: ['$recipientInfo', 0] },
      },
    },
    {
      $project: {
        conversationId: 1,
        body: 1,
        isRead: 1,
        createdAt: 1,
        'sender._id': 1,
        'sender.name': 1,
        'sender.role': 1,
        'recipient._id': 1,
        'recipient.name': 1,
        'recipient.role': 1,
      },
    },
  ]);

  res.status(200).json({
    status: 'success',
    results: conversations.length,
    data: { conversations },
  });
});

// ── GET /api/messages/conversation/:userId ────────────
const getConversation = asyncHandler(async (req, res) => {
  const ids = [req.user._id.toString(), req.params.userId].sort();
  const conversationId = ids.join('_');

  const messages = await Message.find({ conversationId })
    .populate('sender', 'name role')
    .populate('recipient', 'name role')
    .sort({ createdAt: 1 });

  // Mark messages as read
  await Message.updateMany(
    { conversationId, recipient: req.user._id, isRead: false },
    { isRead: true, readAt: new Date() }
  );

  res.status(200).json({
    status: 'success',
    results: messages.length,
    data: { messages },
  });
});

// ── POST /api/messages ─────────────────────────────────
const sendMessage = asyncHandler(async (req, res, next) => {
  const { recipientId, body, subject } = req.body;

  if (!recipientId || !body) {
    return next(new AppError('Recipient and message body are required.', 400));
  }
  if (recipientId === req.user._id.toString()) {
    return next(new AppError('You cannot message yourself.', 400));
  }

  const message = await Message.create({
    sender: req.user._id,
    recipient: recipientId,
    body,
    subject,
  });

  await message.populate('sender', 'name role');
  await message.populate('recipient', 'name role');

  res.status(201).json({
    status: 'success',
    data: { message },
  });
});

// ── GET /api/messages/unread-count ────────────────────
const getUnreadCount = asyncHandler(async (req, res) => {
  const count = await Message.countDocuments({ recipient: req.user._id, isRead: false });

  res.status(200).json({
    status: 'success',
    data: { unreadCount: count },
  });
});

module.exports = { getConversations, getConversation, sendMessage, getUnreadCount };
