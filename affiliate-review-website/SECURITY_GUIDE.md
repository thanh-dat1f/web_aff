# Security Implementation Guide

Comprehensive security implementation for the affiliate review website with best practices and code examples.

## 🔒 Backend Security

### 1. Security Headers (Helmet.js)

**Already implemented** in `server.js`:

```javascript
const helmet = require('helmet');
app.use(helmet());
```

**What it does:**
- Sets X-Frame-Options (prevents clickjacking)
- Sets X-Content-Type-Options (prevents MIME sniffing)
- Sets X-XSS-Protection
- Sets Strict-Transport-Security (HSTS)
- Removes X-Powered-By header

**Enhanced configuration:**

```javascript
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));
```

---

### 2. CORS Configuration

**Current implementation:**

```javascript
const cors = require('cors');
app.use(cors());
```

**Secure configuration:**

```javascript
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token']
}));
```

---

### 3. Rate Limiting

**Already implemented:**

```javascript
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 100 // 100 requests per window
});
app.use('/api', limiter);
```

**Enhanced with different limits:**

```javascript
// General API rate limit
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

// Stricter limit for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true
});

app.use('/api', apiLimiter);
app.use('/api/v1/auth/login', authLimiter);
app.use('/api/v1/auth/register', authLimiter);
```

---

### 4. Input Validation & Sanitization

**File:** `server/middleware/validation.js`

**Usage:**

```javascript
const { validateRegister, validateProduct } = require('./middleware/validation');

router.post('/register', validateRegister, register);
router.post('/products', validateProduct, createProduct);
```

**Features:**
- express-validator for validation
- Field-specific rules
- XSS prevention
- SQL injection prevention (MongoDB sanitization)

---

### 5. NoSQL Injection Prevention

**Already implemented:**

```javascript
const mongoSanitize = require('express-mongo-sanitize');
app.use(mongoSanitize());
```

**What it does:**
- Removes `$` and `.` from user input
- Prevents query selector injection

---

### 6. XSS Protection

**Already implemented:**

```javascript
const xss = require('xss-clean');
app.use(xss());
```

**Additional protection:**
- Input validation (validation.js)
- Output encoding
- Content Security Policy headers

---

### 7. CSRF Protection

**File:** `server/middleware/csrf.js`

**Usage:**

```javascript
const { csrfProtection, getCSRFToken } = require('./middleware/csrf');

// Generate token endpoint
router.get('/csrf-token', protect, getCSRFToken);

// Protect routes
router.post('/products', protect, csrfProtection, createProduct);
```

---

## 🔐 Authentication Security

### 1. Strong Password Policy

**File:** `server/utils/passwordSecurity.js`

**Features:**
- Minimum 8 characters
- Uppercase + lowercase + numbers + special chars
- Password strength checker
- Common password prevention

**Usage:**

```javascript
const { validatePasswordPolicy, checkPasswordStrength } = require('./utils/passwordSecurity');

const validation = validatePasswordPolicy(password);
if (!validation.isValid) {
  return res.status(400).json({ errors: validation.errors });
}
```

---

### 2. Password Hashing (bcrypt)

**Already implemented** in User model:

```javascript
const bcrypt = require('bcryptjs');

UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  const salt = await bcrypt.genSalt(12); // Increased from 10
  this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};
```

---

### 3. JWT with Expiry

**Already implemented:**

```javascript
UserSchema.methods.getSignedJwtToken = function() {
  return jwt.sign(
    { id: this._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};
```

---

### 4. Refresh Tokens

**Implementation:**

```javascript
// In User model
UserSchema.methods.generateRefreshToken = function() {
  const refreshToken = jwt.sign(
    { id: this._id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: '30d' }
  );
  return refreshToken;
};

// In auth controller
const accessToken = user.getSignedJwtToken();
const refreshToken = user.generateRefreshToken();

// Store refresh token in HTTP-only cookie
res.cookie('refreshToken', refreshToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
});
```

---

### 5. HTTP-only Cookies

**Implementation:**

```javascript
const sendTokenResponse = (user, statusCode, res) => {
  const token = user.getSignedJwtToken();

  const cookieOptions = {
    expires: new Date(Date.now() + process.env.JWT_COOKIE_EXPIRE * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  };

  res
    .status(statusCode)
    .cookie('token', token, cookieOptions)
    .json({
      success: true,
      token
    });
};
```

---

## 🛡️ Frontend Security

### 1. Input Sanitization

**File:** `client/src/utils/securityUtils.js`

**Usage:**

```javascript
import { sanitizeHTML, sanitizeInput, escapeHTML } from './utils/securityUtils';

// Before displaying user content
const clean = sanitizeHTML(userInput);

// Before sending to API
const safe = sanitizeInput(formData.comment);
```

**Install DOMPurify:**

```bash
npm install dompurify
```

---

### 2. Don't Expose Sensitive Data

**Best Practices:**

```javascript
// ❌ Bad
console.log('User:', user); // May log password, tokens

// ✅ Good
import { removeSensitiveData } from './utils/securityUtils';
console.log('User:', removeSensitiveData(user));
```

**Never store in localStorage:**
- Passwords
- Full credit card numbers
- JWT access tokens (use HTTP-only cookies instead)

---

### 3. HTTPS Only

**In production:**

```javascript
// Redirect HTTP to HTTPS
app.use((req, res, next) => {
  if (process.env.NODE_ENV === 'production' && !req.secure) {
    return res.redirect(`https://${req.headers.host}${req.url}`);
  }
  next();
});
```

**In frontend:**

```javascript
import { isHTTPS } from './utils/securityUtils';

if (!isHTTPS() && process.env.NODE_ENV === 'production') {
  console.warn('Running on HTTP in production!');
}
```

---

## 🗄️ Database Security

### 1. Environment Variables

**File:** `server/.env.example`

**Best Practices:**
- Never commit `.env` to git
- Use different secrets for dev/prod
- Rotate secrets regularly
- Use strong, random strings

**Generate secrets:**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

### 2. Least Privilege Principle

**MongoDB User Permissions:**

```javascript
// Create database user with limited permissions
db.createUser({
  user: "appUser",
  pwd: "strongPassword",
  roles: [
    {
      role: "readWrite",
      db: "affiliate-review-db"
    }
  ]
});
```

**Don't use:**
- Root user in production
- Same credentials across environments

---

### 3. Connection Security

```javascript
// Use MongoDB Atlas or secured connection
const mongoURI = process.env.MONGODB_URI;

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  // Enable SSL in production
  ssl: process.env.NODE_ENV === 'production',
  sslValidate: true
});
```

---

## ✅ Security Checklist

### Backend
- [x] Helmet.js configured
- [x] CORS properly configured
- [x] Rate limiting on all routes
- [x] Input validation (express-validator)
- [x] NoSQL injection prevention
- [x] XSS protection
- [x] CSRF tokens
- [x] Password hashing (bcrypt, salt rounds 12)
- [x] JWT with expiration
- [ ] Refresh tokens implementation
- [ ] HTTP-only cookies for tokens
- [ ] HTTPS enforcement
- [x] Environment variables for secrets
- [x] Database user with least privilege

### Frontend
- [x] Input sanitization utilities
- [x] XSS prevention (DOMPurify)
- [x] No sensitive data in localStorage
- [x] File upload validation
- [ ] Content Security Policy
- [ ] HTTPS only in production

### General
- [ ] Security headers testing
- [ ] Penetration testing
- [ ] Dependency vulnerability scanning
- [ ] Regular security audits
- [ ] Incident response plan

---

## 🔍 Security Testing

### 1. Dependency Scanning

```bash
# Check for vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Check with snyk
npx snyk test
```

---

### 2. OWASP ZAP

- Download OWASP ZAP
- Point to your application
- Run automated scan
- Fix identified vulnerabilities

---

### 3. Security Headers Testing

Visit: https://securityheaders.com/

Should see A+ rating with proper helmet configuration.

---

## 🚨 Incident Response

### 1. If breach detected:

1. **Isolate** - Take affected systems offline
2. **Assess** - Determine scope of breach
3. **Contain** - Prevent further damage
4. **Notify** - Inform affected users
5. **Remediate** - Fix vulnerabilities
6. **Review** - Post-incident analysis

### 2. Logging

```javascript
// Log security events
const winston = require('winston');

winston.log('warn', 'Failed login attempt', {
  ip: req.ip,
  email: req.body.email
});
```

---

## 📚 Additional Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Checklist](https://blog.risingstack.com/node-js-security-checklist/)
- [Express Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)

---

**Security is an ongoing process, not a one-time implementation! 🔒**
