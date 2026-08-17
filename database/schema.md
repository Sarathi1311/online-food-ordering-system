# FoodHub — Database Schema Documentation

Database: **MongoDB** (via MongoDB Atlas), accessed through **Mongoose** ODM.

---

## 1. User Collection

Stores customer and admin accounts.

| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | Primary identifier |
| `name` | String | Required |
| `email` | String | Required, unique, lowercase |
| `phone` | String | Required |
| `password` | String | Required, bcrypt-hashed, `select: false` |
| `role` | String enum | `customer` \| `admin`, default `customer` |
| `address` | Object | `{ street, city, state, pincode }` |
| `favorites` | [ObjectId] | References `Food._id` |
| `isBlocked` | Boolean | Default `false` |
| `createdAt` / `updatedAt` | Date | Auto (timestamps) |

---

## 2. Restaurant Collection

| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | Primary identifier |
| `name` | String | Required |
| `description` | String | |
| `image` | String | URL |
| `address` | String | Required |
| `cuisine` | [String] | e.g. `["Indian", "Biryani"]` |
| `rating` | Number | 0–5, default 4.0 |
| `deliveryTime` | String | e.g. `"30-40 mins"` |
| `deliveryFee` | Number | Default 40 |
| `minimumOrder` | Number | Default 100 |
| `openingHours` | String | |
| `isOpen` | Boolean | Default `true` |
| `createdAt` / `updatedAt` | Date | Auto |

---

## 3. Category Collection

| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | Primary identifier |
| `name` | String | Required, unique |
| `description` | String | |
| `image` | String | URL |

Categories seeded: Pizza, Burger, Biryani, Indian, Chinese, Desserts, Beverages, Snacks.

---

## 4. Food Collection

| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | Primary identifier |
| `restaurant` | ObjectId | **References** `Restaurant._id` |
| `category` | String | Matches a `Category.name` |
| `name` | String | Required |
| `description` | String | |
| `price` | Number | Required, ≥ 0 |
| `image` | String | URL |
| `isVeg` | Boolean | Default `true` |
| `rating` | Number | 0–5 |
| `isAvailable` | Boolean | Default `true` |
| `createdAt` / `updatedAt` | Date | Auto |

---

## 5. Cart Collection

One cart document per user (unique on `user`).

| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | Primary identifier |
| `user` | ObjectId | **References** `User._id`, unique |
| `restaurant` | ObjectId | **References** `Restaurant._id` (cart is single-restaurant) |
| `items` | [CartItem] | Embedded subdocuments |
| `items[].food` | ObjectId | **References** `Food._id` |
| `items[].name/price/image/quantity` | Mixed | Denormalized snapshot for fast reads |
| `subtotal` | Number | Sum of item price × quantity |
| `deliveryFee` | Number | Pulled from restaurant |
| `tax` | Number | 5% of subtotal |
| `discount` | Number | ₹50 flat if subtotal > ₹500 |
| `total` | Number | subtotal + deliveryFee + tax − discount |

---

## 6. Order Collection

| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | Primary identifier |
| `orderId` | String | Unique, human-readable — format `FH-YYYY-NNNNNN` |
| `user` | ObjectId | **References** `User._id` |
| `restaurant` | ObjectId | **References** `Restaurant._id` |
| `items` | [OrderItem] | Snapshot of food/price/quantity at order time |
| `deliveryAddress` | Object | `{ name, phone, address, city, state, pincode }` |
| `paymentMethod` | String enum | `COD` \| `ONLINE` |
| `paymentStatus` | String enum | `Pending`, `Processing`, `Successful`, `Failed`, `Refunded` |
| `orderStatus` | String enum | `Order Placed`, `Order Confirmed`, `Food Preparing`, `Out for Delivery`, `Delivered`, `Cancelled`, `Rejected` |
| `subtotal/deliveryFee/tax/discount/totalAmount` | Number | Snapshot of cart totals |
| `estimatedDeliveryTime` | String | e.g. `"35 mins"` |
| `createdAt` / `updatedAt` | Date | Auto |

---

## 7. Payment Collection

| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | Primary identifier |
| `order` | ObjectId | **References** `Order._id` |
| `user` | ObjectId | **References** `User._id` |
| `paymentId` | String | Razorpay payment id, or `mock_pay_*` in test mode |
| `amount` | Number | |
| `method` | String enum | `COD` \| `ONLINE` |
| `status` | String enum | `Pending`, `Processing`, `Successful`, `Failed`, `Refunded` |
| `transactionDate` | Date | |

---

## Relationships (ER Overview)

```
User (1) ────< Order (many)
User (1) ────  Cart (1, unique)
User (1) ────< Payment (many)
User (1) ─── favorites >──< Food (many-to-many)

Restaurant (1) ────< Food (many)
Restaurant (1) ────< Order (many)
Restaurant (1) ────  Cart (many carts reference one restaurant, one active per user)

Order (1) ────< OrderItem (embedded, references Food)
Order (1) ──── Payment (1)

Cart (1) ────< CartItem (embedded, references Food)
```

**Primary identifiers:** every collection uses MongoDB's default `_id` (ObjectId). The `Order` collection additionally exposes a human-friendly unique `orderId` (`FH-2026-000001`) for customer-facing display.

**Referential pattern:** FoodHub uses a hybrid approach — `ObjectId` references for relational lookups (`restaurant`, `food`, `user`, `order`) combined with denormalized snapshots (name/price at time of add-to-cart or order) inside `Cart.items` and `Order.items`, so historical orders remain accurate even if a restaurant later changes a food item's price.
