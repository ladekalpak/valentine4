import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/valentine-couples';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  });

// Mongoose Schema for couples
const coupleSchema = new mongoose.Schema({
  boyName: {
    type: String,
    required: [true, 'Boy name is required'],
    trim: true,
    maxLength: [100, 'Name too long']
  },
  girlName: {
    type: String,
    required: [true, 'Girl name is required'],
    trim: true,
    maxLength: [100, 'Name too long']
  },
  source: {
    type: String,
    enum: ['loveCalculator', 'wishGenerator', 'unknown'],
    default: 'unknown'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  ipAddress: {
    type: String,
    default: null
  }
});

// Create model
const Couple = mongoose.model('Couple', coupleSchema);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Get all couples
app.get('/api/couples', async (req, res) => {
  try {
    const couples = await Couple.find()
      .sort({ createdAt: -1 })
      .limit(1000)
      .exec();
    res.json(couples);
  } catch (error) {
    console.error('Error fetching couples:', error);
    res.status(500).json({ error: 'Failed to fetch couples' });
  }
});

// Save couple (handles both name1/name2 and boyName/girlName)
app.post('/api/couples', async (req, res) => {
  try {
    const { name1, name2, boyName, girlName, source } = req.body;
    
    // Support both naming conventions
    const boy = boyName || name1;
    const girl = girlName || name2;

    if (!boy || !girl) {
      return res.status(400).json({ error: 'Both names are required' });
    }

    const newCouple = new Couple({
      boyName: boy,
      girlName: girl,
      source: source || 'unknown',
      ipAddress: req.ip
    });

    const savedCouple = await newCouple.save();
    res.status(201).json({ success: true, couple: savedCouple });
  } catch (error) {
    console.error('Error saving couple:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: 'Invalid data: ' + Object.values(error.errors).map(e => e.message).join(', ') });
    }
    res.status(500).json({ error: 'Failed to save couple' });
  }
});

// Get statistics
app.get('/api/stats', async (req, res) => {
  try {
    const totalCouples = await Couple.countDocuments();
    const loveCalculator = await Couple.countDocuments({ source: 'loveCalculator' });
    const wishGenerator = await Couple.countDocuments({ source: 'wishGenerator' });

    const stats = {
      totalCouples,
      loveCalculator,
      wishGenerator
    };

    res.json(stats);
  } catch (error) {
    console.error('Error calculating stats:', error);
    res.status(500).json({ error: 'Failed to calculate stats' });
  }
});

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';

const server = app.listen(PORT, HOST, () => {
  console.log(`\n✅ Server running on http://localhost:${PORT} (listening on ${HOST})`);
  console.log(`\nAPI endpoints:`);
  console.log(`  GET  /api/health - Health check`);
  console.log(`  GET  /api/couples - Get all couples`);
  console.log(`  POST /api/couples - Save a couple`);
  console.log(`  GET  /api/stats - Get statistics`);
  console.log(`\n📊 Database: MongoDB Atlas\n`);
});

// Handle errors
server.on('error', (error) => {
  console.error('Server error:', error);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n✋ Server shutting down...');
  server.close(() => mongoose.connection.close());
});

process.on('SIGINT', () => {
  console.log('\n✋ Server shutting down...');
  server.close(() => mongoose.connection.close());
});
