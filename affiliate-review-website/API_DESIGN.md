# RESTful API Design for TechSavvy Review

## Base URL
`http://localhost:5000/api/v1`

## Response Format
Success:
```json
{
  "success": true,
  "count": 10, // Optional, for lists
  "pagination": {}, // Optional
  "data": { ... }
}
```

Error:
```json
{
  "success": false,
  "error": "Error message"
}
```

---

## 1. Authentication (`/auth`)

| Method | Endpoint | Description | Auth | Role | Body/Params |
|--------|----------|-------------|------|------|-------------|
| POST | `/auth/register` | Register user | No | - | `{ name, email, password }` |
| POST | `/auth/login` | Login user | No | - | `{ email, password }` |
| GET | `/auth/logout` | Logout user (clear cookie) | Yes | - | - |
| GET | `/auth/me` | Get current logged in user | Yes | - | - |
| PUT | `/auth/updatedetails` | Update user details | Yes | - | `{ name, email }` |
| PUT | `/auth/updatepassword` | Update password | Yes | - | `{ currentPassword, newPassword }` |
| POST | `/auth/forgotpassword` | Request reset password email | No | - | `{ email }` |
| PUT | `/auth/resetpassword/:resettoken` | Reset password | No | - | `{ password }` |
| POST | `/auth/google` | Google OAuth Login | No | - | `{ tokenId }` |

## 2. Products (`/products`)

| Method | Endpoint | Description | Auth | Role | Body/Params |
|--------|----------|-------------|------|------|-------------|
| GET | `/products` | Get all products (filter, sort, page) | No | - | `?page=1&limit=10&sort=-createdAt&keyword=...` |
| GET | `/products/:id` | Get single product | No | - | - |
| GET | `/products/slug/:slug` | Get product by slug | No | - | - |
| POST | `/products` | Create new product | Yes | Admin/Expert | `{ name, description, category, pricing... }` |
| PUT | `/products/:id` | Update product | Yes | Admin/Expert | `{ name, description... }` |
| DELETE | `/products/:id` | Delete product | Yes | Admin | - |
| POST | `/products/:id/images` | Upload product images | Yes | Admin/Expert | `FormData { file }` |

## 3. Categories (`/categories`)

| Method | Endpoint | Description | Auth | Role | Body/Params |
|--------|----------|-------------|------|------|-------------|
| GET | `/categories` | Get all categories | No | - | - |
| GET | `/categories/:id` | Get single category | No | - | - |
| POST | `/categories` | Create category | Yes | Admin | `{ name, icon, description }` |
| PUT | `/categories/:id` | Update category | Yes | Admin | `{ name, icon... }` |
| DELETE | `/categories/:id` | Delete category | Yes | Admin | - |

## 4. Reviews (`/reviews`)

| Method | Endpoint | Description | Auth | Role | Body/Params |
|--------|----------|-------------|------|------|-------------|
| GET | `/reviews` | Get reviews (can filter by productId) | No | - | `?productId=...` |
| GET | `/reviews/:id` | Get single review | No | - | - |
| POST | `/reviews` | Create review | Yes | User | `{ title, content, rating, productId }` |
| PUT | `/reviews/:id` | Update review | Yes | Owner/Admin | `{ title, content, rating }` |
| DELETE | `/reviews/:id` | Delete review | Yes | Owner/Admin | - |
| PUT | `/reviews/:id/vote` | Mark review helpful/not helpful | Yes | User | `{ type: 'helpful' | 'notHelpful' }` |

## 5. Affiliate (`/affiliate`)

| Method | Endpoint | Description | Auth | Role | Body/Params |
|--------|----------|-------------|------|------|-------------|
| POST | `/affiliate/track` | Track click (redirect to partner) | No | - | `{ productId, platform, url }` |
| POST | `/affiliate/webhook` | Receive conversion postback | No | - | `{ clickId, commission, amount... }` |
| GET | `/affiliate/stats` | Get affiliate stats (clicks/sales) | Yes | Admin | `?startDate=...&endDate=...` |

## 6. Deals (`/deals`)

| Method | Endpoint | Description | Auth | Role | Body/Params |
|--------|----------|-------------|------|------|-------------|
| GET | `/deals` | Get active deals | No | - | `?platform=...&sort=discount` |
| GET | `/deals/:id` | Get single deal | No | - | - |
| POST | `/deals` | Create deal | Yes | Admin | `{ productId, discountPercent, endDate... }` |
| PUT | `/deals/:id` | Update deal | Yes | Admin | `{ active, endDate... }` |
| DELETE | `/deals/:id` | Delete deal | Yes | Admin | - |

## 7. Blog (`/blog`)

| Method | Endpoint | Description | Auth | Role | Body/Params |
|--------|----------|-------------|------|------|-------------|
| GET | `/blog` | Get blog posts | No | - | `?category=...` |
| GET | `/blog/:slug` | Get single post by slug | No | - | - |
| POST | `/blog` | Create blog post | Yes | Admin/Editor | `{ title, content, tags... }` |
| PUT | `/blog/:id` | Update blog post | Yes | Admin/Editor | `{ title, content... }` |
| DELETE | `/blog/:id` | Delete blog post | Yes | Admin | - |

## 8. Search (`/search`)

| Method | Endpoint | Description | Auth | Role | Body/Params |
|--------|----------|-------------|------|------|-------------|
| GET | `/search` | Global search (products, blog, deals) | No | - | `?q=keyword&type=all` |

## 9. Analytics (`/analytics`)

| Method | Endpoint | Description | Auth | Role | Body/Params |
|--------|----------|-------------|------|------|-------------|
| GET | `/analytics/dashboard` | Get dashboard summary stats | Yes | Admin | - |
| GET | `/analytics/traffic` | Get traffic stats | Yes | Admin | `?range=7d` |
| GET | `/analytics/performance` | Get top performing products | Yes | Admin | - |

## 10. Users (`/users`) - Admin Management

| Method | Endpoint | Description | Auth | Role | Body/Params |
|--------|----------|-------------|------|------|-------------|
| GET | `/users` | Get all users | Yes | Admin | - |
| GET | `/users/:id` | Get single user | Yes | Admin | - |
| POST | `/users` | Create user | Yes | Admin | `{ name, email, password, role }` |
| PUT | `/users/:id` | Update user | Yes | Admin | `{ role... }` |
| DELETE | `/users/:id` | Delete user | Yes | Admin | - |
