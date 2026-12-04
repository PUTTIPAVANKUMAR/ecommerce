document.getElementById('loginForm').addEventListener('submit', async (event) => {
  event.preventDefault(); // Prevent page reload

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const errorMessage = document.getElementById('error-message');

  try {
    const response = await fetch('https://your-api-domain.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // 'include' allows the browser to receive and store secure HTTP-only cookies
      credentials: 'include', 
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Invalid credentials');
    }

    // Redirect to the protected dashboard on success
    window.location.href = '/dashboard.html';
  } catch (error) {
    errorMessage.textContent = error.message;
  }
});
