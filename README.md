# ShopTide

This is the React and Express store from the supplied project. It retains its routes, JWT and email OTP flow, Redux cart, MongoDB models, orders, administrator pages, Cloudinary uploader, Razorpay test checkout and single-server production scripts. The marketplace header, categories, collections, guest tools and Tide AI share the same product data.

## Try the new storefront

- Use **All categories** or the eight illustrated tiles to open a collection. The search bar matches names, categories and descriptions within the selected collection. Select **Shop all** to clear the collection filter.
- **New arrivals** sorts by creation date. **Top rated** sorts by rating, then review count. In **Admin dashboard → Add Product** or **Edit Product**, enter an optional MRP higher than the selling price to include the product in **Deals**. Existing products keep their prices and data. Blank MRP removes the comparison price.
- The banner starts on **The top picks**. Use its arrows, dots, keyboard arrows or a horizontal swipe to change slides.
- Select a heart to save or remove a product. The account menu shows guest options, login and registration, order history for signed-in users, and the dashboard for administrators.
- **Set delivery PIN** checks for six digits beginning with 1–9 and prefills the shipping form. It does not verify delivery coverage. Wishlists and PIN preferences are saved in this browser separately for guests and each signed-in account.
- **Create demo order** in the guest cart records a practice order on this device. It never writes to MongoDB or calls Razorpay. Find it under **Account → Demo orders**. In the full store, the regular checkout still requires sign-in.

## Offline guest preview

Open the supplied HTML preview in a browser to try all eight categories with 18 sample products. This preview runs locally using a separate example catalogue. Account login, admin actions, shipping and payments require the full app. To regenerate the HTML after building the app, run `node preview/build.cjs` from the project root. Preview data is kept outside the production build and is never imported into MongoDB.

## Run locally

Use Node.js 22 LTS or 24 LTS with npm. Open a terminal in the extracted folder containing this README and the root package.json.

1. Install the root, frontend and backend dependencies.

   ```sh
   npm run install-all
   ```

2. Copy your working private backend configuration into `backend/.env`. For a fresh setup on Windows PowerShell, use `Copy-Item backend/.env.example backend/.env` and fill in the values. Avoid replacing an existing configuration. The ZIP excludes private credentials, installed dependencies, old upload cache files and Git history.

   - Set `MONGO_URL` to your existing MongoDB connection string, keeping the database name unchanged to continue using the same products and accounts. The example URI expects a running local MongoDB. If Atlas reports **bad auth**, verify the database user's username and password, encode special characters in the password portion of the URI, and restart the backend.
   - Set `JWT_SECRET` to your private signing secret. Reuse the existing value to preserve tokens.
   - The email sender uses `EMAIL_USER` and `EMAIL_PASS` for registration codes and order emails.
   - Enter your existing Cloudinary values for admin image uploads. The four sample photo URLs in the seed data use local artwork in the UI. Your uploaded photos retain their Cloudinary URLs.
   - The payment service reads `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`. See the test checkout note below.

3. Start both development servers.

   ```sh
   npm run dev
   ```

   Open [the store](http://localhost:3000). The development proxy sends API requests to port 5000.

**Keep existing data safe.** The original `npm run seed` command deletes users and products before inserting sample data. Skip it on an existing database.

## Try Tide AI

Choose **Ask Tide AI** in the header. Try “music under ₹5000”, “something for taking pictures”, “top rated electronics” or “cheapest first”. Select a result to open the original product detail route.

The assistant uses a small Naive Bayes classifier for common shopping interests and TF-IDF similarity over the current catalogue. It considers product names, descriptions, categories, ratings, reviews, stock and price. It runs locally in the browser, without a service key, chat history or an external AI request. It is a product recommender with a limited English vocabulary. It can miss unfamiliar phrases and does not answer general questions.

Run the recommendation tests with `npm --prefix frontend test -- --watchAll=false --runInBand`.

## Existing production workflow

Install the dependencies as above and run `npm run build` in the project root. Set `NODE_ENV=production` and `FRONTEND_URL` to your deployed origin in the server environment. Use `npm start` to serve the built React application and API from Express. Keep the backend environment file private.

## Test checkout

The original checkout has a hard-coded dummy Razorpay client key and an option to create a simulated order when payment initialization fails. Backend keys alone do not enable real checkout. The original order endpoint also accepts client-supplied totals and payment IDs. Treat this as an educational test project. Do not accept real payments with this configuration.
