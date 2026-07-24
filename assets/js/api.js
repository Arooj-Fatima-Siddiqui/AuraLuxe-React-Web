/**
 * WooCommerce API Client with Premium Luxury Mock Fallback
 */
class WooCommerceAPI {
    constructor() {
        this.baseUrl = window.WC_CONFIG.apiUrl;
        this.key = window.WC_CONFIG.consumerKey;
        this.secret = window.WC_CONFIG.consumerSecret;
    }

    /**
     * Determines whether to use live API or mock data fallback
     */
    shouldUseMock() {
        return window.WC_CONFIG.useMockFallback || !this.key || !this.secret;
    }

    /**
     * Build authorized request URL
     */
    buildUrl(endpoint, params = {}) {
        const url = new URL(this.baseUrl + endpoint);
        url.searchParams.append('consumer_key', this.key);
        url.searchParams.append('consumer_secret', this.secret);
        
        Object.keys(params).forEach(key => {
            if (params[key] !== undefined && params[key] !== null) {
                url.searchParams.append(key, params[key]);
            }
        });
        return url.toString();
    }

    /**
     * Make API Request
     */
    async request(endpoint, method = 'GET', data = null, params = {}) {
        if (this.shouldUseMock()) {
            return this.getMockData(endpoint, params);
        }

        try {
            const url = this.buildUrl(endpoint, params);
            const options = {
                method,
                headers: {
                    'Content-Type': 'application/json'
                }
            };
            if (data && (method === 'POST' || method === 'PUT')) {
                options.body = JSON.stringify(data);
            }

            const response = await fetch(url, options);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.warn(`WooCommerce API connection failed. Falling back to premium demo data. Error: ${error.message}`);
            return this.getMockData(endpoint, params);
        }
    }

    // --- API Endpoint Methods ---

    async getProducts(params = {}) {
        // If category is a slug, resolve its numerical ID first
        if (params.category && isNaN(params.category) && !this.shouldUseMock()) {
            try {
                const categories = await this.getCategories();
                const matchedCat = categories.find(c => c.slug === params.category);
                if (matchedCat) {
                    params.category = matchedCat.id;
                }
            } catch (e) {
                console.error("Error resolving category slug to ID", e);
            }
        }
        return this.request('products', 'GET', null, params);
    }

    async getProduct(id) {
        return this.request(`products/${id}`, 'GET');
    }

    async getCategories(params = {}) {
        return this.request('products/categories', 'GET', null, params);
    }

    async getReviews(params = {}) {
        // WooCommerce endpoint: products/reviews
        return this.request('products/reviews', 'GET', null, params);
    }

    async createOrder(orderData) {
        return this.request('orders', 'POST', orderData);
    }

    async getOrders(params = {}) {
        return this.request('orders', 'GET', null, params);
    }

    async createCustomer(customerData) {
        return this.request('customers', 'POST', customerData);
    }

    // --- Mock Data Mockup ---
    getMockData(endpoint, params) {
        // Return structured mock data mimicking WooCommerce structure
        if (endpoint.startsWith('products/categories')) {
            return this.mockCategories();
        } else if (endpoint.startsWith('products/reviews')) {
            return this.mockReviews(params.product);
        } else if (endpoint.startsWith('products/')) {
            const id = parseInt(endpoint.split('/').pop());
            const product = this.mockProducts().find(p => p.id === id);
            return product || this.mockProducts()[0];
        } else if (endpoint === 'products') {
            let products = this.mockProducts();
            
            // Filter by featured
            if (params.featured === 'true' || params.featured === true) {
                products = products.filter(p => p.featured);
            }
            // Filter by sale
            if (params.on_sale === 'true' || params.on_sale === true) {
                products = products.filter(p => p.on_sale);
            }
            // Filter by category
            if (params.category) {
                products = products.filter(p => p.categories.some(c => c.id == params.category || c.slug === params.category));
            }
            // Filter by search query
            if (params.search) {
                const query = params.search.toLowerCase();
                products = products.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
            }
            // Sorting
            if (params.orderby === 'price') {
                products.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
                if (params.order === 'desc') products.reverse();
            } else if (params.orderby === 'date') {
                products.sort((a, b) => new Date(b.date_created) - new Date(a.date_created));
            } else if (params.orderby === 'rating') {
                products.sort((a, b) => parseFloat(b.average_rating) - parseFloat(a.average_rating));
            }

            return products;
        } else if (endpoint === 'orders') {
            return this.mockOrders();
        }
        return [];
    }

    mockCategories() {
        return [
            { id: 10, name: 'Outerwear', slug: 'outerwear', count: 12, image: { src: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=600&auto=format&fit=crop' } },
            { id: 11, name: 'Knitwear & Sweaters', slug: 'knitwear', count: 8, image: { src: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop' } },
            { id: 12, name: 'Dresses & Tailoring', slug: 'dresses', count: 15, image: { src: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop' } },
            { id: 13, name: 'Accessories & Bags', slug: 'accessories', count: 24, image: { src: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop' } },
            { id: 14, name: 'Footwear', slug: 'footwear', count: 18, image: { src: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop' } }
        ];
    }

    mockProducts() {
        return [
            {
                id: 101,
                name: 'Linen Belted Trench Coat',
                slug: 'linen-belted-trench-coat',
                price: '280.00',
                regular_price: '350.00',
                sale_price: '280.00',
                on_sale: true,
                featured: true,
                sku: 'LT-098-BE',
                stock_status: 'instock',
                stock_quantity: 12,
                categories: [{ id: 10, name: 'Outerwear', slug: 'outerwear' }],
                tags: [{ name: 'Linen' }, { name: 'Trench' }, { name: 'Premium' }],
                description: '<p>A classic silhouette updated for the modern wardrobe. Crafted from high-grade Belgian linen, this belted trench features double-breasted horn buttons, storm flaps, and an adjustable waist belt. Fully lined with a silk-blend satin for a smooth, comfortable fit. The perfect transitional layer.</p>',
                short_description: '<p>Belgian linen double-breasted trench coat with adjustable waist belt.</p>',
                average_rating: '4.8',
                rating_count: 14,
                attributes: [
                    { name: 'Color', options: ['Beige', 'Black'] },
                    { name: 'Size', options: ['XS', 'S', 'M', 'L', 'XL'] }
                ],
                images: [
                    { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop' },
                    { src: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800&auto=format&fit=crop' }
                ],
                date_created: '2026-06-01T08:00:00'
            },
            {
                id: 102,
                name: 'Minimalist Cashmere Sweater',
                slug: 'minimalist-cashmere-sweater',
                price: '195.00',
                regular_price: '195.00',
                sale_price: '',
                on_sale: false,
                featured: true,
                sku: 'CS-441-GY',
                stock_status: 'instock',
                stock_quantity: 8,
                categories: [{ id: 11, name: 'Knitwear & Sweaters', slug: 'knitwear' }],
                tags: [{ name: 'Cashmere' }, { name: 'Warm' }],
                description: '<p>Indulgently soft, this crewneck sweater is knitted from fine 100% Mongolian cashmere. Featuring ribbed trims and a slightly relaxed profile, it offers a luxurious texture and minimalist feel that pairs beautifully with tailored trousers or premium denim.</p>',
                short_description: '<p>Relaxed-fit crewneck sweater in ultra-soft 100% Mongolian cashmere.</p>',
                average_rating: '4.9',
                rating_count: 22,
                attributes: [
                    { name: 'Color', options: ['Heather Grey', 'Charcoal', 'Ivory'] },
                    { name: 'Size', options: ['S', 'M', 'L', 'XL'] }
                ],
                images: [
                    { src: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop' },
                    { src: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=800&auto=format&fit=crop' }
                ],
                date_created: '2026-05-15T08:00:00'
            },
            {
                id: 103,
                name: 'Silk Slip Midi Dress',
                slug: 'silk-slip-midi-dress',
                price: '210.00',
                regular_price: '240.00',
                sale_price: '210.00',
                on_sale: true,
                featured: false,
                sku: 'SD-102-BK',
                stock_status: 'instock',
                stock_quantity: 15,
                categories: [{ id: 12, name: 'Dresses & Tailoring', slug: 'dresses' }],
                tags: [{ name: 'Silk' }, { name: 'Evening' }],
                description: '<p>Cut on the bias for a beautiful drape that fits the body elegantly, this midi slip dress is crafted from heavy-weight silk satin. Features a delicate cowl neckline, adjustable crossover spaghetti straps, and a clean finished hem.</p>',
                short_description: '<p>100% silk satin bias-cut slip dress with cowl neck.</p>',
                average_rating: '4.7',
                rating_count: 9,
                attributes: [
                    { name: 'Color', options: ['Black', 'Champagne Gold', 'Emerald'] },
                    { name: 'Size', options: ['XS', 'S', 'M', 'L'] }
                ],
                images: [
                    { src: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800&auto=format&fit=crop' },
                    { src: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop' }
                ],
                date_created: '2026-06-10T08:00:00'
            },
            {
                id: 104,
                name: 'Structured Wool Blazer',
                slug: 'structured-wool-blazer',
                price: '320.00',
                regular_price: '320.00',
                sale_price: '',
                on_sale: false,
                featured: true,
                sku: 'WB-905-NV',
                stock_status: 'instock',
                stock_quantity: 5,
                categories: [{ id: 12, name: 'Dresses & Tailoring', slug: 'dresses' }, { id: 10, name: 'Outerwear', slug: 'outerwear' }],
                tags: [{ name: 'Tailored' }, { name: 'Wool' }],
                description: '<p>A sartorial essential. This blazer is meticulously constructed from 100% fine Italian virgin wool. Features structured shoulders, peak lapels, a single button front closure, and flap pockets. Pair with matching trousers for a complete luxury power suit.</p>',
                short_description: '<p>Structured double-breasted virgin wool blazer with peak lapels.</p>',
                average_rating: '5.0',
                rating_count: 18,
                attributes: [
                    { name: 'Color', options: ['Navy Blue', 'Midnight Black'] },
                    { name: 'Size', options: ['S', 'M', 'L', 'XL'] }
                ],
                images: [
                    { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop' }
                ],
                date_created: '2026-04-20T08:00:00'
            },
            {
                id: 105,
                name: 'Soft Leather Shoulder Bag',
                slug: 'soft-leather-shoulder-bag',
                price: '185.00',
                regular_price: '230.00',
                sale_price: '185.00',
                on_sale: true,
                featured: false,
                sku: 'LB-312-BR',
                stock_status: 'instock',
                stock_quantity: 20,
                categories: [{ id: 13, name: 'Accessories & Bags', slug: 'accessories' }],
                tags: [{ name: 'Leather' }, { name: 'Bag' }],
                description: '<p>Beautifully slouchy yet polished, this shoulder bag is handcrafted from butter-soft Italian pebble-grain leather. Designed with a spacious suede-lined interior, gold-tone hardware, a secure zip pocket, and an adjustable shoulder strap.</p>',
                short_description: '<p>Italian pebble-grain leather bag with suede lining and gold accents.</p>',
                average_rating: '4.6',
                rating_count: 11,
                attributes: [
                    { name: 'Color', options: ['Tan Brown', 'Ebony Black', 'Off-White'] }
                ],
                images: [
                    { src: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop' }
                ],
                date_created: '2026-06-18T08:00:00'
            },
            {
                id: 106,
                name: 'Handcrafted Suede Loafers',
                slug: 'handcrafted-suede-loafers',
                price: '220.00',
                regular_price: '220.00',
                sale_price: '',
                on_sale: false,
                featured: false,
                sku: 'SL-509-BR',
                stock_status: 'outofstock',
                stock_quantity: 0,
                categories: [{ id: 14, name: 'Footwear', slug: 'footwear' }],
                tags: [{ name: 'Shoes' }, { name: 'Suede' }],
                description: '<p>Exquisite craftsmanship meets timeless design. These loafers are made in Florence from premium water-resistant calf suede. Features classic apron stitching, a cushioned leather footbed for comfort, and a durable leather sole with rubber grips.</p>',
                short_description: '<p>Premium Florentine suede loafers with cushioned footbed.</p>',
                average_rating: '4.8',
                rating_count: 31,
                attributes: [
                    { name: 'Color', options: ['Chestnut', 'Dark Navy'] },
                    { name: 'Size', options: ['40', '41', '42', '43', '44'] }
                ],
                images: [
                    { src: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop' }
                ],
                date_created: '2026-05-30T08:00:00'
            },
            {
                id: 107,
                name: 'Ribbed Merino Wool Scarf',
                slug: 'ribbed-merino-wool-scarf',
                price: '65.00',
                regular_price: '85.00',
                sale_price: '65.00',
                on_sale: true,
                featured: false,
                sku: 'MS-201-OA',
                stock_status: 'instock',
                stock_quantity: 45,
                categories: [{ id: 13, name: 'Accessories & Bags', slug: 'accessories' }],
                tags: [{ name: 'Knitwear' }, { name: 'Merino' }],
                description: '<p>A winter staple designed to keep you warm with elegance. Woven from 100% extra-fine Merino wool in a thick, chunky ribbed knit. Finished with minimal raw hems and a discrete logo patch.</p>',
                short_description: '<p>Thick ribbed knit scarf crafted from 100% extra-fine Merino wool.</p>',
                average_rating: '4.9',
                rating_count: 7,
                attributes: [
                    { name: 'Color', options: ['Oatmeal', 'Olive Green', 'Charcoal'] }
                ],
                images: [
                    { src: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=800&auto=format&fit=crop' }
                ],
                date_created: '2026-06-25T08:00:00'
            },
            {
                id: 108,
                name: 'Pleated High-Waisted Trouser',
                slug: 'pleated-high-waisted-trouser',
                price: '160.00',
                regular_price: '160.00',
                sale_price: '',
                on_sale: false,
                featured: true,
                sku: 'PT-802-BK',
                stock_status: 'instock',
                stock_quantity: 14,
                categories: [{ id: 12, name: 'Dresses & Tailoring', slug: 'dresses' }],
                tags: [{ name: 'Trouser' }, { name: 'Office' }],
                description: '<p>An ultra-flattering wide-leg silhouette. Tailored with single front pleats, a high rise waist, belt loops, side slip pockets, and rear welt pockets. Made from a breathable wool-blend fabric with a beautiful drape.</p>',
                short_description: '<p>Wide-leg tailored high-waisted trousers in dry wool-blend.</p>',
                average_rating: '4.7',
                rating_count: 15,
                attributes: [
                    { name: 'Color', options: ['Black', 'Sand', 'Sage Green'] },
                    { name: 'Size', options: ['34', '36', '38', '40', '42'] }
                ],
                images: [
                    { src: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop' }
                ],
                date_created: '2026-06-22T08:00:00'
            }
        ];
    }

    mockReviews(productId) {
        const reviews = [
            { id: 1, reviewer: 'Charlotte V.', reviewer_email: 'charlotte@example.com', review: 'Absolutely love the feel of the fabric. The drape is elegant and it runs true to size. High quality sewing details!', rating: 5, date_created: '2026-06-20T14:30:00' },
            { id: 2, reviewer: 'Julian H.', reviewer_email: 'julian@example.com', review: 'A beautiful luxury staple. Fabric is soft, durable, and handles regular wear easily. Exceptional purchase.', rating: 5, date_created: '2026-06-18T10:15:00' },
            { id: 3, reviewer: 'Eleanor P.', reviewer_email: 'eleanor@example.com', review: 'Excellent craftsmanship. The packaging was exquisite too. Would highly recommend this brand.', rating: 4, date_created: '2026-06-15T09:45:00' }
        ];
        return reviews;
    }

    mockOrders() {
        return [
            {
                id: 4001,
                status: 'completed',
                date_created: '2026-07-01T14:32:00',
                total: '495.00',
                line_items: [
                    { name: 'Minimalist Cashmere Sweater', quantity: 1, total: '195.00' },
                    { name: 'Structured Wool Blazer', quantity: 1, total: '320.00' }
                ]
            },
            {
                id: 3954,
                status: 'processing',
                date_created: '2026-07-06T11:15:00',
                total: '280.00',
                line_items: [
                    { name: 'Linen Belted Trench Coat', quantity: 1, total: '280.00' }
                ]
            }
        ];
    }
}

// Export global instance
window.apiClient = new WooCommerceAPI();
