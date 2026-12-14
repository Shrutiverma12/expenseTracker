const API_URL = 'http://localhost:3000/api/expenses';

const token = localStorage.getItem('token');

// CHECK LOGIN
if (!token) {
  window.location.href = 'index.html';
}

// DOM ELEMENTS
const expenseForm = document.getElementById('expenseForm');
const expenseTableBody = document.getElementById('expenseTableBody');
const logoutBtn = document.getElementById('logoutBtn');

// LOGOUT
logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');

  window.location.href = 'index.html';
});

// ADD EXPENSE
expenseForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const amount = document.getElementById('amount').value;
  const description = document.getElementById('description').value;
  const category = document.getElementById('category').value;

  try {
    const response = await fetch(`${API_URL}/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        amount,
        description,
        category,
      }),
    });

    const data = await response.json();

    if (response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = 'index.html';
      return;
    }

    if (!response.ok) {
      alert(data.message);
      return;
    }

    alert(data.message);

    expenseForm.reset();

    // Refresh expense table
    fetchExpenses();
  } catch (error) {
    console.log(error);
    alert('Something went wrong');
  }
});

// FETCH ALL EXPENSES
async function fetchExpenses() {
  try {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = 'index.html';
      return;
    }

    if (!response.ok) {
      alert(data.message);
      return;
    }

    expenseTableBody.innerHTML = '';

    if (data.expenses.length === 0) {
      expenseTableBody.innerHTML = `
        <tr>
          <td colspan="3">No expenses added yet</td>
        </tr>
      `;
      return;
    }

    data.expenses.forEach((expense) => {
      const row = document.createElement('tr');

      const amountCell = document.createElement('td');
      amountCell.textContent = `₹${expense.amount}`;

      const descriptionCell = document.createElement('td');
      descriptionCell.textContent = expense.description;

      const categoryCell = document.createElement('td');
      categoryCell.textContent = expense.category;

      const deleteButton = document.createElement('button');

      deleteButton.textContent = 'Delete';

      deleteButton.addEventListener('click', () => {
        deleteExpense(expense.id);
      });

      row.append(amountCell, descriptionCell, categoryCell, deleteButton);

      expenseTableBody.appendChild(row);
    });
  } catch (error) {
    console.log(error);
    alert('Unable to fetch expenses');
  }
}

// FETCH OLD EXPENSES WHEN PAGE LOADS
fetchExpenses();

// DELETE EXPENSE
async function deleteExpense(id) {
  try {
    const token = localStorage.getItem('token');

    const response = await fetch(`http://localhost:3000/api/expenses/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    alert(data.message);

    fetchExpenses();
  } catch (error) {
    alert(error.message);
  }
}
