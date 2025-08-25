const storesList = document.getElementById('stores-list');

async function loadStores() {
    try {
        const res = await fetch('http://localhost:3000/stores');
        const stores = await res.json();

        storesList.innerHTML = stores.map(store => `
            <div class="store-card">
                <h2>${store.store_name}</h2>
                <p>${store.store_description || ''}</p>
                <p>${store.city}, ${store.country}</p>
                <a href="store.html?id=${store.id_store}">View Store</a>
            </div>
        `).join('');
    } catch (error) {
        storesList.innerHTML = `<p>Error loading stores</p>`;
        console.error(error);
    }
}

loadStores();
