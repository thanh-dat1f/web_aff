# Testing Guide

Comprehensive testing guide for the affiliate review website with backend and frontend tests.

## 🧪 Backend Tests (Jest + Supertest)

### Installation

```bash
cd server
npm install --save-dev jest supertest @types/jest
```

### Test Structure

```
server/
├── tests/
│   ├── setup.js                 # Test setup and teardown
│   ├── models/
│   │   ├── User.test.js        # User model tests
│   │   ├── Product.test.js     # Product model tests
│   │   └── Review.test.js      # Review model tests
│   ├── integration/
│   │   ├── auth.test.js        # Auth API tests
│   │   ├── products.test.js    # Product API tests
│   │   └── reviews.test.js     # Review API tests
│   └── utils/
│       └── helpers.test.js     # Utility function tests
```

### Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npm test -- User.test.js

# Run in watch mode
npm run test:watch

# Run integration tests only
npm run test:integration
```

### Test Examples

#### Unit Test (Model)

```javascript
describe('User Model', () => {
  it('should hash password before saving', async () => {
    const user = await User.create({
      name: 'Test',
      email: 'test@example.com',
      password: 'Password123!'
    });

    expect(user.password).not.toBe('Password123!');
  });
});
```

#### Integration Test (API)

```javascript
describe('POST /api/v1/auth/register', () => {
  it('should register new user', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        name: 'John',
        email: 'john@example.com',
        password: 'Password123!'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
  });
});
```

---

## ⚛️ Frontend Tests (React Testing Library)

### Installation

```bash
cd client
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

### Test Structure

```
client/src/
├── tests/
│   ├── components/
│   │   ├── ProductCard.test.js
│   │   ├── SearchBar.test.js
│   │   └── ReviewForm.test.js
│   ├── pages/
│   │   ├── LoginPage.test.js
│   │   ├── HomePage.test.js
│   │   └── ProfilePage.test.js
│   └── utils/
│       └── helpers.test.js
```

### Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run in CI mode
npm run test:ci
```

### Test Examples

#### Component Test

```javascript
it('should render product name', () => {
  render(<ProductCard product={mockProduct} />);
  expect(screen.getByText('Product Name')).toBeInTheDocument();
});
```

#### User Interaction Test

```javascript
it('should handle form submission', async () => {
  const user = userEvent.setup();
  render(<LoginPage />);

  await user.type(screen.getByLabelText(/email/i), 'test@example.com');
  await user.type(screen.getByLabelText(/password/i), 'Password123!');
  await user.click(screen.getByRole('button', { name: /login/i }));

  await waitFor(() => {
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
});
```

---

## 📊 Coverage Reports

### Backend Coverage

```bash
npm run test:coverage
```

**Output:**
```
File                | % Stmts | % Branch | % Funcs | % Lines
--------------------|---------|----------|---------|----------
All files           |   85.2  |   78.5   |   82.1  |   85.8
 models/            |   92.3  |   85.2   |   90.5  |   92.7
  User.js           |   95.1  |   88.3   |   93.2  |   95.5
  Product.js        |   89.5  |   82.1   |   87.8  |   89.9
 controllers/       |   78.9  |   72.3   |   74.6  |   79.2
```

### Frontend Coverage

```bash
npm run test:coverage
```

**Minimum Thresholds:**
- Branches: 70%
- Functions: 70%
- Lines: 70%
- Statements: 70%

---

## 🎯 Test Best Practices

### 1. AAA Pattern

```javascript
it('should do something', () => {
  // Arrange
  const input = 'test';
  
  // Act
  const result = myFunction(input);
  
  // Assert
  expect(result).toBe('expected');
});
```

### 2. Descriptive Test Names

```javascript
// ❌ Bad
it('works', () => { ... });

// ✅ Good
it('should return user data when valid token is provided', () => { ... });
```

### 3. One Assertion Per Test

```javascript
// ❌ Bad
it('should test multiple things', () => {
  expect(result.name).toBe('John');
  expect(result.email).toBe('john@example.com');
  expect(result.role).toBe('user');
});

// ✅ Good
it('should return correct name', () => {
  expect(result.name).toBe('John');
});

it('should return correct email', () => {
  expect(result.email).toBe('john@example.com');
});
```

### 4. Mock External Dependencies

```javascript
jest.mock('axios');

it('should fetch data', async () => {
  axios.get.mockResolvedValue({ data: mockData });
  
  const result = await fetchData();
  
  expect(result).toEqual(mockData);
});
```

---

## 🔧 Common Test Utilities

### Backend Setup

```javascript
// tests/setup.js
beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_TEST_URI);
});

afterAll(async () => {
  await mongoose.connection.close();
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany();
  }
});
```

### Frontend Helpers

```javascript
// tests/utils/test-utils.js
export const renderWithProviders = (ui, options = {}) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {ui}
      </AuthProvider>
    </BrowserRouter>,
    options
  );
};
```

---

## 📝 Test Checklist

### Backend
- [x] Model validation tests
- [x] Model method tests (matchPassword, getToken)
- [x] Authentication tests (register, login, logout)
- [x] Authorization tests (role-based access)
- [x] CRUD operation tests
- [x] Error handling tests
- [x] Database integration tests

### Frontend
- [x] Component rendering tests
- [x] User interaction tests
- [x] Form validation tests
- [x] Navigation tests
- [x] API integration tests
- [ ] Accessibility tests
- [ ] Performance tests

---

## 🚀 CI/CD Integration

### GitHub Actions

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '16'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm run test:ci
        env:
          MONGODB_TEST_URI: ${{ secrets.MONGODB_TEST_URI }}
```

---

## 📚 Additional Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
- [Testing Best Practices](https://testingjavascript.com/)

---

**Testing is crucial for code quality and confidence! 🎯**
