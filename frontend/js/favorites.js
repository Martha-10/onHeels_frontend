const favoritesList = document.getElementById('favorites-list');

async function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');

    if (favorites.length === 0) {
        favoritesList.innerHTML = '<p>No favorite products yet.</p>';
        return;
    }

    try {
        const products = await Promise.all(
            favorites.map(id => fetch(`http://localhost:3000/products/${id}`).then(res => res.json()))
        );

        favoritesList.innerHTML = products.map(product => `
            <div class="product-card">
                <h3>${product.product_name}</h3>
                <p>${product.product_description || ''}</p>
                <p>Price: $${product.price}</p>
                <button onclick="removeFromFavorites(${product.id_product})">Remove</button>
            </div>
        `).join('');

    } catch (error) {
        favoritesList.innerHTML = '<p>Error loading favorites</p>';
        console.error(error);
    }
}

function removeFromFavorites(productId) {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    favorites = favorites.filter(id => id !== productId);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    loadFavorites();
}

loadFavorites();
