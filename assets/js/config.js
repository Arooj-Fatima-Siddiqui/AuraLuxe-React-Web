/**
 * WooCommerce API Configuration
 */
const WC_CONFIG = {
    // Replace with your local WordPress shop domain
    baseUrl: 'https://codexcel.wp1.host/',
    apiUrl: 'https://codexcel.wp1.host/wp-json/wc/v3/',
    
    // Add your WooCommerce Consumer Key and Consumer Secret here
    consumerKey: 'ck_068c213b6122746686a83bdf3868f39b5bf80b5b',
    consumerSecret: 'cs_5274711a6431643ff7a468a8a241c2f0a50d7a83',
    
    // Fallback Mock Mode: when true (or when keys are empty), loads high-quality luxury items
    useMockFallback: false,
    
    // Store settings
    storeName: 'AURA LUXE',
    currency: '$',
    currencyCode: 'USD',
    taxRate: 0.08, // 8% sales tax
    shippingMethods: [
        { id: 'standard', name: 'Standard Delivery', price: 15.00, time: '3-5 business days' },
        { id: 'express', name: 'Express Shipping', price: 35.00, time: '1-2 business days' },
        { id: 'complimentary', name: 'Complimentary Shipping (Orders > $500)', price: 0.00, time: '2-4 business days' }
    ]
};

// Export to window object for global access
window.WC_CONFIG = WC_CONFIG;
