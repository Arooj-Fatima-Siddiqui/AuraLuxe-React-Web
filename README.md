# 💎 AuraLuxe — Modern React E-Commerce Web App

[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![WooCommerce](https://img.shields.io/badge/WooCommerce-REST_API_v3-96588A?logo=woocommerce&logoColor=white)](https://woocommerce.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**AuraLuxe** is a full-featured, luxury e-commerce web application built with **React (Vite)** and a custom **Node.js/Express proxy server** powered by **WordPress & WooCommerce REST API**. 

Designed with a high-end luxury aesthetic, smooth micro-interactions, responsive layouts, and robust state management.

---

## 🌟 Key Features

### 🛍️ Storefront & User Experience
- **Dynamic Home Page**: High-converting hero banner, interactive category showcase, featured product tabs, and customer testimonials.
- **Advanced Shop & Catalog**: 
  - Dynamic filtering by category, price range, and size attributes.
  - Sorting options (Price: Low to High, High to Low, Newest, Popularity).
  - Pagination and instant Quick View modal.
- **Product Details Page**:
  - Interactive multi-image gallery with thumbnail selection.
  - Variant selection (sizes, colors).
  - Stock availability status & real WooCommerce customer reviews.
  - Dynamic related products recommendation engine.
- **Shopping Cart**:
  - Real-time item quantity updates and live total calculation.
  - Shipping rate estimation.
  - Promo code / Coupon discount system (e.g., `AURA20`, `AURASHIP`).
- **3-Step Checkout Flow**:
  - Seamless 3-step checkout (Shipping → Payment Method → Order Confirmation).
  - Generates real orders directly in your WooCommerce Admin backend.
- **User Account & Orders**:
  - Account Dashboard, Profile management, and Order history tracking.
- **Wishlist**: Save favorite items locally for quick access anytime.
- **Responsive & Accessible**: Fully optimized for Mobile, Tablet, and Desktop screens.

---

## 🔒 Secure Proxy Architecture

Client-side React applications should **never expose sensitive API keys** (WooCommerce Consumer Key & Consumer Secret). AuraLuxe utilizes a lightweight Node.js/Express backend server that acts as a secure API gateway.

```
┌────────────────────────┐      HTTP Requests       ┌────────────────────────┐      WooCommerce API      ┌────────────────────────┐
│  React Frontend App    │ ───────────────────────> │  Node/Express Server   │ ────────────────────────> │ WordPress + WooCommerce│
│  (Client Port: 5173)   │ <─────────────────────── │  (Server Port: 5000)   │ <──────────────────────── │  (Live WordPress Host) │
└────────────────────────┘       JSON Data          └────────────────────────┘         REST API v3       └────────────────────────┘
```

- Keeps credentials strictly server-side inside `server/.env`.
- Handles CORS, request sanitization, and graceful error handling if WooCommerce is temporarily unreachable.

---

## 📁 Repository Directory Structure

```
AuraLuxe-React-Web/
├── client/                 # React Frontend Application (Vite)
│   ├── public/             # Static public assets
│   ├── src/
│   │   ├── components/     # Reusable UI components (Navbar, Footer, ProductCard, etc.)
│   │   ├── context/        # React Context API for Cart, Wishlist, Auth, & Store state
│   │   ├── pages/          # Application views (Home, Shop, Product, Cart, Checkout, Account)
│   │   ├── services/       # API client utilities (Axios instance & endpoints)
│   │   ├── index.css       # Custom luxury CSS design system
│   │   ├── App.jsx         # Main router setup & layout provider
│   │   └── main.jsx        # React DOM entry point
│   ├── index.html          # HTML entry
│   ├── vite.config.js      # Vite configuration & dev server proxy settings
│   └── package.json
│
├── server/                 # Node.js / Express Proxy Backend
│   ├── server.js           # Express API endpoints & WooCommerce REST API proxy logic
│   ├── .env.example        # Environment variable template
│   └── package.json
│
├── assets/                 # Shared project media & visual assets
├── .gitignore              # Git ignore rules for node_modules & env files
└── README.md               # Project documentation
```

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Notifications**: `react-hot-toast`
- **Icons**: Lucide React / React Icons
- **Styling**: Vanilla CSS with custom CSS variables & modern design tokens

### **Backend (Proxy Server)**
- **Runtime**: Node.js
- **Framework**: Express.js
- **Middleware**: CORS, Dotenv
- **API Client**: Axios

### **E-Commerce Engine**
- **Platform**: WordPress + WooCommerce REST API (v3)

---

## 🚀 Getting Started

### **Prerequisites**
- [Node.js](https://nodejs.org/) (v16.x or higher)
- [npm](https://www.npmjs.com/) (v8.x or higher)

---

### 1️⃣ Backend Setup (Node/Express Server)

1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Configure your environment variables in `server/.env`:
   ```env
   PORT=5000
   WOOCOMMERCE_URL=https://your-wordpress-site.com
   CONSUMER_KEY=ck_your_woocommerce_consumer_key
   CONSUMER_SECRET=cs_your_woocommerce_consumer_secret
   ```

5. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server will start running at `http://localhost:5000`.* Verify setup by visiting `http://localhost:5000/api/health` in your browser.

---

### 2️⃣ Frontend Setup (React App)

1. Open a **new terminal window** and navigate to the `client` directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (optional for development as Vite proxies API calls automatically):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The client app will launch at `http://localhost:5173`.*

---

## 🗺️ Application Routes

| Route | View | Description |
|---|---|---|
| `/` | Home | Hero banner, categories, featured products, & testimonials |
| `/shop` | Shop Catalog | Products listing with search, category/price filters, and sorting |
| `/product/:id` | Product Details | Detailed product view, variant selection, reviews, & gallery |
| `/cart` | Cart | Line items management, coupon application, & total calculation |
| `/checkout` | Checkout | 3-step checkout form submitting real WooCommerce orders |
| `/account` | User Account | Auth forms, dashboard, profile details, & order history |
| `/wishlist` | Wishlist | Saved items collection |
| `/about` | About Us | Brand vision & store narrative |
| `/contact` | Contact | Customer support contact form & FAQs |

---

## 📦 Production Deployment

1. **Backend Server**:
   - Deploy `server/` to [Render](https://render.com/), [Railway](https://railway.app/), or your preferred VPS.
   - Set environment variables (`WOOCOMMERCE_URL`, `CONSUMER_KEY`, `CONSUMER_SECRET`, `ALLOWED_ORIGINS`).

2. **Frontend App**:
   - In `client/`, set `VITE_API_URL` in environment variables pointing to your live backend server URL.
   - Run build command:
     ```bash
     npm run build
     ```
   - Deploy the generated `client/dist` folder to Netlify, Vercel, or static web hosting.

---

## 🔐 Security Notice

> [!WARNING]
> **Never commit your `.env` file or API credentials to a public Git repository.**
> Always ensure `.env` is listed in `.gitignore`. If credentials are ever accidentally exposed, revoke and regenerate them immediately in **WordPress Admin → WooCommerce → Settings → Advanced → REST API**.

---

## 📄 License

This project is licensed under the **MIT License**.

---

Designed & Built with ❤️ for **AuraLuxe**.
