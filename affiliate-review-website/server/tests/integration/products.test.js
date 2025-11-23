const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');
const Product = require('../models/Product');
const User = require('../models/User');
const Category = require('../models/Category');

describe('Product API Endpoints', () => {
    let adminToken;
    let userToken;
    let categoryId;

    beforeAll(async () => {
        await mongoose.connect(process.env.MONGODB_TEST_URI || 'mongodb://localhost:27017/test-db');

        // Create admin user
        const admin = await User.create({
            name: 'Admin',
            email: 'admin@example.com',
            password: 'Password123!',
            role: 'admin'
        });
        adminToken = admin.getSignedJwtToken();

        // Create regular user
        const user = await User.create({
            name: 'User',
            email: 'user@example.com',
            password: 'Password123!'
        });
        userToken = user.getSignedJwtToken();

        // Create category
        const category = await Category.create({
            name: 'Electronics',
            slug: 'electronics'
        });
        categoryId = category._id;
    });

    afterEach(async () => {
        await Product.deleteMany({});
    });

    afterAll(async () => {
        await User.deleteMany({});
        await Category.deleteMany({});
        await mongoose.connection.close();
    });

    describe('GET /api/v1/products', () => {
        beforeEach(async () => {
            await Product.create([
                {
                    name: 'Product 1',
                    slug: 'product-1',
                    description: 'Description 1',
                    category: categoryId,
                    pricing: { current: 100 }
                },
                {
                    name: 'Product 2',
                    slug: 'product-2',
                    description: 'Description 2',
                    category: categoryId,
                    pricing: { current: 200 }
                }
            ]);
        });

        it('should get all products', async () => {
            const res = await request(app).get('/api/v1/products');

            expect(res.statusCode).toBe(200);
            expect(res.body.success).toBe(true);
            expect(res.body.data).toHaveLength(2);
        });

        it('should filter products by price', async () => {
            const res = await request(app)
                .get('/api/v1/products')
                .query({ minPrice: 150 });

            expect(res.statusCode).toBe(200);
            expect(res.body.data).toHaveLength(1);
            expect(res.body.data[0].name).toBe('Product 2');
        });

        it('should support pagination', async () => {
            const res = await request(app)
                .get('/api/v1/products')
                .query({ page: 1, limit: 1 });

            expect(res.statusCode).toBe(200);
            expect(res.body.data).toHaveLength(1);
            expect(res.body.pagination).toBeDefined();
        });
    });

    describe('GET /api/v1/products/:id', () => {
        let productId;

        beforeEach(async () => {
            const product = await Product.create({
                name: 'Test Product',
                slug: 'test-product',
                description: 'Test Description',
                category: categoryId,
                pricing: { current: 100 }
            });
            productId = product._id;
        });

        it('should get product by ID', async () => {
            const res = await request(app).get(`/api/v1/products/${productId}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.success).toBe(true);
            expect(res.body.data.name).toBe('Test Product');
        });

        it('should return 404 for non-existent product', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const res = await request(app).get(`/api/v1/products/${fakeId}`);

            expect(res.statusCode).toBe(404);
            expect(res.body.success).toBe(false);
        });
    });

    describe('POST /api/v1/products', () => {
        const validProduct = {
            name: 'New Product',
            slug: 'new-product',
            description: 'New Description',
            category: null, // Will be set in test
            pricing: { current: 150 }
        };

        beforeEach(() => {
            validProduct.category = categoryId;
        });

        it('should create product as admin', async () => {
            const res = await request(app)
                .post('/api/v1/products')
                .set('Authorization', `Bearer ${adminToken}`)
                .send(validProduct);

            expect(res.statusCode).toBe(201);
            expect(res.body.success).toBe(true);
            expect(res.body.data.name).toBe('New Product');
        });

        it('should fail without admin role', async () => {
            const res = await request(app)
                .post('/api/v1/products')
                .set('Authorization', `Bearer ${userToken}`)
                .send(validProduct);

            expect(res.statusCode).toBe(403);
        });

        it('should fail without authentication', async () => {
            const res = await request(app)
                .post('/api/v1/products')
                .send(validProduct);

            expect(res.statusCode).toBe(401);
        });

        it('should validate required fields', async () => {
            const res = await request(app)
                .post('/api/v1/products')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({ name: 'Incomplete Product' });

            expect(res.statusCode).toBe(400);
        });
    });

    describe('PUT /api/v1/products/:id', () => {
        let productId;

        beforeEach(async () => {
            const product = await Product.create({
                name: 'Original Product',
                slug: 'original-product',
                description: 'Original Description',
                category: categoryId,
                pricing: { current: 100 }
            });
            productId = product._id;
        });

        it('should update product as admin', async () => {
            const res = await request(app)
                .put(`/api/v1/products/${productId}`)
                .set('Authorization', `Bearer ${adminToken}`)
                .send({ name: 'Updated Product' });

            expect(res.statusCode).toBe(200);
            expect(res.body.data.name).toBe('Updated Product');
        });

        it('should fail without admin role', async () => {
            const res = await request(app)
                .put(`/api/v1/products/${productId}`)
                .set('Authorization', `Bearer ${userToken}`)
                .send({ name: 'Updated Product' });

            expect(res.statusCode).toBe(403);
        });
    });

    describe('DELETE /api/v1/products/:id', () => {
        let productId;

        beforeEach(async () => {
            const product = await Product.create({
                name: 'Product to Delete',
                slug: 'product-to-delete',
                description: 'Description',
                category: categoryId,
                pricing: { current: 100 }
            });
            productId = product._id;
        });

        it('should delete product as admin', async () => {
            const res = await request(app)
                .delete(`/api/v1/products/${productId}`)
                .set('Authorization', `Bearer ${adminToken}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.success).toBe(true);

            const deletedProduct = await Product.findById(productId);
            expect(deletedProduct).toBeNull();
        });

        it('should fail without admin role', async () => {
            const res = await request(app)
                .delete(`/api/v1/products/${productId}`)
                .set('Authorization', `Bearer ${userToken}`);

            expect(res.statusCode).toBe(403);
        });
    });
});
