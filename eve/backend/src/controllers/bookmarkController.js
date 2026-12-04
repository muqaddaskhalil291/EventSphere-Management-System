// =====================================================
// Bookmark Controller (Attendee Bookmarks/Favorites)
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const Bookmark = require('../models/Bookmark');

// Helper — get or create bookmark document for user
const getOrCreateBookmark = async (userId) => {
  let bookmark = await Bookmark.findOne({ user: userId });
  if (!bookmark) {
    bookmark = await Bookmark.create({ user: userId, sessions: [], exhibitors: [] });
  }
  return bookmark;
};

// ── GET /api/attendees/me/bookmarks ───────────────────
const getMyBookmarks = asyncHandler(async (req, res) => {
  const bookmark = await getOrCreateBookmark(req.user._id);

  res.status(200).json({
    status: 'success',
    data: {
      bookmarks: {
        sessions: bookmark.sessions,
        exhibitors: bookmark.exhibitors,
      },
    },
  });
});

// ── POST /api/attendees/me/bookmarks/sessions/:sessionId ──
const toggleSessionBookmark = asyncHandler(async (req, res) => {
  const bookmark = await getOrCreateBookmark(req.user._id);
  const { sessionId } = req.params;

  const idx = bookmark.sessions.indexOf(sessionId);
  let action;
  if (idx > -1) {
    bookmark.sessions.splice(idx, 1);
    action = 'removed';
  } else {
    bookmark.sessions.push(sessionId);
    action = 'added';
  }

  await bookmark.save();

  res.status(200).json({
    status: 'success',
    action,
    data: {
      bookmarks: {
        sessions: bookmark.sessions,
        exhibitors: bookmark.exhibitors,
      },
    },
  });
});

// ── POST /api/attendees/me/bookmarks/exhibitors/:exhibitorId ──
const toggleExhibitorFavorite = asyncHandler(async (req, res) => {
  const bookmark = await getOrCreateBookmark(req.user._id);
  const { exhibitorId } = req.params;

  const idx = bookmark.exhibitors.indexOf(exhibitorId);
  let action;
  if (idx > -1) {
    bookmark.exhibitors.splice(idx, 1);
    action = 'removed';
  } else {
    bookmark.exhibitors.push(exhibitorId);
    action = 'added';
  }

  await bookmark.save();

  res.status(200).json({
    status: 'success',
    action,
    data: {
      bookmarks: {
        sessions: bookmark.sessions,
        exhibitors: bookmark.exhibitors,
      },
    },
  });
});

module.exports = { getMyBookmarks, toggleSessionBookmark, toggleExhibitorFavorite };
