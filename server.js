
require('dotenv').config(); 
const express = require('express');
const authRoutes = require('./routes/authRoutes')
const deviceRoutes = require('./routes/deviceRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes')

const connectToDb = require('./db/db')
connectToDb();

const app = express();
const PORT = process.env.PORT || 3000;


// Middleware to parse JSON bodies
app.use(express.json());

//Routes
app.use('/auth', authRoutes);
app.use('/devices', deviceRoutes);
app.use('/devices', analyticsRoutes);


app.get('/', (req, res) => {
  res.send('Welcome to the Smart Device Management API!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});