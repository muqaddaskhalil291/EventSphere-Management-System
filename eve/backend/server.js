// =====================================================
// EventSphere Backend — Main Server Entry Point
// =====================================================

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const errorHandler = require('./src/middleware/errorHandler');
const AppError = require('./src/utils/AppError');

// Route imports
const authRoutes         = require('./src/routes/authRoutes');
const userRoutes         = require('./src/routes/userRoutes');
const eventRoutes        = require('./src/routes/eventRoutes');
const sessionRoutes      = require('./src/routes/sessionRoutes');
const registrationRoutes = require('./src/routes/registrationRoutes');
const exhibitorRoutes    = require('./src/routes/exhibitorRoutes');
const attendeeRoutes     = require('./src/routes/attendeeRoutes');
const messageRoutes      = require('./src/routes/messageRoutes');
const notificationRoutes = require('./src/routes/notificationRoutes');
const applicationRoutes  = require('./src/routes/applicationRoutes');
const feedbackRoutes     = require('./src/routes/feedbackRoutes');
const adminRoutes        = require('./src/routes/adminRoutes');

// ── Connect to MongoDB ─────────────────────────────────
connectDB();

const app = express();

const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
  'http://127.0.0.1:5175',
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // allow all localhost origins in dev
    }
  },
  credentials: true,
}));

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ── Health Check ───────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'EventSphere API is running',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// ── API Routes ─────────────────────────────────────────
app.use('/api/auth',          authRoutes);
app.use('/api/users',         userRoutes);
app.use('/api/events',        eventRoutes);
app.use('/api/sessions',      sessionRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/exhibitors',    exhibitorRoutes);
app.use('/api/applications',  applicationRoutes);
app.use('/api/attendees',     attendeeRoutes);
app.use('/api/messages',      messageRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/feedback',      feedbackRoutes);
app.use('/api/admin',         adminRoutes);

// ── 404 Handler ────────────────────────────────────────
app.all('*', (req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found.`, 404));
});

// ── Global Error Handler ───────────────────────────────
app.use(errorHandler);

// ── Start Server ───────────────────────────────────────
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`\n🚀 EventSphere API running on http://localhost:${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`   Health:      http://localhost:${PORT}/api/health\n`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('💥 UNHANDLED REJECTION! Shutting down...');
  console.error(err.name, err.message);
  server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('💥 UNCAUGHT EXCEPTION! Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});
