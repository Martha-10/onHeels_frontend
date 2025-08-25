const registerForm = document.getElementById('register-form');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(registerForm);
    const data = Object.fromEntries(formData.entries());

    try {
        const res = await fetch('http://localhost:3000/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        if (res.ok) {
            localStorage.setItem('token', result.token);
            alert('Registration successful');
            window.location.href = 'index.html';
        } else {
            alert(result.error || 'Registration failed');
        }

    } catch (error) {
        console.error(error);
        alert('Error connecting to server');
    }
});
