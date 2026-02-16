// Product Database
const products = [
    { id: 1, name: 'Oversized Blazer', brand: 'MINIMALIST', price: 890, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600', hoverImage: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600', badge: 'new', rating: 5, reviews: 24 },
    { id: 2, name: 'Structured Coat', brand: 'AVANT-GARDE', price: 1290, originalPrice: 1890, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600', hoverImage: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600', badge: 'sale', rating: 4, reviews: 18 },
    { id: 3, name: 'Premium Hoodie', brand: 'STREET', price: 450, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600', hoverImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600', rating: 5, reviews: 42 },
    { id: 4, name: 'Leather Bag', brand: 'CLASSIC', price: 720, image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600', hoverImage: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600', badge: 'limited', rating: 5, reviews: 31 },
    { id: 5, name: 'Designer Sneakers', brand: 'URBAN', price: 340, image: 'https://images.unsplash.com/photo-1603808033587-e8fc57f1c769?w=600', hoverImage: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600', rating: 4, reviews: 15 },
    { id: 6, name: 'Silk Shirt', brand: 'LUXURY', price: 560, image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600', hoverImage: 'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=600', rating: 5, reviews: 28 },
    { id: 7, name: 'Wool Trench Coat', brand: 'CLASSIC', price: 1450, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600', hoverImage: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600', badge: 'new', rating: 5, reviews: 19 },
    { id: 8, name: 'Vintage Watch', brand: 'TIMEPIECE', price: 2890, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600', hoverImage: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600', rating: 5, reviews: 37 },
    { id: 9, name: 'Cashmere Sweater', brand: 'MINIMAL', price: 680, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600', hoverImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600', rating: 5, reviews: 22 },
    { id: 10, name: 'Leather Boots', brand: 'RUGGED', price: 520, image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600', hoverImage: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600', badge: 'new', rating: 4, reviews: 16 },
    { id: 11, name: 'Designer Sunglasses', brand: 'SHADE', price: 290, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600', hoverImage: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600', rating: 5, reviews: 41 },
    { id: 12, name: 'Denim Jacket', brand: 'VINTAGE', price: 420, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600', hoverImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600', rating: 4, reviews: 33 }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('noirCart')) || [];
let currentProduct = null;
let userType = 'buyer';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    initMouseGradient();
    initProductHover();
});

// Render Products
function renderProducts() {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <button class="wishlist-heart" onclick="toggleWishlist(${product.id})">
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <img src="${product.hoverImage}" alt="${product.name}" class="hover-image">
                <div class="product-overlay">
                    <button class="quick-view" onclick="openQuickView(${product.id})">Quick View</button>
                </div>
                ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge.toUpperCase()}</span>` : ''}
            </div>
            <div class="product-info">
                <p class="brand">${product.brand}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(product.rating)}${'☆'.repeat(5-product.rating)}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <p class="price">
                    $${product.price}
                    ${product.originalPrice ? `<span class="price-original">$${product.originalPrice}</span>` : ''}
                </p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Mouse Gradient Effect
function initMouseGradient() {
    const overlay = document.getElementById('gradientOverlay');
    
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        overlay.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0, 240, 255, 0.15), transparent 50%)`;
    });
}

// Product Card Hover 3D Effect
function initProductHover() {
    const cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// Navbar Scroll
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        navbar.style.transform = 'translateX(-50%) translateY(-120px)';
    } else {
        navbar.style.transform = 'translateX(-50%) translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push({ ...product, quantity: 1 });
    saveCart();
    updateCartUI();
    showToast(`${product.name} added to cart!`);
}

function saveCart() {
    localStorage.setItem('noirCart', JSON.stringify(cart));
}

function updateCartUI() {
    const count = cart.length;
    const badge = document.querySelector('.cart-drawer + .icon-btn .badge');
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (badge) badge.textContent = count;
    if (cartCount) cartCount.textContent = count;
    
    if (count === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '$0';
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Size: M • Qty: 1</p>
                    <p class="cart-item-price">$${item.price}</p>
                </div>
                <button class="close-btn" onclick="removeFromCart(${index})" style="position: relative;">×</button>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        cartTotal.textContent = `$${total.toLocaleString()}`;
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
    showToast('Item removed from cart');
}

// Cart Drawer
document.getElementById('cartBtn').addEventListener('click', () => {
    document.getElementById('cartDrawer').classList.add('active');
});

function closeCart() {
    document.getElementById('cartDrawer').classList.remove('active');
}

// Auth Modal
document.getElementById('loginBtn').addEventListener('click', () => {
    openAuth('buyer');
});

function openAuth(type) {
    userType = type;
    document.getElementById('authModal').classList.add('active');
    if (type === 'seller') {
        switchTab('signup');
        selectType('seller');
    }
}

function closeAuth() {
    document.getElementById('authModal').classList.remove('active');
}

function switchTab(tab) {
    const tabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'login') {
        tabs[0].classList.add('active');
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
    } else {
        tabs[1].classList.add('active');
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
    }
}

function selectType(type) {
    const buttons = document.querySelectorAll('.account-type');
    const sellerFields = document.getElementById('sellerFields');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.closest('.account-type').classList.add('active');
    
    if (type === 'seller') {
        sellerFields.classList.remove('hidden');
    } else {
        sellerFields.classList.add('hidden');
    }
}

function handleLogin(e) {
    e.preventDefault();
    showToast('Login successful!');
    closeAuth();
    document.getElementById('loginBtn').textContent = 'Account';
}

function handleSignup(e) {
    e.preventDefault();
    showToast('Account created successfully!');
    closeAuth();
    document.getElementById('loginBtn').textContent = 'Account';
}

// Quick View
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    currentProduct = product;
    
    document.getElementById('qvImage').src = product.image;
    document.getElementById('qvBrand').textContent = product.brand;
    document.getElementById('qvName').textContent = product.name;
    document.getElementById('qvPrice').textContent = `$${product.price}`;
    
    document.getElementById('quickViewModal').classList.add('active');
}

function closeQuickView() {
    document.getElementById('quickViewModal').classList.remove('active');
}

function addToCartFromQV() {
    if (currentProduct) {
        addToCart(currentProduct.id);
        closeQuickView();
    }
}

// Wishlist
function toggleWishlist(productId) {
    const btn = event.target.closest('.wishlist-heart');
    btn.classList.toggle('active');
    
    if (btn.classList.contains('active')) {
        btn.style.background = '#FF0033';
        btn.style.color = '#FFF';
        showToast('Added to wishlist!');
    } else {
        btn.style.background = 'rgba(20, 20, 20, 0.8)';
        btn.style.color = '#FEFEFE';
        showToast('Removed from wishlist');
    }
}

// Toast Notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: linear-gradient(135deg, #00F0FF, #9D4EDD);
        color: #0A0A0A;
        padding: 1rem 2rem;
        border-radius: 8px;
        font-weight: 600;
        z-index: 4000;
        animation: slideIn 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Smooth Scroll
function scrollTo(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Newsletter
document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Thank you for subscribing!');
    e.target.reset();
});

// Click outside to close modals
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
        const activeModal = e.target.parentElement;
        activeModal.classList.remove('active');
    }
});

// Animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Console Easter Egg
console.log('%c NOIR ', 'background: linear-gradient(135deg, #00F0FF, #9D4EDD); color: #0A0A0A; font-size: 40px; font-weight: bold; padding: 20px;');
console.log('%c Fashion Beyond Form ', 'color: #8B8B8B; font-size: 16px; font-style: italic;');
console.log('%c Built with ❤️ ', 'color: #00F0FF; font-size: 12px;');