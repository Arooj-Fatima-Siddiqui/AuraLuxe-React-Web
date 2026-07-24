/**
 * E-Commerce Shopping Cart System
 */
const CartSystem = {
    storageKey: 'aura_luxe_cart',

    /**
     * Get all cart items
     */
    getItems() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Error parsing cart data', e);
            return [];
        }
    },

    /**
     * Add product to cart
     */
    add(product, quantity = 1, selectedAttributes = {}) {
        let items = this.getItems();
        const existingIndex = items.findIndex(item => 
            item.id === product.id && 
            JSON.stringify(item.attributes) === JSON.stringify(selectedAttributes)
        );

        if (existingIndex > -1) {
            items[existingIndex].quantity += parseInt(quantity);
        } else {
            items.push({
                id: product.id,
                name: product.name,
                price: parseFloat(product.price),
                image: product.images && product.images.length > 0 ? product.images[0].src : '',
                sku: product.sku || '',
                attributes: selectedAttributes,
                quantity: parseInt(quantity),
                stock_status: product.stock_status,
                stock_quantity: product.stock_quantity
            });
        }

        this.save(items);
        this.updateBadge();
        
        // Show success notification toast
        this.showToast(`${product.name} added to cart!`);
    },

    /**
     * Update quantity of an item
     */
    updateQuantity(productId, attributes, quantity) {
        let items = this.getItems();
        const index = items.findIndex(item => 
            item.id === productId && 
            JSON.stringify(item.attributes) === JSON.stringify(attributes)
        );

        if (index > -1) {
            if (quantity <= 0) {
                items.splice(index, 1);
            } else {
                items[index].quantity = parseInt(quantity);
            }
            this.save(items);
            this.updateBadge();
            // Dispatch custom event for pages to update
            window.dispatchEvent(new CustomEvent('cartUpdated'));
        }
    },

    /**
     * Remove item from cart
     */
    remove(productId, attributes) {
        let items = this.getItems();
        items = items.filter(item => 
            !(item.id === productId && JSON.stringify(item.attributes) === JSON.stringify(attributes))
        );
        this.save(items);
        this.updateBadge();
        window.dispatchEvent(new CustomEvent('cartUpdated'));
        this.showToast('Item removed from cart.');
    },

    /**
     * Clear all items in cart
     */
    clear() {
        this.save([]);
        this.updateBadge();
        window.dispatchEvent(new CustomEvent('cartUpdated'));
    },

    /**
     * Save cart to localStorage
     */
    save(items) {
        localStorage.setItem(this.storageKey, JSON.stringify(items));
    },

    /**
     * Calculate totals
     */
    getTotals() {
        const items = this.getItems();
        const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
        
        // Dynamic shipping pricing based on config & cart value
        let shipping = 0;
        let selectedShipping = localStorage.getItem('aura_luxe_shipping') || 'standard';
        
        if (subtotal > 0) {
            if (subtotal > 500) {
                shipping = 0; // complimentary for luxury orders over $500
            } else {
                const method = window.WC_CONFIG.shippingMethods.find(m => m.id === selectedShipping);
                shipping = method ? method.price : 15.00;
            }
        }

        const tax = subtotal * window.WC_CONFIG.taxRate;
        const total = subtotal + shipping + tax;

        return {
            subtotal,
            shipping,
            tax,
            total
        };
    },

    /**
     * Update cart badge indicators across pages
     */
    updateBadge() {
        const items = this.getItems();
        const count = items.reduce((total, item) => total + item.quantity, 0);
        const badges = document.querySelectorAll('.cart-badge');
        badges.forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'inline-block' : 'none';
        });
    },

    /**
     * Show premium toast notification
     */
    showToast(message) {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'position-fixed bottom-0 end-0 p-3';
            container.style.zIndex = '9999';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = 'toast show align-items-center text-white border-0';
        toast.style.background = 'rgba(0, 0, 0, 0.9)';
        toast.style.backdropFilter = 'blur(10px)';
        toast.style.fontFamily = 'Inter, sans-serif';
        toast.style.letterSpacing = '1px';
        toast.style.borderLeft = '4px solid #D4AF37';
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'assertive');
        toast.setAttribute('aria-atomic', 'true');

        toast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    <i class="bi bi-check-circle-fill text-accent me-2"></i> ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        `;

        container.appendChild(toast);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }
};

window.CartSystem = CartSystem;
document.addEventListener('DOMContentLoaded', () => CartSystem.updateBadge());
