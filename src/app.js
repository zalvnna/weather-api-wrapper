// File: src/app.js
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const weatherRoutes = require('./routes/weatherRoutes');
const rateLimiter = require('./middleware/rateLimiter');

const app = express();
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({
  origin: '*',
  methods: ['GET']
}));
app.use(express.json());
app.use(rateLimiter);

app.get('/', (req, res) => {
  res.status(200).json({
    message: "Weather API is running"
  });
});

app.use('/weather', weatherRoutes);

module.exports = app;