/**
 * Core Application Initialization & Animations
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial State sync
    CartSystem.updateBadge();
    WishlistSystem.updateBadge();

    // 2. Sticky Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });
    }

    // 3. Subtle Scroll Animations Trigger (Intersection Observer)
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    if ('IntersectionObserver' in window && animateElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target); // Trigger once
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animateElements.forEach(el => observer.observe(el));
    }

    // 4. Quick View Modal Structure (Appended to body if missing)
    if (!document.getElementById('quickViewModal')) {
        const quickViewModalHTML = `
            <div class="modal fade" id="quickViewModal" tabindex="-1" aria-labelledby="quickViewModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg modal-dialog-centered">
                    <div class="modal-content rounded-0 border-0 shadow-lg">
                        <div class="modal-header border-0 pb-0 justify-content-end">
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body p-4 pt-0">
                            <!-- Injected dynamically by productCard.js -->
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', quickViewModalHTML);
    }
});

/**
 * Utility: Parse URL query parameters
 */
function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

/**
 * Utility: Set loading state skeleton templates
 */
function getSkeletonGrid(count = 4) {
    let skeletons = '';
    for (let i = 0; i < count; i++) {
        skeletons += `
            <div class="col-md-3 col-sm-6 mb-4">
                <div class="card border-0 bg-transparent h-100 rounded-0 skeleton-card">
                    <div class="skeleton height-400 mb-3"></div>
                    <div class="skeleton height-20 mb-2 w-75"></div>
                    <div class="skeleton height-15 mb-2 w-50"></div>
                    <div class="skeleton height-25 w-25"></div>
                </div>
            </div>
        `;
    }
    return skeletons;
}

window.getUrlParam = getUrlParam;
window.getSkeletonGrid = getSkeletonGrid;
