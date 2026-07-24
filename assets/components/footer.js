/**
 * Luxury Footer Component
 */
const FooterComponent = {
    render() {
        const footerHTML = `
            <footer class="footer py-5 mt-5">
                <!-- Newsletter Section -->
                <div class="newsletter-section border-bottom border-secondary-subtle pb-5 mb-5">
                    <div class="container px-lg-5">
                        <div class="row align-items-center">
                            <div class="col-lg-6 mb-4 mb-lg-0 text-start">
                                <h4 class="text-uppercase tracking-wider fw-bold text-dark mb-2">Subscribe to our newsletter</h4>
                                <p class="text-muted mb-0 font-secondary fs-sm">Be the first to receive updates on collections, exclusive campaigns, and editorial contents.</p>
                            </div>
                            <div class="col-lg-6">
                                <form id="newsletter-form" class="newsletter-form d-flex gap-2">
                                    <input type="email" id="newsletter-email" class="form-control rounded-0 border-dark bg-transparent py-3" placeholder="Enter your email address" required>
                                    <button type="submit" class="btn btn-dark rounded-0 px-4 text-uppercase tracking-wider">Subscribe</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="container px-lg-5">
                    <div class="row">
                        <!-- Company Info -->
                        <div class="col-lg-4 col-md-6 mb-4 mb-lg-0 pe-lg-5">
                            <h5 class="text-uppercase tracking-wider fw-bold text-dark mb-4">AURA LUXE</h5>
                            <p class="text-muted fs-sm mb-4 font-secondary lh-lg">Aura Luxe is a premium high-end fashion label defining modern tailored elegance. Meticulously designed, sustainably sourced, and curated for the refined modern wardrobe.</p>
                            <!-- Social Icons -->
                            <div class="d-flex gap-3 mb-4">
                                <a href="#" class="social-icon" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
                                <a href="#" class="social-icon" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
                                <a href="#" class="social-icon" aria-label="Pinterest"><i class="bi bi-pinterest"></i></a>
                                <a href="#" class="social-icon" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>
                            </div>
                        </div>

                        <!-- Quick Links -->
                        <div class="col-lg-2 col-md-6 mb-4 mb-lg-0">
                            <h6 class="text-uppercase tracking-wider fw-bold text-dark mb-4">Quick Links</h6>
                            <ul class="list-unstyled d-grid gap-2 fs-sm">
                                <li><a href="shop.html" class="footer-link">Shop Collection</a></li>
                                <li><a href="about.html" class="footer-link">Our Brand Story</a></li>
                                <li><a href="contact.html#faq" class="footer-link">Frequently Asked Questions</a></li>
                                <li><a href="contact.html" class="footer-link">Store Locations</a></li>
                            </ul>
                        </div>

                        <!-- Categories -->
                        <div class="col-lg-2 col-md-6 mb-4 mb-lg-0">
                            <h6 class="text-uppercase tracking-wider fw-bold text-dark mb-4">Categories</h6>
                            <ul class="list-unstyled d-grid gap-2 fs-sm">
                                <li><a href="shop.html?category=outerwear" class="footer-link">Outerwear & Coats</a></li>
                                <li><a href="shop.html?category=knitwear" class="footer-link">Fine Knitwear</a></li>
                                <li><a href="shop.html?category=dresses" class="footer-link">Tailored Dresses</a></li>
                                <li><a href="shop.html?category=accessories" class="footer-link">Premium Accessories</a></li>
                            </ul>
                        </div>

                        <!-- Customer Support -->
                        <div class="col-lg-4 col-md-6 mb-4 mb-lg-0 ps-lg-5">
                            <h6 class="text-uppercase tracking-wider fw-bold text-dark mb-4">Client Services</h6>
                            <ul class="list-unstyled d-grid gap-3 fs-sm text-muted font-secondary">
                                <li class="d-flex align-items-start gap-2">
                                    <i class="bi bi-telephone text-dark mt-1"></i>
                                    <span>+1 (800) 555-LUXE (Complimentary Support)</span>
                                </li>
                                <li class="d-flex align-items-start gap-2">
                                    <i class="bi bi-envelope text-dark mt-1"></i>
                                    <span>concierge@auraluxe.com</span>
                                </li>
                                <li class="d-flex align-items-start gap-2">
                                    <i class="bi bi-geo-alt text-dark mt-1"></i>
                                    <span>Aura Luxe Flagship Store, Fifth Avenue, NY 10019</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <!-- Bottom Bar -->
                    <div class="bottom-bar border-top border-secondary-subtle pt-4 mt-5 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
                        <div class="copyright text-muted fs-xs font-secondary">
                            &copy; 2026 AURA LUXE. All Rights Reserved. Crafted with precision.
                        </div>
                        <div class="payment-methods d-flex gap-3 text-muted fs-4">
                            <i class="bi bi-credit-card" title="Visa / MasterCard"></i>
                            <i class="bi bi-paypal" title="PayPal"></i>
                            <i class="bi bi-wallet2" title="Apple Pay"></i>
                        </div>
                    </div>
                </div>
            </footer>
        `;

        const footerPlaceholder = document.getElementById('footer-placeholder');
        if (footerPlaceholder) {
            footerPlaceholder.outerHTML = footerHTML;
        } else {
            const tempDiv = document.createElement('footer');
            tempDiv.id = 'main-footer';
            tempDiv.innerHTML = footerHTML;
            document.body.appendChild(tempDiv);
        }

        // Add newsletter submit handler
        const newsletterForm = document.getElementById('newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const emailInput = document.getElementById('newsletter-email');
                if (emailInput && emailInput.value) {
                    CartSystem.showToast('Thank you for subscribing to Aura Luxe newsletters!');
                    emailInput.value = '';
                }
            });
        }
    }
};

window.FooterComponent = FooterComponent;
document.addEventListener('DOMContentLoaded', () => FooterComponent.render());
