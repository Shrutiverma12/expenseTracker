const API_URL = 'http://localhost:3000/api/auth';

// SIGNUP
const signupForm = document.getElementById('signupForm');

if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const message = document.getElementById('message');

    try {
      const response = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      message.style.color = 'green';
      message.textContent = data.message;

      signupForm.reset();

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
    } catch (error) {
      message.style.color = 'red';
      message.textContent = error.message;
    }
  });
}

// SIGNIN
const signinForm = document.getElementById('signinForm');

if (signinForm) {
  signinForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const message = document.getElementById('message');

    try {
      const response = await fetch(`${API_URL}/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      alert('User loged in successfully');

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      message.style.color = 'green';
      message.textContent = data.message;

      // Dashboard will be created later
      // window.location.href = 'dashboard.html';
    } catch (error) {
      message.style.color = 'red';
      message.textContent = error.message;
    }
  });
}
