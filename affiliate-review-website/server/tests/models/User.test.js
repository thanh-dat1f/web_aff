const mongoose = require('mongoose');
const User = require('../models/User');

describe('User Model', () => {
    // Setup test database
    beforeAll(async () => {
        await mongoose.connect(process.env.MONGODB_TEST_URI || 'mongodb://localhost:27017/test-db', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
    });

    // Clear database after each test
    afterEach(async () => {
        await User.deleteMany({});
    });

    // Close connection after all tests
    afterAll(async () => {
        await mongoose.connection.close();
    });

    describe('User Creation', () => {
        it('should create a new user with valid data', async () => {
            const userData = {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'Password123!',
                role: 'user'
            };

            const user = await User.create(userData);

            expect(user.name).toBe(userData.name);
            expect(user.email).toBe(userData.email);
            expect(user.role).toBe(userData.role);
            expect(user.password).not.toBe(userData.password); // Should be hashed
        });

        it('should fail without required fields', async () => {
            const user = new User({});

            await expect(user.save()).rejects.toThrow();
        });

        it('should fail with invalid email', async () => {
            const userData = {
                name: 'John Doe',
                email: 'invalid-email',
                password: 'Password123!'
            };

            await expect(User.create(userData)).rejects.toThrow();
        });

        it('should fail with duplicate email', async () => {
            const userData = {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'Password123!'
            };

            await User.create(userData);
            await expect(User.create(userData)).rejects.toThrow();
        });
    });

    describe('Password Hashing', () => {
        it('should hash password before saving', async () => {
            const plainPassword = 'Password123!';
            const user = await User.create({
                name: 'John Doe',
                email: 'john@example.com',
                password: plainPassword
            });

            expect(user.password).not.toBe(plainPassword);
            expect(user.password).toMatch(/^\$2[ayb]\$.{56}$/); // bcrypt hash format
        });

        it('should not rehash password if not modified', async () => {
            const user = await User.create({
                name: 'John Doe',
                email: 'john@example.com',
                password: 'Password123!'
            });

            const originalHash = user.password;
            user.name = 'Jane Doe';
            await user.save();

            expect(user.password).toBe(originalHash);
        });
    });

    describe('Password Matching', () => {
        it('should match correct password', async () => {
            const plainPassword = 'Password123!';
            const user = await User.create({
                name: 'John Doe',
                email: 'john@example.com',
                password: plainPassword
            });

            const isMatch = await user.matchPassword(plainPassword);
            expect(isMatch).toBe(true);
        });

        it('should not match incorrect password', async () => {
            const user = await User.create({
                name: 'John Doe',
                email: 'john@example.com',
                password: 'Password123!'
            });

            const isMatch = await user.matchPassword('WrongPassword123!');
            expect(isMatch).toBe(false);
        });
    });

    describe('JWT Token Generation', () => {
        it('should generate valid JWT token', async () => {
            const user = await User.create({
                name: 'John Doe',
                email: 'john@example.com',
                password: 'Password123!'
            });

            const token = user.getSignedJwtToken();

            expect(token).toBeDefined();
            expect(typeof token).toBe('string');
            expect(token.split('.')).toHaveLength(3); // JWT format: header.payload.signature
        });
    });

    describe('User Roles', () => {
        it('should default to user role', async () => {
            const user = await User.create({
                name: 'John Doe',
                email: 'john@example.com',
                password: 'Password123!'
            });

            expect(user.role).toBe('user');
        });

        it('should accept admin role', async () => {
            const user = await User.create({
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'Password123!',
                role: 'admin'
            });

            expect(user.role).toBe('admin');
        });
    });
});
