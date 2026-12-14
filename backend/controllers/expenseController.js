import Expense from '../models/expenseModel.js';

// ADD EXPENSE
export const addExpense = async (req, res) => {
  try {
    const { amount, description, category } = req.body;

    console.log('Request body:', req.body);
    console.log('Logged-in user:', req.user);

    if (!amount || !description || !category) {
      return res.status(400).json({
        message: 'All fields are required',
      });
    }

    console.log(req.user);
    const expense = await Expense.create({
      amount,
      description,
      category,
      userId: req.user.id,
    });

    return res.status(201).json({
      message: 'Expense added successfully',
      expense,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// GET ALL EXPENSES
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.findAll({
      where: {
        userId: req.user.id,
      },
      order: [['createdAt', 'DESC']],
    });

    return res.status(200).json({
      message: 'Expenses fetched successfully',
      expenses,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// DELETE EXPENSE
export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    // Find expense belonging to the logged-in user
    const expense = await Expense.findOne({
      where: {
        id: id,
        userId: req.user.id,
      },
    });

    if (!expense) {
      return res.status(404).json({
        message: 'Expense not found or unauthorized',
      });
    }

    await expense.destroy();

    return res.status(200).json({
      message: 'Expense deleted successfully',
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};
