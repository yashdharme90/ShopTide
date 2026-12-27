import React, { useState } from 'react';
import Assistant from './ai/Assistant';
import { BrowserRouter, HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyOtp from './pages/VerifyOtp';
import Profile from './pages/Profile';
import OrderSuccess from './pages/OrderSuccess';
import About from './pages/About';
import Disclaimer from './pages/Disclaimer';
import ReturnPolicy from './pages/ReturnPolicy';
import AdminDashboard from './admin/AdminDashboard';
import AddProduct from './admin/AddProduct';
import AdminProducts from './admin/AdminProducts';
import EditProduct from './admin/EditProduct';
import AdminOrders from './admin/AdminOrders';
import AdminUsers from './admin/AdminUsers';

import { preview } from './storefront';
import { ShoppingProvider } from './context/ShoppingContext';
import DemoOrders from './pages/DemoOrders';
import Wishlist from './pages/Wishlist';
import './styles/market.css';

const Router = preview ? HashRouter : BrowserRouter;

function App() {
  const [assistant, setAssistant] = useState(false);
  const openAssistant = () => setAssistant(true);
  return (
    <Router>
      <ShoppingProvider>
        <Navbar openAssistant={openAssistant} />
        <main className="wrap main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop openAssistant={openAssistant} />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/demo-orders" element={<DemoOrders />} />
            <Route path="/cart" element={<Cart />} />
            {!preview && <>
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/verify-otp" element={<VerifyOtp />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/ordersuccess" element={<OrderSuccess />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/add-product" element={<AddProduct />} />
              <Route path="/admin/products" element={<AdminProducts />} />
              <Route path="/admin/edit-product/:id" element={<EditProduct />} />
              <Route path="/admin/orders" element={<AdminOrders />} />
              <Route path="/admin/users" element={<AdminUsers />} />
            </>}
            <Route path="/about" element={<About />} />
            <Route path="/return" element={<ReturnPolicy />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        {assistant && <Assistant onClose={() => setAssistant(false)} />}
      </ShoppingProvider>
    </Router>
  );
}

export default App;
