const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorMiddleware');

// Route files
const authRoutes = require('./routes/authRoutes');
const carRoutes = require('./routes/carRoutes');
const myListingsRoutes = require('./routes/myListingsRoutes');
const adminRoutes = require('./routes/adminRoutes');
const favouriteRoutes = require('./routes/favouriteRoutes');
const messageRoutes = require('./routes/messageRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/my-listings', myListingsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/favourites', favouriteRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/users', userRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Car Retail Website API' });
});

// Error handling middleware
app.use(errorHandler);

module.exports = app;
