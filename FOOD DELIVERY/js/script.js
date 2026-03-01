// Food Delivery JavaScript

// Sample restaurant data
const restaurants = [
    { id: 1, name: "Pizza Paradise", rating: 4.5, deliveryTime: "30-35 min", cuisine: "Italian, Pizza", image: "pizza-rest.jpg" },
    { id: 2, name: "Burger House", rating: 4.3, deliveryTime: "25-30 min", cuisine: "American, Fast Food", image: "burger-rest.jpg" },
    { id: 3, name: "Sushi Station", rating: 4.7, deliveryTime: "40-45 min", cuisine: "Japanese, Sushi", image: "sushi-rest.jpg" },
    { id: 4, name: "Pasta Place", rating: 4.4, deliveryTime: "35-40 min", cuisine: "Italian, Pasta", image: "pasta-rest.jpg" }
];

// Sample menu items
const menuItems = [
    { id: 1, name: "Margherita Pizza", price: 12.99, description: "Classic tomato and mozzarella", type: "veg", bestseller: true, category: "pizza" },
    { id: 2, name: "Pepperoni Pizza", price: 14.99, description: "Loaded with pepperoni", type: "non-veg", bestseller: true, category: "pizza" },
    { id: 3, name: "Cheese Burger", price: 9.99, description: "Juicy beef patty with cheese", type: "non-veg", bestseller: false, category: "burger" },
    { id: 4, name: "Veggie Burger", price: 8.99, description: "Plant-based patty", type: "veg", bestseller: false, category: "burger" },
    { id: 5, name: "California Roll", price: 11.99, description: "Fresh crab and avocado", type: "non-veg", bestseller: true, category: "sushi" },
    { id: 6, name: "Pasta Carbonara", price: 13.99, description: "Creamy bacon pasta", type: "non-veg", bestseller: true, category: "pasta" },
    { id: 7, name: "Veggie Pasta", price: 11.99, description: "Fresh vegetables in tomato sauce", type: "veg", bestseller: false, category: "pasta" },
    { id: 8, name: "Tiramisu", price: 6.99, description: "Italian coffee dessert", type: "veg", bestseller: false, category: "dessert" }
];

// Cart
let cart = [];
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadRestaurants();
    loadMenuItems(currentFilter);
    setupCategoryItems();
    setupFilterTags();
    setupSearchButton();
});

// Load restaurants
function loadRestaurants() {
    const restaurantGrid = document.querySelector('.restaurant-grid');
    
    restaurants.forEach(restaurant => {
        const card = createRestaurantCard(restaurant);
        restaurantGrid.appendChild(card);
    });
}

// Create restaurant card
function createRestaurantCard(restaurant) {
    const card = document.createElement('div');
    card.className = 'restaurant-card';
    card.innerHTML = `
        <img src="${restaurant.image}" alt="${restaurant.name}" onerror="this.src='https://via.placeholder.com/300x200/fc8019/ffffff?text=${encodeURIComponent(restaurant.name)}'">
        <div class="restaurant-info">
            <h4>${restaurant.name}</h4>
            <p>${restaurant.cuisine}</p>
            <div class="restaurant-meta">
                <span>⭐ ${restaurant.rating}</span>
                <span>🕐 ${restaurant.deliveryTime}</span>
            </div>
        </div>
    `;
    return card;
}

// Load menu items
function loadMenuItems(filter) {
    const menuGrid = document.querySelector('.menu-grid');
    menuGrid.innerHTML = '';
    
    let filteredItems = menuItems;
    
    if (filter === 'veg') {
        filteredItems = menuItems.filter(item => item.type === 'veg');
    } else if (filter === 'non-veg') {
        filteredItems = menuItems.filter(item => item.type === 'non-veg');
    } else if (filter === 'bestseller') {
        filteredItems = menuItems.filter(item => item.bestseller);
    }
    
    filteredItems.forEach(item => {
        const menuItem = createMenuItem(item);
        menuGrid.appendChild(menuItem);
    });
}

// Create menu item
function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.innerHTML = `
        <div class="menu-item-info">
            <h4>${item.name} ${item.type === 'veg' ? '🥗' : '🍗'} ${item.bestseller ? '⭐' : ''}</h4>
            <p class="price">$${item.price.toFixed(2)}</p>
            <p class="description">${item.description}</p>
        </div>
        <button onclick="addToCart(${item.id})">Add</button>
    `;
    return menuItem;
}

// Setup category items
function setupCategoryItems() {
    const categoryItems = document.querySelectorAll('.category-item');
    
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            const category = this.dataset.category;
            alert(`Showing ${category} items`);
            // Filter menu items by category
            const filtered = menuItems.filter(item => item.category === category);
            const menuGrid = document.querySelector('.menu-grid');
            menuGrid.innerHTML = '';
            filtered.forEach(item => {
                const menuItem = createMenuItem(item);
                menuGrid.appendChild(menuItem);
            });
        });
    });
}

// Setup filter tags
function setupFilterTags() {
    const tags = document.querySelectorAll('.tag');
    
    tags.forEach(tag => {
        tag.addEventListener('click', function() {
            // Remove active from all tags
            tags.forEach(t => t.classList.remove('active'));
            
            // Add active to clicked tag
            this.classList.add('active');
            
            // Filter menu items
            const filter = this.dataset.filter;
            currentFilter = filter;
            loadMenuItems(filter);
        });
    });
}

// Add to cart
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    cart.push(item);
    updateCartCount();
    showNotification(`${item.name} added to cart!`);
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

// Setup search button
function setupSearchButton() {
    const searchBtn = document.querySelector('.search-btn');
    const addressInput = document.querySelector('.address-input');
    
    searchBtn.addEventListener('click', function() {
        const address = addressInput.value;
        if (address) {
            alert(`Searching restaurants near: ${address}`);
            // Scroll to restaurants
            document.querySelector('.restaurants').scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('Please enter your delivery address');
        }
    });
}

// Calculate cart total
function calculateTotal() {
    return cart.reduce((total, item) => total + item.price, 0).toFixed(2);
}

// View cart
function viewCart() {
    console.log('Cart items:', cart);
    console.log('Total: $' + calculateTotal());
}
