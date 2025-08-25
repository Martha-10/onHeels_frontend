const storeInfo = document.getElementById('store-info');
const productsList = document.getElementById('products-list');

async function loadStore() {
    const params = new URLSearchParams(window.location.search);
    const storeId = params.get('id');

    if (!storeId) return;

    try {
        const res = await fetch(`http://localhost:3000/stores/${storeId}`);
        const store = await res.json();

        document.getElementById('store-name').textContent = store.store_name;

        storeInfo.innerHTML = `
            <p>${store.store_description || ''}</p>
            <p>${store.city}, ${store.country}</p>
        `;

        productsList.innerHTML = store.products.map(product => `
            <div class="product-card">
                <h3>${product.product_name}</h3>
                <p>${product.product_description || ''}</p>
                <p>Price: $${product.price}</p>
                <p>Stock: ${product.stock}</p>
                <button onclick="addToFavorites(${product.id_product})">Add to Favorites</button>
            </div>
        `).join('');

    } catch (error) {
        productsList.innerHTML = `<p>Error loading store</p>`;
        console.error(error);
    }
}

function addToFavorites(productId) {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (!favorites.includes(productId)) favorites.push(productId);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    alert('Product added to favorites');
}

loadStore();
