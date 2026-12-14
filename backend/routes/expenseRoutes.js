import express from 'express';

import {
  addExpense,
  deleteExpense,
  getExpenses,
} from '../controllers/expenseController.js';

import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/add', verifyToken, addExpense);

router.get('/', verifyToken, getExpenses);

router.delete('/:id', verifyToken, deleteExpense);

export default router;
