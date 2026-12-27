import React, { createContext, useContext, useState } from 'react';
import { AuthContext } from './AuthContext';
import { preview } from '../storefront';

const ShoppingContext = createContext(null);
export const useShopping = () => useContext(ShoppingContext);

function load(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key)) || {};
    return {
      pin: /^[1-9][0-9]{5}$/.test(data.pin) ? data.pin : '',
      wishlist: Array.isArray(data.wishlist) ? data.wishlist : [],
      orders: Array.isArray(data.orders) ? data.orders : [],
    };
  } catch {
    return { pin: '', wishlist: [], orders: [] };
  }
}

function Preferences({ storageKey, children }) {
  const [state, setState] = useState(() => load(storageKey));
  const [warning, setWarning] = useState(false);
  function update(patch) {
    const next = { ...state, ...patch };
    setState(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); }
    catch { setWarning(true); }
  }
  const toggle = id => update({
    wishlist: state.wishlist.includes(id)
      ? state.wishlist.filter(value => value !== id) : [...state.wishlist, id]
  });
  const savePin = pin => update({ pin });
  function addDemoOrder(items) {
    const order = {
      id: 'DEMO-' + Date.now(),
      // Never write delivery details, payment data or customer identifiers to demo history.
      items: items.map(({ productId, name, price, qty }) => ({ productId, name, price, qty })),
      date: new Date().toISOString(),
    };
    update({ orders: [order, ...state.orders] });
  }
  return (
    <ShoppingContext.Provider value={{ ...state, toggle, savePin, addDemoOrder }}>
      {warning && <p role="status">Browser storage is unavailable. Your preferences will reset on refresh.</p>}
      {children}
    </ShoppingContext.Provider>
  );
}

export function ShoppingProvider({ children }) {
  const { user } = useContext(AuthContext);
  const key = 'shoptide:preferences:' + (preview ? 'preview' : user?._id || 'guest');
  return <Preferences key={key} storageKey={key}>{children}</Preferences>;
}
