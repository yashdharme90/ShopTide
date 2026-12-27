import React from 'react';
import { Link } from 'react-router-dom';
import { useShopping } from '../context/ShoppingContext';
import { money } from '../components/ProductCard';

export default function DemoOrders() {
  const { orders } = useShopping();
  return (
    <section className="demo-orders">
      <h1>Demo orders</h1>
      <p>These practice orders are stored on this device. No payments or shipments are made.</p>
      {!orders.length ? <div className="notice">
        <p>Add products to your cart, then select “Create demo order” to try it out.</p>
        <Link to="/shop" className="text-link">Start shopping</Link>
      </div> : orders.map(order => (
        <article className="panel" key={order.id}>
          <h3>{order.id}</h3>
          <small>{new Date(order.date).toLocaleString('en-IN')}</small>
          {order.items.map(item => <div key={item.productId}>
            <Link to={'/product/' + item.productId}>{item.name} × {item.qty}</Link>
            <span>{money(item.price * item.qty)}</span>
          </div>)}
          <div><strong>Demo total</strong><strong>{money(order.items.reduce((sum, item) => sum + item.price * item.qty, 0))}</strong></div>
        </article>
      ))}
    </section>
  );
}
