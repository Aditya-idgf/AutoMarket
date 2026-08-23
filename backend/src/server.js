require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const http = require('http');
const { Server } = require('socket.io');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // For dev
    methods: ['GET', 'POST']
  }
});

// Pass io to app so controllers can use it
app.set('io', io);

io.on('connection', (socket) => {
  console.log('New client connected', socket.id);
  
  // User connects with their user ID
  const userId = socket.handshake.query.userId;
  if (userId) {
    socket.join(userId);
    console.log(`User ${userId} joined room`);
  }

  socket.on('disconnect', () => {
    console.log('Client disconnected', socket.id);
  });
});

// Connect to database
connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });
}).catch(error => {
  console.error('Failed to connect to the database. Server not started.');
});
