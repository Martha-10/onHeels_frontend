const checkoutItems = document.getElementById('checkout-items');
const checkoutForm = document.getElementById('checkout-form');
const paymentResult = document.getElementById('payment-result');

function loadCheckoutItems() {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (favorites.length === 0) {
        checkoutItems.innerHTML = '<p>No items to checkout.</p>';
        return;
    }

    checkoutItems.innerHTML = favorites.map(id => `
        <p>Product ID: ${id}</p>
    `).join('');
}

checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please login first');
        return;
    }

    const formData = new FormData(checkoutForm);
    const data = Object.fromEntries(formData.entries());

    // Simulate creating order with favorites
    const items = JSON.parse(localStorage.getItem('favorites') || '[]').map(id => ({ product_id: id, quantity: 1 }));

    try {
        const orderRes = await fetch('http://localhost:3000/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ items })
        });

        const order = await orderRes.json();

        if (!orderRes.ok) {
            paymentResult.innerHTML = `<p>Error creating order: ${order.error}</p>`;
            return;
        }

        // Process payment
        const paymentRes = await fetch('http://localhost:3000/payments/process', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                orderId: order.order.id_order,
                paymentMethod: data.paymentMethod,
                cardNumber: data.cardNumber,
                amount: order.order.total
            })
        });

        const payment = await paymentRes.json();

        if (paymentRes.ok) {
            paymentResult.innerHTML = `<p>Payment successful! Transaction ID: ${payment.transactionId}</p>`;
            localStorage.removeItem('favorites');
        } else {
            paymentResult.innerHTML = `<p>Payment failed: ${payment.error}</p>`;
        }

    } catch (error) {
        console.error(error);
        paymentResult.innerHTML = `<p>Error processing payment</p>`;
    }
});

loadCheckoutItems();
