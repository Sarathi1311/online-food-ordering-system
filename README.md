# 🍔 FoodHub — Online Food Ordering and Management System

A full-stack, production-style food ordering platform built as a **Full Stack Web Development Internship** project.

**Applicant:** Sarathi R · **Application ID:** KTS020260716895 · **Duration:** 20 Jul 2026 – 19 Aug 2026

---

## 1. Project Description

FoodHub lets customers browse restaurants, view menus, add food to a cart, check out, pay (Cash on Delivery or Online/mock Razorpay), and track their order live. Admins get a separate dashboard to manage users, restaurants, menus, orders and payments.

---

## 2. Features

- JWT authentication with bcrypt password hashing, role-based access (customer/admin), protected routes
- Restaurant & menu browsing with search, filter and sort
- Shopping cart with subtotal/tax/delivery-fee/discount calculation
- Checkout with delivery address form and COD / Online payment
- Mock/test Razorpay-style payment flow (safe to run without real credentials)
- Order placement with unique order IDs (`FH-2026-000001`) and a 5-stage visual tracker
- User dashboard, profile management, favorites
- Admin dashboard with stats cards, user/restaurant/menu/order/payment management
- Fully responsive Tailwind CSS UI with toasts, loading and empty states

---

## 3. Technology Stack

**Frontend:** React 18, React Router, Axios, Context API, Tailwind CSS, React Icons, React Toastify, Vite
**Backend:** Node.js, Express, JWT, bcrypt.js, CORS, dotenv, Multer
**Database:** MongoDB Atlas + Mongoose
**Tools:** VS Code, Git/GitHub, Postman, npm
**Deployment:** Frontend → Vercel/Netlify · Backend → Render · Database → MongoDB Atlas

---

## 4. System Architecture

```
┌──────────────┐        HTTPS/JSON        ┌──────────────┐        Mongoose        ┌──────────────┐
│   React SPA  │  <───────────────────>   │  Express API │  <───────────────────> │ MongoDB Atlas │
│ (Vercel/Net.)│         Axios            │   (Render)   │                        │               │
└──────────────┘                          └──────────────┘                        └──────────────┘
      │                                          │
   JWT stored in                          JWT verified via
   localStorage                           authMiddleware.js
```

---

## 5. Screenshots

_Add screenshots here after running the app locally: Home, Restaurant page, Cart, Checkout, Order Tracking, Admin Dashboard._

---

## 6. Installation

### Prerequisites
- Node.js ≥ 18, npm, a MongoDB Atlas connection string (or local MongoDB)

### Clone
```bash
git clone https://github.com/<your-username>/online-food-ordering-system.git
cd online-food-ordering-system/foodhub
```

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env      # then fill in MONGO_URI, JWT_SECRET, etc.
npm run seed               # populates sample data (admin, customers, restaurants, food)
npm run dev                 # starts on http://localhost:5000
```

### Frontend Setup
```bash
cd ../frontend
npm install
cp .env.example .env       # set VITE_API_URL=http://localhost:5000/api
npm run dev                 # starts on http://localhost:5173
```

### MongoDB Setup
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a database user and whitelist your IP (or `0.0.0.0/0` for development).
3. Copy the connection string into `backend/.env` as `MONGO_URI`.

---

## 7. Environment Variables

**backend/.env**
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/foodhub
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
PORT=5000
CLIENT_URL=http://localhost:5173
```

**frontend/.env**
```
VITE_API_URL=http://localhost:5000/api
```

Never commit real `.env` files — only `.env.example` should go to GitHub.

---

## 8. API Documentation
See [`docs/API_Documentation.md`](docs/API_Documentation.md) for every endpoint, method, auth requirement, request/response examples and error codes.

## 9. Database Schema
See [`database/schema.md`](database/schema.md) for all 7 collections, fields and relationships.

---

## 10. Test Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@foodhub.com | Admin@123 |
| Customer | sarathi@example.com | Customer@123 |
| Customer | priya@example.com | Customer@123 |
| Customer | arun@example.com | Customer@123 |

Admin dashboard: `http://localhost:5173/admin/login`

---

## 11. Running the Project

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```
Visit `http://localhost:5173`.

---

## 12. Deployment

### Backend → Render
1. Push the repo to GitHub.
2. On Render: New → Web Service → connect repo → root directory `backend`.
3. Build command: `npm install` · Start command: `npm start`.
4. Add environment variables (same as `.env`) in Render's dashboard.
5. Note the deployed URL, e.g. `https://foodhub-api.onrender.com`.

### Frontend → Vercel or Netlify
1. New project → connect repo → root directory `frontend`.
2. Build command: `npm run build` · Output directory: `dist`.
3. Set `VITE_API_URL` env var to your Render backend URL + `/api`.
4. Deploy.

### CORS
Update `CLIENT_URL` in the backend's environment variables to your deployed frontend URL so CORS allows requests.

### Database
Use the same MongoDB Atlas cluster; whitelist Render's outbound IPs or `0.0.0.0/0`.

---

## 13. Future Enhancements

- Real Razorpay/Stripe integration with signature verification
- Image uploads via Multer + cloud storage (Cloudinary/S3)
- Real-time order tracking with WebSockets/Socket.io
- Restaurant-owner role and multi-vendor dashboard
- Ratings & reviews system
- Push notifications and SMS/email order updates
- Coupon/promo code engine
- Analytics charts (revenue trends, top-selling items)

---

## 14. Contributors
- **Sarathi R** — Full Stack Developer (Internship Project)

## 15. License
This project is created for educational/internship purposes and is free to use and modify.

---

## Appendix A — 2-Minute Project Presentation Script

> "Good [morning/afternoon], I'm Sarathi R, and I built **FoodHub**, a full-stack online food ordering and management system, as part of my Full Stack Web Development internship.
>
> The platform has two sides. On the customer side, users can register, browse restaurants, filter and search for food by cuisine or category, add items to a cart, and check out with either Cash on Delivery or an online payment — I've implemented a safe mock Razorpay flow so it works end-to-end without needing live payment credentials. Once an order is placed, customers can track it through five stages — from 'Order Placed' all the way to 'Delivered' — on a visual progress tracker.
>
> On the admin side, there's a separate dashboard where the restaurant operator can manage users, add or edit restaurants and menu items, update order statuses, and view revenue and payment reports.
>
> Technically, the frontend is built with React, React Router and Tailwind CSS, talking to a Node.js and Express REST API. Authentication uses JWT tokens with bcrypt-hashed passwords and role-based access control, so customer and admin routes are properly protected. Data is stored in MongoDB using Mongoose schemas for users, restaurants, food items, carts, orders and payments, with references between them so, for example, an order always keeps a snapshot of its items and pricing even if the menu changes later.
>
> The whole project follows REST API principles, has centralized error handling, loading and empty states throughout the UI, and is fully responsive across desktop, tablet and mobile. It's deployment-ready — frontend on Vercel, backend on Render, database on MongoDB Atlas — and the repository includes full API documentation, a database schema doc, and seed data so anyone can clone it and run it in minutes.
>
> That's FoodHub — thank you!"

---

## Appendix B — Possible Viva Questions & Answers

**Q1. Why did you choose MongoDB over a relational database like MySQL?**
A: The data (menus, orders with nested items, carts) is naturally document-shaped and doesn't need complex joins. Mongoose gives schema validation while keeping the flexibility to evolve the schema as features grow, and MongoDB Atlas offers easy free-tier cloud hosting for a project like this.

**Q2. How is authentication secured?**
A: Passwords are hashed with bcrypt (never stored in plain text) before being saved. On login, a JWT is issued containing the user's ID, signed with a server-side secret, and sent back to the client. Every protected request must include this token in the `Authorization: Bearer` header; middleware verifies it and attaches the user to `req.user`.

**Q3. How do you differentiate a customer from an admin?**
A: Each `User` document has a `role` field (`customer` or `admin`). An `adminMiddleware` checks `req.user.role === "admin"` after `authMiddleware` confirms the token, so only admins can hit routes like creating restaurants or viewing the admin dashboard.

**Q4. How does the cart calculate totals?**
A: Every time an item is added/updated/removed, the backend recalculates: subtotal (sum of price × quantity), a flat 5% tax, a ₹50 discount if subtotal exceeds ₹500, and the restaurant's delivery fee — then sums them into `total`. This keeps pricing logic centralized and trustworthy on the server rather than the client.

**Q5. What happens if payment fails?**
A: The `Payment` document's status is set to `Failed`, and the linked `Order.paymentStatus` is updated to match, so both the customer and admin can see the failure. The order itself is not deleted — for Online payments the customer could retry; for COD, `paymentStatus` simply stays `Pending` until delivery.

**Q6. How do you generate unique order IDs?**
A: `orderId` is generated as `FH-<year>-<zero-padded sequential count>`, e.g. `FH-2026-000007`, computed from the current count of `Order` documents at creation time, and stored with a unique index in MongoDB.

**Q7. How is the app made responsive?**
A: Tailwind CSS utility classes (`grid-cols-2 md:grid-cols-4`, etc.) combined with a mobile-first approach — a hamburger menu appears below the `md` breakpoint, cards reflow from 4 columns down to 2 or 1, and touch targets are sized appropriately.

**Q8. Why a mock payment flow instead of real Razorpay right away?**
A: So the project runs completely end-to-end for evaluation without requiring real merchant credentials, while keeping the code structured so swapping in the real Razorpay SDK (order creation + signature verification) is a drop-in change in `paymentController.js`.

**Q9. How do you prevent a user from ordering unavailable food or below the minimum order?**
A: The backend validates `food.isAvailable` before allowing add-to-cart, and `createOrder` checks the restaurant's `isOpen` status and `minimumOrder` threshold before letting checkout succeed — these checks live server-side so they can't be bypassed by the client.

**Q10. What would you improve with more time?**
A: Real payment gateway integration with webhook-based verification, image upload support for admin-added menu items, real-time order status pushes via WebSockets instead of polling, and a ratings/reviews system.

---

## Appendix C — GitHub Upload Commands

```bash
cd foodhub
git init
git add .
git commit -m "Initial commit: FoodHub full-stack food ordering system"
git branch -M main
git remote add origin https://github.com/<your-username>/online-food-ordering-system.git
git push -u origin main
```

Make sure `.gitignore` excludes `node_modules/` and `.env` in both `backend/` and `frontend/` (already configured).
