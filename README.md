# 🛍️ ShopTide — MERN Stack E-Commerce Platform

ShopTide is a full-stack e-commerce application built with MongoDB, Express, React, and Node.js. Shoppers can browse eight categories, ask **Tide AI** for recommendations within a budget, save favourites, and track orders. An admin dashboard brings product management, order updates, and store analytics together.

### 🔗 [Try the offline demo](#offline-demo) · [Run the full app](#installation)

## ✨ Features

### Customer

- Search by product name, description, or category.
- Browse **New Arrivals**, **Top Rated**, and **Deals** on desktop or mobile.
- View product details, ratings, discounts, and stock availability.
- Save items to a wishlist and keep the shopping cart across visits with Redux Toolkit and local storage.
- Save a six-digit delivery PIN to prefill the shipping form.
- Try Razorpay test checkout, review order history, and receive order updates by email.

### Tide AI

Select **Ask Tide AI** and describe what you need. The assistant recommends up to three in-stock products from the current catalogue. It can filter by budget and rank matches by relevance, price, rating, or review count.

| Shopping request | First match in the [demo catalogue](preview/products.json) |
| --- | --- |
| “I want to take pictures” | Studio DSLR Camera · ₹34,999 |
| “Headphones under ₹5,000” | Drift Wireless Headphones · ₹4,999 |
| “Top rated footwear” | Aero Runner · ₹3,499 |

The [recommendation engine](frontend/src/ai/recommender.js) uses Naive Bayes to recognise shopping intent and TF-IDF to match requests with product descriptions, names, and categories. It runs in the browser without an external AI service or API key.

### Authentication

- Register and verify an email address with a six-digit one-time password (OTP).
- Request a new code if the first one expires.
- Sign in with JWT authentication and access features based on the `user` or `admin` role.

### Admin

- Track total revenue and see how many orders, products, and customers the store has.
- Add, edit, and delete products. Upload images through Cloudinary.
- Update stock levels. Products appear in **Deals** when their selling price is below the listed MRP.
- Browse the user directory and update order status from **Pending → Shipped → Delivered**.

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, React Router, Redux Toolkit, Fetch API, CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, bcryptjs, email OTP |
| Recommendations | JavaScript, Naive Bayes, TF-IDF |
| Email | Nodemailer, Gmail SMTP |
| Payments | Razorpay test integration |
| Image uploads | Multer, Cloudinary |

## 📁 Project Structure

```text
ShopTide/
├── backend/
│   ├── config/          # MongoDB and Cloudinary configuration
│   ├── controllers/     # Authentication, products, orders, payments and analytics
│   ├── middleware/      # JWT and admin access checks
│   ├── models/          # User, Product and Order schemas
│   ├── routes/          # Express API routes
│   ├── utils/           # Email delivery
│   ├── .env.example     # Backend configuration template
│   ├── seed.js          # Sample data for a disposable database
│   └── index.js         # Express entry point
├── frontend/
│   ├── public/          # HTML entry point and ShopTide logo
│   └── src/
│       ├── admin/       # Admin dashboard and management pages
│       ├── ai/          # Tide AI assistant, recommender and tests
│       ├── components/  # Navigation, catalogue and product cards
│       ├── context/     # Account and shopping preferences
│       ├── pages/       # Storefront, checkout and order history
│       ├── redux/       # Cart state and store
│       └── styles/      # Responsive CSS
├── preview/             # Offline demo builder, images and sample products
├── package.json         # Shared development and build commands
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Git, Node.js 22 or 24, and npm
- A local MongoDB instance or MongoDB Atlas for the full app
- A Gmail account with an [App Password](https://myaccount.google.com/apppasswords) for verification codes and order emails
- Cloudinary credentials for image uploads and Razorpay test credentials for payment development

### Installation

#### 1. Clone the repository

```bash
git clone https://github.com/yashdharme90/ShopTide.git
cd ShopTide
```

If you only want to explore the storefront, skip to the [offline demo](#offline-demo).

#### 2. Install dependencies

Run this once from the project root to install the root, backend, and frontend packages.

```bash
npm run install-all
```

#### 3. Configure the backend

In Git Bash, macOS, or Linux, copy the [environment template](backend/.env.example) if you don't already have a configuration file.

```bash
test -f backend/.env || cp backend/.env.example backend/.env
```

Edit `backend/.env` and fill in your private values. For Atlas, replace the local `MONGO_URL` with your connection string, including the intended database name.

```dotenv
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
MONGO_URL=mongodb://127.0.0.1:27017/shoptide
JWT_SECRET=

EMAIL_USER=
EMAIL_PASS=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

Use a unique signing secret for `JWT_SECRET`. Keep `backend/.env` out of Git and share only the empty template.

#### 4. Start the frontend and backend

```bash
npm run dev
```

- **Storefront** — [http://localhost:3000](http://localhost:3000)
- **Backend** — [http://localhost:5000](http://localhost:5000)
- **Products API** — [http://localhost:5000/api/products](http://localhost:5000/api/products)

Wait for `MongoDB connected successfully` in the terminal. If the products API returns `[]`, the selected database has no products yet.

#### 5. Add products as an administrator

Register and verify an account. In your own development database, set that account’s `role` to `admin` in the `users` collection. Sign in again and select **Account → Admin dashboard → Add Product**.

> [!WARNING]
> Running `npm run seed` **deletes all existing users and products** before the [seed script](backend/seed.js) adds sample records. Use it only on a disposable database. The offline demo needs no seeding.

### Offline Demo

After cloning the repository, run these commands from the project root.

```bash
npm run build
node preview/build.cjs
```

Open `ShopTide-Preview.html` in a browser. Try **Ask Tide AI**, add a product to your cart, and select **Create demo order**. Find it under **Account → Demo orders**.

The preview includes 18 sample products. It works offline after the build and keeps demo orders in the browser. It never writes to MongoDB or contacts Razorpay.

## 🔐 Authentication Flow

1. Registration creates an unverified account and sends a six-digit code by email.
2. Enter the code at `/verify-otp` within 10 minutes. Successful verification signs you in and issues a JWT.
3. If you try to sign in before verification, ShopTide returns you to the verification page. Use **Resend OTP** to request a fresh code.

## 📦 Order Status Emails

ShopTide emails the customer an order confirmation after saving a signed-in order. When an admin changes the status, the customer receives an email with the order ID and the new status.

| Status | Meaning |
| --- | --- |
| Pending | The store has received the order. |
| Shipped | The order is on its way. |
| Delivered | The order has reached the customer. |

## 🧪 Testing and Deployment

Run the storefront and recommendation tests from the project root.

```bash
npm --prefix frontend test -- --watchAll=false --runInBand
```

For a single-server demo, run `npm run install-all` and `npm run build`. On your host, configure the backend variables, set `NODE_ENV=production`, and set `FRONTEND_URL` to the deployed site’s origin. Start the server with `npm start`. Express serves the React build and API together.

> [!IMPORTANT]
> **Checkout is for testing only.** The client uses a dummy Razorpay key and supports simulated orders. The order API accepts totals and payment IDs from the client. Do not use this build to collect real payments.

## 📄 License

ShopTide is an educational portfolio project. The root [package.json](package.json) lists the ISC license.

## 👤 Author

**[Yash Dharme](https://github.com/yashdharme90)**
