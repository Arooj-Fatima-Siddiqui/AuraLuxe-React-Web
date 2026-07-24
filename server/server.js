require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

// WooCommerce Credentials
const WC_BASE = process.env.WC_BASE_URL;
const WC_KEY = process.env.WC_CONSUMER_KEY;
const WC_SECRET = process.env.WC_CONSUMER_SECRET;

if (!WC_BASE || !WC_KEY || !WC_SECRET) {
  console.error('❌ Missing WooCommerce config. Please create server/.env with WC_BASE_URL, WC_CONSUMER_KEY, and WC_CONSUMER_SECRET.');
  process.exit(1);
}

// Home Decor categories to EXCLUDE from the Clothing store (Aura Luxe)
// 33: Home decor Accessories, 34: Wall Hangings, 35: Wall Hangings subcategory
const DECOR_CATEGORY_IDS = [33, 34, 35];

// Middleware
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://localhost:3000,http://localhost:5174')
  .split(',').map(o => o.trim());
app.use(cors({ origin: ALLOWED_ORIGINS }));
app.use(express.json());

// Auth params helper
const authParams = () => ({
  consumer_key: WC_KEY,
  consumer_secret: WC_SECRET,
});

// Generic WooCommerce API proxy helper
async function wcRequest(endpoint, params = {}) {
  const url = `${WC_BASE}/${endpoint}`;
  const response = await axios.get(url, {
    params: { ...authParams(), ...params },
    timeout: 15000,
  });
  return response.data;
}

// ─── PRODUCTS ────────────────────────────────────────────────
app.get('/api/products', async (req, res) => {
  try {
    const query = { ...req.query };

    // Fetch up to 100 products from WooCommerce to ensure client-side isolation works perfectly
    const data = await wcRequest('products', { per_page: 100 });

    // Exclude Home Decor products from the Clothing website
    let products = data.filter(product => {
      if (!product.categories) return true;
      return !product.categories.some(cat => DECOR_CATEGORY_IDS.includes(cat.id));
    });

    // 1. Category filter
    if (query.category) {
      let catId = query.category;
      // Resolve category slug (e.g. 'accessories' or 'hoodies') to numeric WooCommerce ID
      if (isNaN(catId)) {
        try {
          const categories = await wcRequest('products/categories', { per_page: 100 });
          const matchedCat = categories.find(c => c.slug === catId || c.name.toLowerCase() === catId.toLowerCase());
          catId = matchedCat ? matchedCat.id : null;
        } catch (err) {
          console.error('Category slug resolution error:', err.message);
          catId = null;
        }
      }

      if (catId) {
        products = products.filter(p => p.categories.some(c => c.id === Number(catId)));
      } else {
        products = [];
      }
    }

    // 2. Search keyword filter
    if (query.search) {
      const searchK = query.search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchK) || 
        (p.description && p.description.toLowerCase().includes(searchK))
      );
    }

    // 3. Sale filter
    if (query.on_sale === 'true' || query.on_sale === true) {
      products = products.filter(p => p.on_sale);
    }

    // 4. Sort order
    if (query.orderby === 'date') {
      products.sort((a, b) => new Date(b.date_created) - new Date(a.date_created));
    } else if (query.orderby === 'price') {
      products.sort((a, b) => {
        const pA = parseFloat(a.price || 0);
        const pB = parseFloat(b.price || 0);
        return query.order === 'desc' ? pB - pA : pA - pB;
      });
    }

    // 5. Paginate only if per_page is explicitly specified (e.g. Homepage tabs)
    // Otherwise, return all matching products because Shop.jsx handles pagination client-side
    if (query.per_page) {
      const page = parseInt(query.page || 1, 10);
      const perPage = parseInt(query.per_page, 10);
      const startIndex = (page - 1) * perPage;
      products = products.slice(startIndex, startIndex + perPage);
    }

    res.json(products);
  } catch (err) {
    console.error('Products fetch error:', err.message);
    res.status(500).json({ error: 'Failed to fetch products', details: err.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const data = await wcRequest(`products/${req.params.id}`);
    res.json(data);
  } catch (err) {
    console.error(`Product ${req.params.id} fetch error:`, err.message);
    res.status(500).json({ error: 'Failed to fetch product', details: err.message });
  }
});

// ─── CATEGORIES ──────────────────────────────────────────────
app.get('/api/categories', async (req, res) => {
  try {
    const data = await wcRequest('products/categories', {
      per_page: 50,
      hide_empty: true,
      ...req.query,
    });
    // Filter out Home Decor categories from Aura Luxe catalog
    const filteredCats = data.filter(cat => !DECOR_CATEGORY_IDS.includes(cat.id));
    res.json(filteredCats);
  } catch (err) {
    console.error('Categories fetch error:', err.message);
    res.status(500).json({ error: 'Failed to fetch categories', details: err.message });
  }
});

// ─── REVIEWS ─────────────────────────────────────────────────
app.get('/api/reviews', async (req, res) => {
  try {
    const data = await wcRequest('products/reviews', req.query);
    res.json(data);
  } catch (err) {
    console.error('Reviews fetch error:', err.message);
    res.status(500).json({ error: 'Failed to fetch reviews', details: err.message });
  }
});

// ─── ORDERS ──────────────────────────────────────────────────
app.post('/api/orders', async (req, res) => {
  try {
    const url = `${WC_BASE}/orders`;
    const response = await axios.post(url, req.body, {
      params: authParams(),
      timeout: 15000,
    });
    res.json(response.data);
  } catch (err) {
    console.error('Order create error:', err.message);
    res.status(500).json({ error: 'Failed to create order', details: err.message });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const data = await wcRequest('orders', req.query);
    res.json(data);
  } catch (err) {
    console.error('Orders fetch error:', err.message);
    res.status(500).json({ error: 'Failed to fetch orders', details: err.message });
  }
});

// ─── HEALTH CHECK ─────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', wc_base: WC_BASE, time: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`✅ AURA LUXE API Server running at http://localhost:${PORT}`);
  console.log(`   WooCommerce: ${WC_BASE}`);
});
