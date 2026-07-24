/**
 * E-Commerce Customer Authentication & Profile Manager
 */
const AuthSystem = {
    sessionKey: 'aura_luxe_user',
    usersKey: 'aura_luxe_registered_users',

    /**
     * Get currently logged-in user
     */
    getCurrentUser() {
        try {
            const data = sessionStorage.getItem(this.sessionKey);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            return null;
        }
    },

    /**
     * Check if user is logged in
     */
    isLoggedIn() {
        return this.getCurrentUser() !== null;
    },

    /**
     * Simulated Register
     */
    register(username, email, password, name) {
        let users = [];
        try {
            const data = localStorage.getItem(this.usersKey);
            users = data ? JSON.parse(data) : [];
        } catch (e) {
            users = [];
        }

        if (users.some(u => u.email === email || u.username === username)) {
            throw new Error('User with this email or username already exists.');
        }

        const newUser = {
            id: Date.now(),
            username,
            email,
            password, // In production, never handle plain password, this is a simulated demo auth system
            name,
            billing: {
                first_name: name.split(' ')[0] || '',
                last_name: name.split(' ').slice(1).join(' ') || '',
                address_1: '',
                city: '',
                state: '',
                postcode: '',
                country: '',
                email: email,
                phone: ''
            },
            shipping: {
                first_name: name.split(' ')[0] || '',
                last_name: name.split(' ').slice(1).join(' ') || '',
                address_1: '',
                city: '',
                state: '',
                postcode: '',
                country: ''
            }
        };

        users.push(newUser);
        localStorage.setItem(this.usersKey, JSON.stringify(users));
        
        // Auto login
        this.login(email, password);
        return newUser;
    },

    /**
     * Simulated Login
     */
    login(emailOrUsername, password) {
        let users = [];
        try {
            const data = localStorage.getItem(this.usersKey);
            users = data ? JSON.parse(data) : [];
        } catch (e) {
            users = [];
        }

        // Add a default administrator user for demo testing
        if (users.length === 0) {
            const defaultUser = {
                id: 10001,
                username: 'guest',
                email: 'guest@auraluxe.com',
                password: 'password',
                name: 'Eleanor Vance',
                billing: {
                    first_name: 'Eleanor',
                    last_name: 'Vance',
                    address_1: '12 Luxury Blvd',
                    city: 'New York',
                    state: 'NY',
                    postcode: '10001',
                    country: 'US',
                    email: 'guest@auraluxe.com',
                    phone: '212-555-0199'
                },
                shipping: {
                    first_name: 'Eleanor',
                    last_name: 'Vance',
                    address_1: '12 Luxury Blvd',
                    city: 'New York',
                    state: 'NY',
                    postcode: '10001',
                    country: 'US'
                }
            };
            users.push(defaultUser);
            localStorage.setItem(this.usersKey, JSON.stringify(users));
        }

        const user = users.find(u => 
            (u.email === emailOrUsername || u.username === emailOrUsername) && 
            u.password === password
        );

        if (!user) {
            throw new Error('Invalid email/username or password.');
        }

        sessionStorage.setItem(this.sessionKey, JSON.stringify(user));
        return user;
    },

    /**
     * Logout user
     */
    logout() {
        sessionStorage.removeItem(this.sessionKey);
        window.location.href = 'index.html';
    },

    /**
     * Save updated user profile back to storage
     */
    saveProfile(updatedUser) {
        sessionStorage.setItem(this.sessionKey, JSON.stringify(updatedUser));
        
        let users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
        const idx = users.findIndex(u => u.id === updatedUser.id);
        if (idx > -1) {
            users[idx] = updatedUser;
            localStorage.setItem(this.usersKey, JSON.stringify(users));
        }
    },

    /**
     * Get orders for the current user
     */
    async getUserOrders() {
        const user = this.getCurrentUser();
        if (!user) return [];
        
        // WooCommerce REST API call if credentials present
        if (!window.apiClient.shouldUseMock()) {
            try {
                return await window.apiClient.getOrders({ customer: user.id });
            } catch (e) {
                console.error('Failed to get WooCommerce orders, returning mock orders', e);
            }
        }
        
        // Fetch local mockup order logs
        const orderHistoryKey = `aura_luxe_orders_${user.id}`;
        const orders = localStorage.getItem(orderHistoryKey);
        return orders ? JSON.parse(orders) : window.apiClient.getMockData('orders');
    },

    /**
     * Add order log to local history
     */
    addUserOrder(order) {
        const user = this.getCurrentUser();
        if (!user) return;

        const orderHistoryKey = `aura_luxe_orders_${user.id}`;
        const orders = JSON.parse(localStorage.getItem(orderHistoryKey) || '[]');
        orders.unshift(order);
        localStorage.setItem(orderHistoryKey, JSON.stringify(orders));
    }
};

window.AuthSystem = AuthSystem;
