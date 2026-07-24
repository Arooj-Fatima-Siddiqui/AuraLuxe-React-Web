/**
 * Luxury Product Card Component
 */
const ProductCard = {
    /**
     * Render product card HTML structure
     * @param {Object} product WooCommerce Product Object
     */
    render(product) {
        const id = product.id;
        const name = product.name;
        const price = parseFloat(product.price);
        const regularPrice = parseFloat(product.regular_price || product.price);
        const isSale = product.on_sale && product.sale_price;
        const discountPercent = isSale ? Math.round(((regularPrice - price) / regularPrice) * 100) : 0;
        
        const mainImage = product.images && product.images.length > 0 
            ? product.images[0].src 
            : 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&auto=format&fit=crop';
        
        const hoverImage = product.images && product.images.length > 1 
            ? product.images[1].src 
            : mainImage;

        const isOutOfStock = product.stock_status === 'outofstock';
        const inWishlist = WishlistSystem.has(id);

        const rating = parseFloat(product.average_rating || 0);
        const ratingCount = product.rating_count || 0;
        
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                starsHTML += '<i class="bi bi-star-fill text-accent"></i>';
            } else if (i - 0.5 <= rating) {
                starsHTML += '<i class="bi bi-star-half text-accent"></i>';
            } else {
                starsHTML += '<i class="bi bi-star text-accent-subtle text-muted"></i>';
            }
        }

        return `
            <div class="product-card card border-0 bg-transparent h-100 rounded-0" data-id="${id}">
                <!-- Product Media Area -->
                <div class="position-relative overflow-hidden product-media bg-light height-400">
                    <!-- Badges -->
                    <div class="position-absolute top-0 start-0 m-3 z-3 d-flex flex-column gap-2">
                        ${isSale ? `<span class="badge bg-accent text-dark rounded-0 px-3 py-2 text-uppercase tracking-wider fw-bold">-${discountPercent}%</span>` : ''}
                        ${isOutOfStock ? `<span class="badge bg-dark text-white rounded-0 px-3 py-2 text-uppercase tracking-wider">Out Of Stock</span>` : ''}
                        ${product.featured ? `<span class="badge bg-white text-dark rounded-0 border border-dark px-3 py-2 text-uppercase tracking-wider">Limited</span>` : ''}
                    </div>

                    <!-- Wishlist Button -->
                    <button class="wishlist-btn position-absolute top-0 end-0 m-3 z-3 border-0 bg-white rounded-circle p-2 shadow-sm" 
                            onclick="event.preventDefault(); event.stopPropagation(); toggleWishlist(${id});" 
                            aria-label="Add to Wishlist"
                            id="wishlist-btn-${id}">
                        <i class="bi ${inWishlist ? 'bi-heart-fill text-danger' : 'bi-heart'} fs-5"></i>
                    </button>

                    <!-- Product Image Link -->
                    <a href="product.html?id=${id}" class="d-block w-100 h-100">
                        <img src="${mainImage}" class="img-fluid w-100 h-100 object-fit-cover main-img" alt="${name}">
                        <img src="${hoverImage}" class="img-fluid w-100 h-100 object-fit-cover hover-img position-absolute top-0 start-0 w-100 h-100 opacity-0" alt="${name} detail">
                    </a>

                    <!-- Hover Quick Actions Bar -->
                    <div class="product-actions-bar position-absolute bottom-0 start-0 w-100 p-3 z-3 bg-glass border-top translate-y-100">
                        <div class="d-flex gap-2">
                            <button class="btn btn-dark w-100 rounded-0 py-2 fs-xs text-uppercase tracking-wider text-nowrap" 
                                    onclick="event.preventDefault(); event.stopPropagation(); quickAddToCart(${id});"
                                    ${isOutOfStock ? 'disabled' : ''}>
                                <i class="bi bi-bag me-1"></i> Add to Cart
                            </button>
                            <button class="btn btn-outline-dark rounded-0 p-2" 
                                    onclick="event.preventDefault(); event.stopPropagation(); triggerQuickView(${id});" 
                                    title="Quick View"
                                    data-bs-toggle="modal" 
                                    data-bs-target="#quickViewModal">
                                <i class="bi bi-eye"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Product Details -->
                <div class="card-body p-0 pt-3 text-start">
                    <p class="text-muted text-uppercase fs-xxs tracking-widest mb-1">${product.categories && product.categories.length > 0 ? product.categories[0].name : 'Collection'}</p>
                    <h3 class="card-title fs-sm fw-semibold mb-2">
                        <a href="product.html?id=${id}" class="text-dark text-decoration-none text-truncate d-block">${name}</a>
                    </h3>
                    
                    <!-- Stars Rating -->
                    <div class="rating-stars mb-2 fs-xs">
                        ${starsHTML} <span class="text-muted font-secondary fs-xxs">(${ratingCount})</span>
                    </div>

                    <!-- Pricing -->
                    <div class="d-flex gap-2 align-items-center">
                        ${isSale 
                            ? `<span class="text-accent fw-bold fs-md font-secondary">$${price.toFixed(2)}</span>
                               <span class="text-muted text-decoration-line-through fs-sm font-secondary">$${regularPrice.toFixed(2)}</span>`
                            : `<span class="text-dark fw-bold fs-md font-secondary">$${price.toFixed(2)}</span>`
                        }
                    </div>
                </div>
            </div>
        `;
    }
};

// Global Quick Cart Helper
window.quickAddToCart = async function(productId) {
    try {
        const product = await window.apiClient.getProduct(productId);
        if (product) {
            window.CartSystem.add(product, 1);
        }
    } catch (e) {
        console.error('Error adding to cart', e);
    }
};

// Global Wishlist Toggle Helper
window.toggleWishlist = async function(productId) {
    try {
        const product = await window.apiClient.getProduct(productId);
        if (product) {
            const added = window.WishlistSystem.toggle(product);
            const btnIcon = document.querySelector(`#wishlist-btn-${productId} i`);
            if (btnIcon) {
                if (added) {
                    btnIcon.className = 'bi bi-heart-fill text-danger fs-5';
                } else {
                    btnIcon.className = 'bi bi-heart fs-5';
                }
            }
        }
    } catch (e) {
        console.error('Error toggling wishlist', e);
    }
};

// Global Quick View Trigger
window.triggerQuickView = async function(productId) {
    const modalBody = document.querySelector('#quickViewModal .modal-body');
    if (!modalBody) return;
    
    // Set loading skeleton state
    modalBody.innerHTML = `
        <div class="text-center py-5">
            <div class="spinner-border text-dark" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
            <p class="mt-3 text-uppercase tracking-wider fs-xs text-muted">Retrieving luxury item details...</p>
        </div>
    `;

    try {
        const product = await window.apiClient.getProduct(productId);
        if (!product) return;

        const id = product.id;
        const name = product.name;
        const price = parseFloat(product.price);
        const regularPrice = parseFloat(product.regular_price || product.price);
        const isSale = product.on_sale && product.sale_price;
        const discountPercent = isSale ? Math.round(((regularPrice - price) / regularPrice) * 100) : 0;
        const isOutOfStock = product.stock_status === 'outofstock';
        
        const mainImage = product.images && product.images.length > 0 
            ? product.images[0].src 
            : 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&auto=format&fit=crop';

        modalBody.innerHTML = `
            <div class="row g-4">
                <div class="col-md-6">
                    <div class="bg-light height-400 overflow-hidden">
                        <img src="${mainImage}" class="w-100 h-100 object-fit-cover" alt="${name}">
                    </div>
                </div>
                <div class="col-md-6 d-flex flex-column justify-content-between">
                    <div>
                        <p class="text-muted text-uppercase fs-xxs tracking-widest mb-1">${product.categories && product.categories.length > 0 ? product.categories[0].name : 'Collection'}</p>
                        <h3 class="fw-bold text-uppercase mb-3">${name}</h3>
                        
                        <!-- Pricing -->
                        <div class="d-flex gap-2 align-items-center mb-3">
                            ${isSale 
                                ? `<span class="text-accent fw-bold fs-3 font-secondary">$${price.toFixed(2)}</span>
                                   <span class="text-muted text-decoration-line-through fs-5 font-secondary">$${regularPrice.toFixed(2)}</span>`
                                : `<span class="text-dark fw-bold fs-3 font-secondary">$${price.toFixed(2)}</span>`
                            }
                        </div>

                        <div class="fs-sm font-secondary mb-4">${product.short_description || product.description}</div>
                        
                        <!-- Attributes selectors -->
                        ${product.attributes && product.attributes.length > 0 ? product.attributes.map(attr => `
                            <div class="mb-3">
                                <label class="form-label text-uppercase fw-bold fs-xxs tracking-wider mb-2">${attr.name}</label>
                                <select class="form-select rounded-0 bg-transparent border-dark fs-xs quickview-attr-select" data-name="${attr.name}">
                                    ${attr.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                                </select>
                            </div>
                        `).join('') : ''}
                    </div>

                    <div>
                        <div class="row g-2 align-items-center mt-3">
                            <div class="col-8">
                                <button class="btn btn-dark w-100 rounded-0 py-3 text-uppercase tracking-wider text-nowrap" 
                                        onclick="submitQuickViewCart(${id})"
                                        ${isOutOfStock ? 'disabled' : ''}>
                                    <i class="bi bi-bag me-2"></i> Add to Cart
                                </button>
                            </div>
                            <div class="col-4">
                                <a href="product.html?id=${id}" class="btn btn-outline-dark w-100 rounded-0 py-3 text-uppercase tracking-wider fs-xs">
                                    Details
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } catch (e) {
        modalBody.innerHTML = `<div class="alert alert-danger">Error loading product details.</div>`;
    }
};

window.submitQuickViewCart = async function(productId) {
    try {
        const product = await window.apiClient.getProduct(productId);
        if (!product) return;

        const attrSelects = document.querySelectorAll('.quickview-attr-select');
        const attributes = {};
        attrSelects.forEach(select => {
            attributes[select.getAttribute('data-name')] = select.value;
        });

        window.CartSystem.add(product, 1, attributes);
        
        // Hide Bootstrap modal
        const modalEl = document.getElementById('quickViewModal');
        const modal = bootstrap.Modal.getInstance(modalEl);
        if (modal) modal.hide();
    } catch (e) {
        console.error('Quick Add Failed', e);
    }
};

window.ProductCard = ProductCard;
