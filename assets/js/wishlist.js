/**
 * E-Commerce Wishlist System
 */
const WishlistSystem = {
    storageKey: 'aura_luxe_wishlist',

    /**
     * Get all wishlist items
     */
    getItems() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Error parsing wishlist data', e);
            return [];
        }
    },

    /**
     * Toggle item in wishlist (Add/Remove)
     */
    toggle(product) {
        let items = this.getItems();
        const index = items.findIndex(item => item.id === product.id);

        if (index > -1) {
            items.splice(index, 1);
            this.save(items);
            this.updateBadge();
            CartSystem.showToast(`${product.name} removed from wishlist.`);
            window.dispatchEvent(new CustomEvent('wishlistUpdated'));
            return false; // Removed
        } else {
            items.push({
                id: product.id,
                name: product.name,
                price: parseFloat(product.price),
                image: product.images && product.images.length > 0 ? product.images[0].src : '',
                sku: product.sku || '',
                stock_status: product.stock_status || 'instock'
            });
            this.save(items);
            this.updateBadge();
            CartSystem.showToast(`${product.name} added to wishlist!`);
            window.dispatchEvent(new CustomEvent('wishlistUpdated'));
            return true; // Added
        }
    },

    /**
     * Check if product is in wishlist
     */
    has(productId) {
        const items = this.getItems();
        return items.some(item => item.id === parseInt(productId));
    },

    /**
     * Save wishlist to localStorage
     */
    save(items) {
        localStorage.setItem(this.storageKey, JSON.stringify(items));
    },

    /**
     * Update wishlist badge indicators across pages
     */
    updateBadge() {
        const items = this.getItems();
        const count = items.length;
        const badges = document.querySelectorAll('.wishlist-badge');
        badges.forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'inline-block' : 'none';
        });
    }
};

window.WishlistSystem = WishlistSystem;
document.addEventListener('DOMContentLoaded', () => WishlistSystem.updateBadge());
