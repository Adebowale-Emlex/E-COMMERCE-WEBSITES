// Fashion Store JavaScript

// Sample product data
const products = [
    { id: 1, name: "Summer Dress", price: 49.99, category: "women", image: "dress.jpg" },
    { id: 2, name: "Casual Shirt", price: 29.99, category: "men", image: "shirt.jpg" },
    { id: 3, name: "Denim Jeans", price: 59.99, category: "unisex", image: "jeans.jpg" },
    { id: 4, name: "Leather Jacket", price: 99.99, category: "men", image: "jacket.jpg" },
    { id: 5, name: "Handbag", price: 79.99, category: "women", image: "bag.jpg" },
    { id: 6, name: "Sneakers", price: 69.99, category: "unisex", image: "sneakers.jpg" }
];

// Cart array
let cart = [];

// Load products on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    setupCategoryCards();
    setupCTAButton();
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
        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/250x300/e91e63/ffffff?text=${product.name}'">
        <h4>${product.name}</h4>
        <p class="price">$${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    return card;
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
    console.log(`Cart items: ${cart.length}`);
}

// Setup category cards
function setupCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.querySelector('h4').textContent;
            console.log(`Clicked on ${category}`);
            // Add filter functionality here
        });
    });
}

// Setup CTA button
function setupCTAButton() {
    const ctaBtn = document.querySelector('.cta-btn');
    ctaBtn.addEventListener('click', function() {
        document.querySelector('.products').scrollIntoView({ behavior: 'smooth' });
    });
}
