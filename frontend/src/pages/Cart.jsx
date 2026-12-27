import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useShopping } from '../context/ShoppingContext';
import { AuthContext } from '../context/AuthContext';
import { preview } from '../storefront';
import { removeFromCart, addToCart, clearCart } from '../redux/cartSlice';
import ProductImage from '../components/ProductImage';
import Icon from '../components/Icon';
import { money } from '../components/ProductCard';
import '../styles/cart.css';

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = React.useContext(AuthContext);
  const { addDemoOrder } = useShopping();
  const demo = () => {
    addDemoOrder(cartItems);
    if (preview) dispatch(clearCart());
    navigate('/demo-orders');
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQty = (item, qty) => {
    if (qty > 0) {
      dispatch(addToCart({ ...item, qty }));
    }
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="cart-container">
      <h1>Shopping cart</h1>
      {cartItems.length === 0 ? (
        <div className="notice"><Icon name="bag" size={40} /><p>Your cart is empty.</p><Link className="text-link" to="/shop">Start shopping <Icon name="arrow" size={17} /></Link></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.productId} className="cart-item">
                <ProductImage product={item} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4><Link to={`/product/${item.productId}`}>{item.name}</Link></h4>
                  <p>{money(item.price)}</p>
                  <div className="qty-controls">
                    <button aria-label="Decrease quantity" onClick={() => handleUpdateQty(item, item.qty - 1)}>-</button>
                    <span>{item.qty}</span>
                    <button aria-label="Increase quantity" onClick={() => handleUpdateQty(item, item.qty + 1)}>+</button>
                  </div>
                  <button onClick={() => handleRemove(item.productId)} className="btn-remove">Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary panel">
            <h3>Order summary</h3>
            {cartItems.map(item => <p key={item.productId}><span>{item.name} × {item.qty}</span><strong>{money(item.price * item.qty)}</strong></p>)}
            <p className="total">Total <strong>₹{totalPrice.toFixed(2)}</strong></p>
            {!preview && <button onClick={() => navigate('/checkout')} className="btn btn-checkout">Proceed to checkout <Icon name="arrow" size={18} /></button>}
            {!user && <div className="practice">
              <button className={preview ? 'btn' : 'text-link'} onClick={demo}>Create demo order</button>
              <small>Practice only. No charge or shipment.</small>
            </div>}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;