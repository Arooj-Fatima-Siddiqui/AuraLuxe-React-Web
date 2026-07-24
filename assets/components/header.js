/**
 * Luxury Sticky Header Component
 */
const HeaderComponent = {
    render() {
        const headerHTML = `
            <!-- Announcement Bar -->
            <div class="announcement-bar text-center py-2 text-uppercase fs-xs">
                <span>Complimentary Worldwide Delivery on Orders Over $500 • code: AURASHIP</span>
            </div>

            <!-- Main Navigation -->
            <nav class="navbar navbar-expand-lg navbar-light bg-glass sticky-top py-3">
                <div class="container-fluid px-lg-5">
                    <!-- Brand Logo -->
                    <a class="navbar-brand text-uppercase tracking-wider fw-bold text-dark fs-3" href="index.html">
                        AURA <span class="text-accent">LUXE</span>
                    </a>

                    <!-- Mobile Toggler -->
                    <button class="navbar-toggler border-0" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileNav" aria-controls="mobileNav" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <!-- Desktop Menu -->
                    <div class="collapse navbar-collapse justify-content-center" id="desktopNav">
                        <ul class="navbar-nav mb-2 mb-lg-0 text-uppercase fw-semibold tracking-wide">
                            <li class="nav-item px-3">
                                <a class="nav-link text-dark" href="index.html">Home</a>
                            </li>
                            <li class="nav-item px-3 dropdown mega-dropdown">
                                <a class="nav-link dropdown-toggle text-dark" href="shop.html" id="shopDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Shop
                                </a>
                                <div class="dropdown-menu mega-menu-content border-0 rounded-0 shadow-sm p-4 w-100 container" aria-labelledby="shopDropdown">
                                    <div class="row">
                                        <div class="col-md-3">
                                            <h6 class="text-uppercase fw-bold text-accent mb-3">Categories</h6>
                                            <ul class="list-unstyled text-capitalize">
                                                <li><a class="dropdown-item py-1" href="shop.html?category=outerwear">Outerwear</a></li>
                                                <li><a class="dropdown-item py-1" href="shop.html?category=knitwear">Knitwear</a></li>
                                                <li><a class="dropdown-item py-1" href="shop.html?category=dresses">Dresses & Tailoring</a></li>
                                                <li><a class="dropdown-item py-1" href="shop.html?category=accessories">Accessories</a></li>
                                                <li><a class="dropdown-item py-1" href="shop.html?category=footwear">Footwear</a></li>
                                            </ul>
                                        </div>
                                        <div class="col-md-3">
                                            <h6 class="text-uppercase fw-bold text-accent mb-3">Collections</h6>
                                            <ul class="list-unstyled">
                                                <li><a class="dropdown-item py-1" href="shop.html?filter=new-arrivals">New Arrivals</a></li>
                                                <li><a class="dropdown-item py-1" href="shop.html?filter=best-sellers">Best Sellers</a></li>
                                                <li><a class="dropdown-item py-1" href="shop.html?filter=sale">Sale & Limited Offers</a></li>
                                            </ul>
                                        </div>
                                        <div class="col-md-6 d-none d-md-block">
                                            <div class="row">
                                                <div class="col-6">
                                                    <div class="position-relative overflow-hidden rounded shadow-sm height-150">
                                                        <img src="https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=300&auto=format&fit=crop" class="img-fluid w-100 h-100 object-fit-cover hover-zoom" alt="Outerwear Collection">
                                                        <div class="position-absolute bottom-0 start-0 p-3 bg-gradient-dark w-100">
                                                            <a href="shop.html?category=outerwear" class="text-white text-decoration-none fw-semibold">Outerwear</a>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="col-6">
                                                    <div class="position-relative overflow-hidden rounded shadow-sm height-150">
                                                        <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=300&auto=format&fit=crop" class="img-fluid w-100 h-100 object-fit-cover hover-zoom" alt="Dresses Collection">
                                                        <div class="position-absolute bottom-0 start-0 p-3 bg-gradient-dark w-100">
                                                            <a href="shop.html?category=dresses" class="text-white text-decoration-none fw-semibold">Tailored Dresses</a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                            <li class="nav-item px-3">
                                <a class="nav-link text-dark" href="about.html">Our Story</a>
                            </li>
                            <li class="nav-item px-3">
                                <a class="nav-link text-dark" href="contact.html">Contact</a>
                            </li>
                        </ul>
                    </div>

                    <!-- Icons / Utilities -->
                    <div class="d-flex align-items-center gap-3">
                        <!-- Search Trigger -->
                        <a href="#" class="text-dark p-2" data-bs-toggle="modal" data-bs-target="#searchModal" aria-label="Search">
                            <i class="bi bi-search fs-5"></i>
                        </a>

                        <!-- User Profile Dropdown -->
                        <div class="dropdown">
                            <a href="#" class="text-dark p-2 dropdown-toggle no-arrow" id="userMenu" role="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="User Account">
                                <i class="bi bi-person fs-4"></i>
                            </a>
                            <ul class="dropdown-menu dropdown-menu-end border-0 shadow-sm rounded-0 p-3" aria-labelledby="userMenu" style="min-width: 220px;">
                                <div id="user-dropdown-content">
                                    <!-- Rendered dynamically via auth.js and main.js -->
                                </div>
                            </ul>
                        </div>

                        <!-- Wishlist link -->
                        <a href="wishlist.html" class="text-dark p-2 position-relative" aria-label="Wishlist">
                            <i class="bi bi-heart fs-5"></i>
                            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-accent wishlist-badge" style="display: none;">0</span>
                        </a>

                        <!-- Cart Trigger -->
                        <a href="cart.html" class="text-dark p-2 position-relative" aria-label="Shopping Cart">
                            <i class="bi bi-bag fs-5"></i>
                            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark text-white cart-badge" style="display: none;">0</span>
                        </a>
                    </div>
                </div>
            </nav>

            <!-- Offcanvas Mobile Navigation Menu -->
            <div class="offcanvas offcanvas-start bg-white border-0 shadow" tabindex="-1" id="mobileNav" aria-labelledby="mobileNavLabel">
                <div class="offcanvas-header py-4 px-4 border-bottom">
                    <h5 class="offcanvas-title fw-bold text-uppercase" id="mobileNavLabel">AURA LUXE</h5>
                    <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div class="offcanvas-body p-4">
                    <ul class="navbar-nav text-uppercase fw-semibold tracking-wide gap-3">
                        <li class="nav-item">
                            <a class="nav-link text-dark py-2 border-bottom" href="index.html">Home</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-dark py-2 border-bottom" href="shop.html">Shop All</a>
                        </li>
                        <li class="nav-item ps-3">
                            <a class="nav-link text-dark py-1 fs-sm text-capitalize" href="shop.html?category=outerwear">- Outerwear</a>
                            <a class="nav-link text-dark py-1 fs-sm text-capitalize" href="shop.html?category=knitwear">- Knitwear</a>
                            <a class="nav-link text-dark py-1 fs-sm text-capitalize" href="shop.html?category=dresses">- Dresses & Tailoring</a>
                            <a class="nav-link text-dark py-1 fs-sm text-capitalize" href="shop.html?category=accessories">- Accessories</a>
                            <a class="nav-link text-dark py-1 fs-sm text-capitalize" href="shop.html?category=footwear">- Footwear</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-dark py-2 border-bottom" href="about.html">Our Story</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-dark py-2 border-bottom" href="contact.html">Contact</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-dark py-2 border-bottom" href="wishlist.html">Wishlist</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-dark py-2 border-bottom" href="account.html">My Account</a>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Search Modal Overlay -->
            <div class="modal fade" id="searchModal" tabindex="-1" aria-labelledby="searchModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-fullscreen modal-dialog-scrollable">
                    <div class="modal-content border-0" style="background: rgba(255, 255, 255, 0.98); backdrop-filter: blur(15px);">
                        <div class="modal-header border-0 container py-4 d-flex justify-content-between align-items-center">
                            <h5 class="modal-title fw-bold text-uppercase" id="searchModalLabel">Search Our Collections</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body container py-5">
                            <div class="row justify-content-center">
                                <div class="col-lg-8">
                                    <form action="shop.html" method="GET" class="position-relative mb-5">
                                        <input type="text" name="search" id="headerSearchInput" class="form-control form-control-lg border-0 border-bottom border-dark rounded-0 px-0 fs-2 bg-transparent focus-none" placeholder="What are you looking for?" required>
                                        <button type="submit" class="btn position-absolute end-0 bottom-0 mb-2 border-0 bg-transparent" aria-label="Submit Search">
                                            <i class="bi bi-arrow-right fs-2"></i>
                                        </button>
                                    </form>
                                    <div class="quick-links">
                                        <h6 class="text-uppercase fw-bold text-accent mb-3">Popular Searches</h6>
                                        <div class="d-flex flex-wrap gap-2">
                                            <a href="shop.html?search=trench" class="btn btn-outline-dark rounded-pill py-2 px-4 fs-xs">Trench Coat</a>
                                            <a href="shop.html?search=cashmere" class="btn btn-outline-dark rounded-pill py-2 px-4 fs-xs">Cashmere</a>
                                            <a href="shop.html?search=silk" class="btn btn-outline-dark rounded-pill py-2 px-4 fs-xs">Silk Dress</a>
                                            <a href="shop.html?search=leather" class="btn btn-outline-dark rounded-pill py-2 px-4 fs-xs">Leather Bags</a>
                                            <a href="shop.html?search=loafers" class="btn btn-outline-dark rounded-pill py-2 px-4 fs-xs">Loafers</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Render header
        const headerPlaceholder = document.getElementById('header-placeholder');
        if (headerPlaceholder) {
            headerPlaceholder.outerHTML = headerHTML;
        } else {
            const tempDiv = document.createElement('header');
            tempDiv.id = 'main-header';
            tempDiv.innerHTML = headerHTML;
            document.body.insertBefore(tempDiv, document.body.firstChild);
        }

        // Initialize user account dropdown states
        this.updateUserDropdown();
    },

    updateUserDropdown() {
        const dropdown = document.getElementById('user-dropdown-content');
        if (!dropdown) return;

        const user = AuthSystem.getCurrentUser();
        if (user) {
            dropdown.innerHTML = `
                <li class="px-2 py-1 mb-2 border-bottom">
                    <span class="d-block fw-bold text-dark text-truncate">${user.name}</span>
                    <span class="d-block text-muted fs-xs text-truncate">${user.email}</span>
                </li>
                <li><a class="dropdown-item py-2 fs-sm" href="account.html"><i class="bi bi-speedometer2 me-2"></i> Dashboard</a></li>
                <li><a class="dropdown-item py-2 fs-sm" href="account.html?tab=orders"><i class="bi bi-card-list me-2"></i> My Orders</a></li>
                <li><a class="dropdown-item py-2 fs-sm" href="account.html?tab=profile"><i class="bi bi-gear me-2"></i> Account Details</a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item py-2 fs-sm text-danger" href="#" onclick="AuthSystem.logout(); return false;"><i class="bi bi-box-arrow-right me-2"></i> Sign Out</a></li>
            `;
        } else {
            dropdown.innerHTML = `
                <li class="text-center py-2">
                    <p class="fs-xs text-muted mb-3">Sign in to check your order history & save preferences.</p>
                    <a href="account.html" class="btn btn-dark w-100 rounded-0 py-2 fs-xs text-uppercase tracking-wider">Sign In</a>
                    <div class="mt-2 text-center">
                        <span class="fs-xs text-muted">New customer? </span>
                        <a href="account.html?tab=register" class="fs-xs text-dark fw-bold text-decoration-underline">Register</a>
                    </div>
                </li>
            `;
        }
    }
};

window.HeaderComponent = HeaderComponent;
document.addEventListener('DOMContentLoaded', () => HeaderComponent.render());
