// Orange-themed E-Commerce Shopping Cart Application

// Sample data from provided JSON
const PRODUCTS_DATA = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 79.99,
        description: "High-quality noise-cancelling wireless headphones with 30-hour battery life.",
        image: "🎧",
        category: "Electronics"
    },
    {
        id: 2,
        name: "Cotton T-Shirt",
        price: 24.99,
        description: "Comfortable 100% cotton t-shirt available in multiple colors.",
        image: "👕",
        category: "Clothing"
    },
    {
        id: 3,
        name: "JavaScript Programming Book",
        price: 39.99,
        description: "Comprehensive guide to modern JavaScript development and best practices.",
        image: "📚",
        category: "Books"
    },
    {
        id: 4,
        name: "Smartphone Case",
        price: 19.99,
        description: "Protective case with shock absorption for most smartphone models.",
        image: "📱",
        category: "Accessories"
    },
    {
        id: 5,
        name: "Coffee Mug",
        price: 12.99,
        description: "Ceramic coffee mug with ergonomic handle and heat retention design.",
        image: "☕",
        category: "Home"
    },
    {
        id: 6,
        name: "Laptop Stand",
        price: 49.99,
        description: "Adjustable aluminum laptop stand for improved ergonomics.",
        image: "💻",
        category: "Electronics"
    },
    {
        id: 7,
        name: "Running Shoes",
        price: 89.99,
        description: "Lightweight running shoes with advanced cushioning technology.",
        image: "👟",
        category: "Clothing"
    },
    {
        id: 8,
        name: "Desk Lamp",
        price: 34.99,
        description: "LED desk lamp with adjustable brightness and color temperature.",
        image: "💡",
        category: "Home"
    }
];

const COUPONS_DATA = [
    {
        code: "SAVE10",
        type: "percentage",
        value: 10,
        description: "10% off your total order"
    },
    {
        code: "WELCOME20",
        type: "fixed",
        value: 20,
        description: "$20 off orders over $100",
        minOrder: 100
    },
    {
        code: "STUDENT15",
        type: "percentage", 
        value: 15,
        description: "15% off for students"
    },
    {
        code: "NEWUSER",
        type: "percentage",
        value: 25,
        description: "25% off for new users"
    }
];

// Product Class
class Product {
    constructor(id, name, price, description, image, category) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.description = description;
        this.image = image;
        this.category = category;
    }

    getFormattedPrice() {
        return `$${this.price.toFixed(2)}`;
    }
}

// CartItem Class
class CartItem {
    constructor(product, quantity = 1) {
        this.product = product;
        this.quantity = Math.max(1, quantity);
    }

    getSubtotal() {
        return this.product.price * this.quantity;
    }

    getFormattedSubtotal() {
        return `$${this.getSubtotal().toFixed(2)}`;
    }

    increaseQuantity() {
        this.quantity++;
    }

    decreaseQuantity() {
        if (this.quantity > 1) {
            this.quantity--;
            return true;
        }
        return false;
    }

    setQuantity(newQuantity) {
        if (newQuantity > 0) {
            this.quantity = newQuantity;
            return true;
        }
        return false;
    }
}

// ShoppingCart Class
class ShoppingCart {
    constructor() {
        this.items = [];
        this.appliedCoupon = null;
    }

    addProduct(product, quantity = 1) {
        if (!product || quantity < 1) return false;
        
        const existingItem = this.items.find(item => item.product.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push(new CartItem(product, quantity));
        }
        
        return true;
    }

    removeProduct(productId) {
        const index = this.items.findIndex(item => item.product.id === productId);
        if (index !== -1) {
            this.items.splice(index, 1);
            return true;
        }
        return false;
    }

    updateQuantity(productId, quantity) {
        if (quantity <= 0) {
            return this.removeProduct(productId);
        }
        
        const item = this.items.find(item => item.product.id === productId);
        if (item) {
            item.quantity = quantity;
            return true;
        }
        return false;
    }

    getSubtotal() {
        return this.items.reduce((total, item) => total + item.getSubtotal(), 0);
    }

    applyCoupon(couponCode) {
        const normalizedCode = couponCode.toUpperCase().trim();
        const coupon = COUPONS_DATA.find(c => c.code === normalizedCode);
        
        if (!coupon) {
            throw new Error('Invalid coupon code');
        }

        const subtotal = this.getSubtotal();
        
        if (coupon.minOrder && subtotal < coupon.minOrder) {
            throw new Error(`Minimum order of $${coupon.minOrder} required for this coupon`);
        }

        this.appliedCoupon = coupon;
        return true;
    }

    removeCoupon() {
        this.appliedCoupon = null;
    }

    getDiscount() {
        if (!this.appliedCoupon) return 0;
        
        const subtotal = this.getSubtotal();
        
        if (this.appliedCoupon.type === 'percentage') {
            return subtotal * (this.appliedCoupon.value / 100);
        } else if (this.appliedCoupon.type === 'fixed') {
            return Math.min(this.appliedCoupon.value, subtotal);
        }
        
        return 0;
    }

    calculateTotal() {
        return Math.max(0, this.getSubtotal() - this.getDiscount());
    }

    clearCart() {
        this.items = [];
        this.appliedCoupon = null;
    }

    getItemCount() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    isEmpty() {
        return this.items.length === 0;
    }

    getTotalItems() {
        return this.items.length;
    }
}

// Global instances
let products = [];
let cart = new ShoppingCart();

// Orange-themed Toast notification system
class ToastManager {
    constructor() {
        this.container = document.getElementById('toastContainer');
    }

    show(message, type = 'info', duration = 3500) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        // Add icon based on type
        const icon = type === 'success' ? '✅ ' : 
                    type === 'error' ? '❌ ' : 
                    type === 'info' ? '🔔 ' : '📢 ';
        
        toast.innerHTML = `<strong>${icon}</strong>${message}`;

        this.container.appendChild(toast);

        // Trigger animation
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        // Remove after duration
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (this.container.contains(toast)) {
                    this.container.removeChild(toast);
                }
            }, 300);
        }, duration);
    }
}

const toast = new ToastManager();

// Initialize products
function initializeProducts() {
    products = PRODUCTS_DATA.map(data => 
        new Product(data.id, data.name, data.price, data.description, data.image, data.category)
    );
}

// Render products with orange theme
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${product.getFormattedPrice()}</div>
                <div class="product-actions">
                    <input type="number" class="quantity-input" value="1" min="1" max="99" id="qty-${product.id}">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        🛒 Add to Cart
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Add product to cart with enhanced feedback
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const quantityInput = document.getElementById(`qty-${productId}`);
    const quantity = parseInt(quantityInput.value) || 1;

    if (!product || quantity < 1) {
        toast.show('Invalid product or quantity', 'error');
        return;
    }

    const success = cart.addProduct(product, quantity);
    if (success) {
        updateCartUI();
        toast.show(`${quantity}x ${product.name} added to cart!`, 'success');
        
        // Reset quantity input
        quantityInput.value = '1';
        
        // Animate cart badge
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            cartCount.style.animation = 'none';
            requestAnimationFrame(() => {
                cartCount.style.animation = 'bounce 0.6s ease-in-out';
            });
        }
    } else {
        toast.show('Failed to add product to cart', 'error');
    }
}

// Update cart UI with proper error handling
function updateCartUI() {
    try {
        updateCartCount();
        renderCartItems();
        updateCartSummary();
    } catch (error) {
        console.error('Error updating cart UI:', error);
        toast.show('Error updating cart display', 'error');
    }
}

// Update cart count badge
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const count = cart.getItemCount();
        cartCount.textContent = count;
        cartCount.style.opacity = count > 0 ? '1' : '0.7';
    }
}

// Render cart items with enhanced styling
function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;

    if (cart.isEmpty()) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div style="font-size: 3rem; margin-bottom: var(--space-16);">🛒</div>
                <p class="product-description">Your cart is empty</p>
                <p style="font-size: var(--font-size-sm); color: var(--color-black);">
                    Add some amazing products to get started!
                </p>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = '';
    
    cart.items.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.product.image}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.product.name}</div>
                <div class="cart-item-price">${item.product.getFormattedPrice()} each</div>
                <div style="font-size: var(--font-size-xs); color: var(--color-black); margin-top: var(--space-4);">
                    Subtotal: ${item.getFormattedSubtotal()}
                </div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateCartQuantity(${item.product.id}, ${item.quantity - 1})" 
                        ${item.quantity <= 1 ? 'style="opacity: 0.5;"' : ''}>−</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateCartQuantity(${item.product.id}, ${item.quantity + 1})">+</button>
                <button class="remove-item" onclick="removeFromCart(${item.product.id})" title="Remove item">
                    🗑️
                </button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
}

// Update cart quantity with validation
function updateCartQuantity(productId, newQuantity) {
    if (newQuantity < 0) return;
    
    const product = products.find(p => p.id === productId);
    const oldQuantity = cart.items.find(item => item.product.id === productId)?.quantity || 0;
    
    const success = cart.updateQuantity(productId, newQuantity);
    
    if (success) {
        updateCartUI();
        
        if (newQuantity === 0) {
            toast.show(`${product.name} removed from cart`, 'info');
        } else if (newQuantity > oldQuantity) {
            toast.show(`Increased ${product.name} quantity`, 'info');
        } else if (newQuantity < oldQuantity) {
            toast.show(`Decreased ${product.name} quantity`, 'info');
        }
    }
}

// Remove item from cart
function removeFromCart(productId) {
    const product = products.find(p => p.id === productId);
    const success = cart.removeProduct(productId);
    
    if (success) {
        updateCartUI();
        toast.show(`${product.name} removed from cart`, 'info');
    } else {
        toast.show('Failed to remove item from cart', 'error');
    }
}

// Update cart summary with enhanced display
function updateCartSummary() {
    const subtotalEl = document.getElementById('subtotal');
    const discountEl = document.getElementById('discount');
    const discountRow = document.getElementById('discountRow');
    const totalEl = document.getElementById('total');

    if (!subtotalEl || !totalEl) return;

    const subtotal = cart.getSubtotal();
    const discount = cart.getDiscount();
    const total = cart.calculateTotal();

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;

    if (cart.appliedCoupon && discount > 0) {
        if (discountRow && discountEl) {
            discountRow.style.display = 'flex';
            discountEl.textContent = `-$${discount.toFixed(2)}`;
        }
        updateAppliedCouponDisplay();
    } else {
        if (discountRow) {
            discountRow.style.display = 'none';
        }
        hideAppliedCouponDisplay();
    }
}

// Apply coupon with enhanced validation
function applyCoupon() {
    const couponInput = document.getElementById('couponInput');
    if (!couponInput) return;
    
    const couponCode = couponInput.value.trim();

    if (!couponCode) {
        toast.show('Please enter a coupon code', 'error');
        couponInput.focus();
        return;
    }

    if (cart.isEmpty()) {
        toast.show('Add items to cart before applying coupons', 'error');
        return;
    }

    try {
        const success = cart.applyCoupon(couponCode);
        if (success) {
            updateCartUI();
            toast.show(`Coupon "${couponCode.toUpperCase()}" applied successfully! 🎉`, 'success');
            couponInput.value = '';
        }
    } catch (error) {
        toast.show(error.message, 'error');
        couponInput.focus();
        couponInput.select();
    }
}

// Update applied coupon display
function updateAppliedCouponDisplay() {
    const appliedCouponDiv = document.getElementById('appliedCoupon');
    const couponInfo = appliedCouponDiv?.querySelector('.coupon-info');
    
    if (cart.appliedCoupon && appliedCouponDiv && couponInfo) {
        const savings = cart.getDiscount();
        couponInfo.innerHTML = `
            <strong>${cart.appliedCoupon.code}</strong>: ${cart.appliedCoupon.description}<br>
            <span style="color: var(--color-success); font-size: var(--font-size-xs);">
                You saved $${savings.toFixed(2)}! 🎉
            </span>
        `;
        appliedCouponDiv.style.display = 'flex';
    }
}

// Hide applied coupon display
function hideAppliedCouponDisplay() {
    const appliedCouponDiv = document.getElementById('appliedCoupon');
    if (appliedCouponDiv) {
        appliedCouponDiv.style.display = 'none';
    }
}

// Remove coupon
function removeCoupon() {
    const couponCode = cart.appliedCoupon?.code;
    cart.removeCoupon();
    updateCartUI();
    toast.show(`Coupon "${couponCode}" removed`, 'info');
}

// Clear cart with confirmation
function clearCart() {
    if (cart.isEmpty()) {
        toast.show('Cart is already empty', 'info');
        return;
    }
    
    const itemCount = cart.getItemCount();
    cart.clearCart();
    updateCartUI();
    toast.show(`Cart cleared! ${itemCount} items removed`, 'info');
}

// Cart sidebar controls
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    
    if (sidebar && overlay) {
        const isOpen = sidebar.classList.contains('open');
        
        if (isOpen) {
            closeCart();
        } else {
            sidebar.classList.add('open');
            overlay.classList.add('visible');
            document.body.style.overflow = 'hidden';
        }
    }
}

function closeCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    
    if (sidebar && overlay) {
        sidebar.classList.remove('open');
        overlay.classList.remove('visible');
        document.body.style.overflow = '';
    }
}

// Enhanced Unit Tests
class TestRunner {
    constructor() {
        this.tests = [];
        this.results = [];
    }

    addTest(name, description, testFunction) {
        this.tests.push({
            name,
            description,
            testFunction
        });
    }

    async runTests() {
        this.results = [];
        let passCount = 0;
        
        for (const test of this.tests) {
            try {
                const result = await test.testFunction();
                const status = result ? 'pass' : 'fail';
                if (status === 'pass') passCount++;
                
                this.results.push({
                    name: test.name,
                    description: test.description,
                    status,
                    error: null
                });
            } catch (error) {
                this.results.push({
                    name: test.name,
                    description: test.description,
                    status: 'fail',
                    error: error.message
                });
            }
        }
        
        this.renderResults();
        
        // Show summary toast
        const totalTests = this.tests.length;
        const failCount = totalTests - passCount;
        
        if (failCount === 0) {
            toast.show(`🎉 All ${totalTests} tests passed!`, 'success');
        } else {
            toast.show(`⚠️ ${passCount}/${totalTests} tests passed, ${failCount} failed`, 'error');
        }
        
        return this.results;
    }

    renderResults() {
        const testResults = document.getElementById('testResults');
        if (!testResults) return;

        testResults.innerHTML = '';

        this.results.forEach((result, index) => {
            const testCase = document.createElement('div');
            testCase.className = 'test-case';
            testCase.innerHTML = `
                <div class="test-info">
                    <div class="test-name">${index + 1}. ${result.name}</div>
                    <div class="test-description">${result.description}</div>
                    ${result.error ? `<div class="test-error">❌ Error: ${result.error}</div>` : ''}
                </div>
                <div class="test-status">
                    <span class="test-result ${result.status}">
                        ${result.status === 'pass' ? '✅ PASS' : '❌ FAIL'}
                    </span>
                </div>
            `;
            testResults.appendChild(testCase);
        });
    }
}

// Initialize test runner and add comprehensive tests
const testRunner = new TestRunner();

// Test: Add Single Product
testRunner.addTest(
    'Add Single Product',
    'Adding a single product should update cart correctly',
    () => {
        const testCart = new ShoppingCart();
        const product = products[0];
        
        const result = testCart.addProduct(product, 1);
        
        return result && 
               testCart.items.length === 1 && 
               testCart.items[0].quantity === 1 &&
               testCart.getItemCount() === 1 &&
               testCart.getSubtotal() === product.price;
    }
);

// Test: Add Multiple Products
testRunner.addTest(
    'Add Multiple Same Products',
    'Adding multiple of the same product should combine quantities',
    () => {
        const testCart = new ShoppingCart();
        const product = products[0];
        
        testCart.addProduct(product, 2);
        testCart.addProduct(product, 1);
        
        return testCart.items.length === 1 && 
               testCart.items[0].quantity === 3 &&
               testCart.getItemCount() === 3 &&
               Math.abs(testCart.getSubtotal() - (product.price * 3)) < 0.01;
    }
);

// Test: Add Different Products
testRunner.addTest(
    'Add Different Products',
    'Adding different products should create separate cart items',
    () => {
        const testCart = new ShoppingCart();
        const product1 = products[0];
        const product2 = products[1];
        
        testCart.addProduct(product1, 1);
        testCart.addProduct(product2, 2);
        
        return testCart.items.length === 2 && 
               testCart.getItemCount() === 3 &&
               testCart.getTotalItems() === 2;
    }
);

// Test: Remove Product
testRunner.addTest(
    'Remove Product',
    'Removing a product should update cart correctly',
    () => {
        const testCart = new ShoppingCart();
        const product = products[0];
        
        testCart.addProduct(product, 2);
        const removed = testCart.removeProduct(product.id);
        
        return removed && 
               testCart.items.length === 0 && 
               testCart.isEmpty() &&
               testCart.getSubtotal() === 0;
    }
);

// Test: Update Quantity
testRunner.addTest(
    'Update Quantity',
    'Updating product quantity should work correctly',
    () => {
        const testCart = new ShoppingCart();
        const product = products[0];
        
        testCart.addProduct(product, 2);
        testCart.updateQuantity(product.id, 5);
        
        return testCart.items[0].quantity === 5 &&
               testCart.getItemCount() === 5;
    }
);

// Test: Apply Percentage Discount
testRunner.addTest(
    'Apply Percentage Discount',
    'Percentage coupons should calculate discounts correctly',
    () => {
        const testCart = new ShoppingCart();
        testCart.addProduct(products[0], 1); // $79.99
        
        testCart.applyCoupon('SAVE10');
        const discount = testCart.getDiscount();
        const expectedDiscount = 79.99 * 0.10;
        
        return Math.abs(discount - expectedDiscount) < 0.01 &&
               testCart.appliedCoupon.code === 'SAVE10';
    }
);

// Test: Apply Fixed Amount Discount
testRunner.addTest(
    'Apply Fixed Amount Discount',
    'Fixed amount coupons should subtract correct amount',
    () => {
        const testCart = new ShoppingCart();
        testCart.addProduct(products[0], 2); // $159.98
        
        testCart.applyCoupon('WELCOME20');
        const discount = testCart.getDiscount();
        const total = testCart.calculateTotal();
        
        return Math.abs(discount - 20) < 0.01 &&
               Math.abs(total - (159.98 - 20)) < 0.01;
    }
);

// Test: Empty Cart Total
testRunner.addTest(
    'Empty Cart Total',
    'Empty cart should show zero totals and be marked as empty',
    () => {
        const testCart = new ShoppingCart();
        
        return testCart.getSubtotal() === 0 &&
               testCart.calculateTotal() === 0 &&
               testCart.getDiscount() === 0 &&
               testCart.isEmpty() &&
               testCart.getItemCount() === 0;
    }
);

// Test: Invalid Coupon
testRunner.addTest(
    'Invalid Coupon Handling',
    'Invalid coupons should be rejected with proper error message',
    () => {
        const testCart = new ShoppingCart();
        testCart.addProduct(products[0], 1);
        
        try {
            testCart.applyCoupon('INVALID123');
            return false; // Should not reach here
        } catch (error) {
            return error.message === 'Invalid coupon code';
        }
    }
);

// Test: Minimum Order Coupon
testRunner.addTest(
    'Minimum Order Validation',
    'Coupons with minimum order requirements should validate correctly',
    () => {
        const testCart = new ShoppingCart();
        testCart.addProduct(products[1], 1); // $24.99 (below $100 minimum)
        
        try {
            testCart.applyCoupon('WELCOME20');
            return false; // Should not reach here
        } catch (error) {
            return error.message.includes('Minimum order of $100 required');
        }
    }
);

// Test: Edge Cases
testRunner.addTest(
    'Edge Cases Handling',
    'Handle negative quantities, zero quantities, and null products',
    () => {
        const testCart = new ShoppingCart();
        const product = products[0];
        
        // Test negative quantity
        const result1 = testCart.addProduct(product, -1);
        // Test zero quantity
        const result2 = testCart.addProduct(product, 0);
        // Test null product
        const result3 = testCart.addProduct(null, 1);
        
        return !result1 && !result2 && !result3 && testCart.isEmpty();
    }
);

// Enhanced initialization function
function initializeApplication() {
    try {
        initializeProducts();
        renderProducts();
        updateCartUI();
        
        // Welcome message
        setTimeout(() => {
            toast.show('Welcome to Orange Store! 🧡', 'info', 2000);
        }, 500);
        
    } catch (error) {
        console.error('Initialization error:', error);
        toast.show('Error initializing application', 'error');
    }
}

// Event listeners with enhanced error handling
document.addEventListener('DOMContentLoaded', function() {
    try {
        // Initialize the application
        initializeApplication();

        // Cart toggle
        const cartToggle = document.getElementById('cartToggle');
        const cartClose = document.getElementById('cartClose');
        const cartOverlay = document.getElementById('cartOverlay');

        if (cartToggle) cartToggle.addEventListener('click', toggleCart);
        if (cartClose) cartClose.addEventListener('click', closeCart);
        if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

        // Escape key to close cart
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeCart();
            }
        });

        // Coupon controls
        const applyCouponBtn = document.getElementById('applyCoupon');
        const couponInput = document.getElementById('couponInput');
        const removeCouponBtn = document.getElementById('removeCoupon');

        if (applyCouponBtn) applyCouponBtn.addEventListener('click', applyCoupon);
        if (couponInput) {
            couponInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    applyCoupon();
                }
            });
        }
        if (removeCouponBtn) removeCouponBtn.addEventListener('click', removeCoupon);

        // Clear cart
        const clearCartBtn = document.getElementById('clearCart');
        if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);

        // Test controls
        const runTestsBtn = document.getElementById('runTests');
        const toggleTestsBtn = document.getElementById('toggleTests');

        if (runTestsBtn) {
            runTestsBtn.addEventListener('click', async () => {
                runTestsBtn.disabled = true;
                runTestsBtn.textContent = 'Running Tests...';
                
                try {
                    await testRunner.runTests();
                } finally {
                    runTestsBtn.disabled = false;
                    runTestsBtn.textContent = 'Run Tests';
                }
            });
        }

        if (toggleTestsBtn) {
            toggleTestsBtn.addEventListener('click', function() {
                const testResults = document.getElementById('testResults');
                if (testResults) {
                    const isCollapsed = testResults.classList.contains('collapsed');
                    testResults.classList.toggle('collapsed');
                    this.textContent = isCollapsed ? 'Hide Tests' : 'Show Tests';
                }
            });
        }

        // Auto-run tests after initialization
        setTimeout(() => {
            testRunner.runTests();
        }, 1000);

    } catch (error) {
        console.error('Error setting up event listeners:', error);
    }
});