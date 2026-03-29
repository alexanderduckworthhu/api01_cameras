const express = require('express');
const cors = require('cors');
require('dotenv').config();

const productsRouter = require('./routes/products');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/products', productsRouter);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Cameras & Drones API running' });
});

// Start server only in development
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3333;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
