const loginForm = document.getElementById('login-form');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(loginForm);
    const data = Object.fromEntries(formData.entries());

    try {
        const res = await fetch('http://localhost:3000/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        if (res.ok) {
            localStorage.setItem('token', result.token);
            alert('Login successful');
            window.location.href = 'index.html';
        } else {
            alert(result.error || 'Login failed');
        }

    } catch (error) {
        console.error(error);
        alert('Error connecting to server');
    }
});
