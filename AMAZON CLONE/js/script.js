// Amazon Clone JavaScript

// Sample product data
const products = [
    { id: 1, name: "Wireless Headphones", price: 29.99, image: "headphones.jpg" },
    { id: 2, name: "Smart Watch", price: 149.99, image: "watch.jpg" },
    { id: 3, name: "Laptop Stand", price: 39.99, image: "laptop-stand.jpg" },
    { id: 4, name: "USB-C Cable", price: 12.99, image: "cable.jpg" }
];

// Load products on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    setupSearchBar();
});

// Load products into grid
function loadProducts() {
    const productGrid = document.querySelector('.product-grid');
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/250'">
        <h4>${product.name}</h4>
        <p class="price">$${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    return card;
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    alert(`Added ${product.name} to cart!`);
}

// Setup search functionality
function setupSearchBar() {
    const searchButton = document.querySelector('.search-bar button');
    const searchInput = document.querySelector('.search-bar input');
    
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Perform search
function performSearch() {
    const searchTerm = document.querySelector('.search-bar input').value;
    console.log(`Searching for: ${searchTerm}`);
    // Add search functionality here
}
