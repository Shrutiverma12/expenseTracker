import express from 'express';
import cors from 'cors';

import sequelize from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import expenseRoutes from './routes/expenseRoutes.js';
import Expense from './models/expenseModel.js';

const app = express();

app.use(
  cors({
    origin: 'http://127.0.0.1:5500',
  }),
);

app.use(express.json());

// Authentication routes
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('Expense Tracker Backend is running!');
});

// Start server
const PORT = 3000;

const startServer = async () => {
  try {
    await sequelize.authenticate();

    console.log('MySQL connected successfully');

    // Create tables if they don't exist
    await sequelize.sync();

    console.log('Database tables synchronized');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log('Database connection failed:', error.message);
  }
};

startServer();
