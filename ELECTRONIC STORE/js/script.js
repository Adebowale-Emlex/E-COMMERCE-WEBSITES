// Electronics Store JavaScript

// Sample product data
const products = [
    { id: 1, name: "MacBook Pro 16\"", price: 2499, category: "laptops", rating: 4.8, image: "macbook.jpg" },
    { id: 2, name: "iPhone 15 Pro", price: 999, category: "phones", rating: 4.9, image: "iphone.jpg" },
    { id: 3, name: "Dell XPS 15", price: 1799, category: "laptops", rating: 4.7, image: "dell.jpg" },
    { id: 4, name: "Samsung Galaxy S24", price: 899, category: "phones", rating: 4.6, image: "samsung.jpg" },
    { id: 5, name: "AirPods Pro", price: 249, category: "accessories", rating: 4.8, image: "airpods.jpg" },
    { id: 6, name: "Gaming Mouse", price: 79, category: "accessories", rating: 4.5, image: "mouse.jpg" },
    { id: 7, name: "HP Pavilion", price: 899, category: "laptops", rating: 4.4, image: "hp.jpg" },
    { id: 8, name: "Wireless Keyboard", price: 129, category: "accessories", rating: 4.6, image: "keyboard.jpg" }
];

// Hot deals (products with discount)
const hotDeals = products.slice(0, 3);

// Cart
let cart = [];
let currentFilter = 'all';

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProducts(currentFilter);
    loadDeals();
    setupFilters();
    setupSearch();
    setupCTAButton();
});

// Load products based on filter
function loadProducts(filter) {
    const productGrid = document.querySelector('.product-grid');
    productGrid.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/280x250/667eea/ffffff?text=${encodeURIComponent(product.name)}'">
        <h4>${product.name}</h4>
        <p class="rating">${'⭐'.repeat(Math.floor(product.rating))} ${product.rating}</p>
        <p class="price">$${product.price.toFixed(2)}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    return card;
}

// Load hot deals
function loadDeals() {
    const dealsGrid = document.querySelector('.deals-grid');
    
    hotDeals.forEach(product => {
        const dealCard = createProductCard(product);
        dealsGrid.appendChild(dealCard);
    });
}

// Setup filter buttons
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get category and load products
            const category = this.dataset.category;
            currentFilter = category;
            loadProducts(category);
        });
    });
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    cartCount.textContent = cart.length;
}

// Show notification
function showNotification(message) {
    alert(message);
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.querySelector('.search-input');
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            const productName = card.querySelector('h4').textContent.toLowerCase();
            if (productName.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Setup CTA button
function setupCTAButton() {
    const ctaBtn = document.querySelector('.cta-btn');
    ctaBtn.addEventListener('click', function() {
        document.querySelector('.deals').scrollIntoView({ behavior: 'smooth' });
    });
}

// View cart
function viewCart() {
    console.log('Cart items:', cart);
    console.log('Total:', cart.reduce((sum, item) => sum + item.price, 0));
}
