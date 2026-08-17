# FoodHub — API Documentation

Base URL (local development): `http://localhost:5000/api`

All request/response bodies are JSON. Protected endpoints require:

```
Authorization: Bearer <JWT_TOKEN>
```

---

## Authentication

### Register
`POST /auth/register` — Public

**Body:**
```json
{
  "name": "Sarathi R",
  "email": "sarathi@example.com",
  "phone": "9876543210",
  "password": "Customer@123",
  "address": { "street": "12 Main St", "city": "Chennai", "state": "Tamil Nadu", "pincode": "600002" }
}
```
**Response 201:**
```json
{ "_id": "...", "name": "Sarathi R", "email": "sarathi@example.com", "role": "customer", "token": "jwt..." }
```
**Errors:** `400` — email already registered / missing fields.

---

### Login
`POST /auth/login` — Public

**Body:** `{ "email": "sarathi@example.com", "password": "Customer@123" }`
**Response 200:** same shape as register.
**Errors:** `401` invalid credentials, `403` account blocked.

---

### Get current user
`GET /auth/me` — Private
**Response 200:** the logged-in user's profile (minus password).

### Logout
`POST /auth/logout` — Private
**Response 200:** `{ "message": "Logged out successfully" }`

---

## Users

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/users/profile` | Private | Get own profile |
| PUT | `/users/profile` | Private | Update name/phone/address |
| GET | `/users/favorites` | Private | List favorite food items |
| POST | `/users/favorites/:id` | Private | Add a food item to favorites |
| DELETE | `/users/favorites/:id` | Private | Remove a food item from favorites |

**Example — PUT /users/profile**
```json
{ "name": "Sarathi R", "phone": "9876500000", "address": { "city": "Chennai" } }
```

---

## Restaurants

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/restaurants` | Public | List/search/filter/sort restaurants |
| GET | `/restaurants/:id` | Public | Get restaurant by id |
| POST | `/restaurants` | Admin | Create restaurant |
| PUT | `/restaurants/:id` | Admin | Update restaurant |
| DELETE | `/restaurants/:id` | Admin | Delete restaurant |

**Query params on GET /restaurants:** `search`, `cuisine`, `sort` (`rating`|`deliveryFee`), `isOpen`.

**Example response item:**
```json
{
  "_id": "665f...", "name": "Spice Garden", "rating": 4.5,
  "deliveryTime": "30-40 mins", "deliveryFee": 40, "isOpen": true
}
```

**Errors:** `404` restaurant not found; `403` non-admin attempting write.

---

## Food

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/foods` | Public | List/search/filter/sort food items |
| GET | `/foods/:id` | Public | Get food item by id |
| POST | `/foods` | Admin | Create food item |
| PUT | `/foods/:id` | Admin | Update food item |
| DELETE | `/foods/:id` | Admin | Delete food item |

**Query params on GET /foods:** `search`, `category`, `restaurant`, `isVeg`, `minPrice`, `maxPrice`, `sort` (`priceLowToHigh`|`priceHighToLow`|`rating`).

---

## Cart

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/cart` | Private | Get logged-in user's cart |
| POST | `/cart` | Private | Add item — `{ "foodId": "...", "quantity": 1 }` |
| PUT | `/cart/:itemId` | Private | Update quantity — `{ "quantity": 2 }` (0 removes item) |
| DELETE | `/cart/:itemId` | Private | Remove a single item |
| DELETE | `/cart` | Private | Clear entire cart |

**Errors:** `400` food unavailable, or cart already has items from a different restaurant.

---

## Orders

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/orders` | Private | Place order from current cart |
| GET | `/orders` | Private | List own orders (all orders if admin) |
| GET | `/orders/:id` | Private | Get single order |
| PUT | `/orders/:id/status` | Admin | Update order status |
| DELETE | `/orders/:id` | Private | Cancel an order |

**Example — POST /orders**
```json
{
  "deliveryAddress": { "name": "Sarathi R", "phone": "9876543210", "address": "12 Main St", "city": "Chennai", "state": "Tamil Nadu", "pincode": "600002" },
  "paymentMethod": "COD"
}
```
**Response 201:** full order object including generated `orderId` (e.g. `FH-2026-000007`).

**Errors:** `400` empty cart, restaurant closed, or below minimum order amount.

---

## Payments

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/payments/create` | Private | Create a payment intent for an order |
| POST | `/payments/verify` | Private | Verify/confirm payment (mock or Razorpay webhook-driven) |
| GET | `/payments/:id` | Private | Get payment by id |

**Note:** if `RAZORPAY_KEY_ID`/`RAZORPAY_KEY_SECRET` are not set in `.env`, the API automatically falls back to a safe mock payment flow so the project runs end-to-end without real credentials.

---

## Admin

All routes below require `Authorization` header + admin role.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/dashboard` | Aggregate stats: users, restaurants, food items, orders, revenue |
| GET | `/admin/users` | List/search customers |
| PUT | `/admin/users/:id/block` | Toggle block/unblock |
| DELETE | `/admin/users/:id` | Delete a user |
| GET | `/admin/orders` | List/filter/search all orders |
| GET | `/admin/revenue` | Revenue + transaction report |

---

## Standard Error Format

```json
{ "message": "Human-readable error description" }
```

Common status codes: `400` validation/business rule error, `401` unauthenticated, `403` forbidden, `404` not found, `500` server error.
