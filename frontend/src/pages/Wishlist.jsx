import React from 'react';
import { Link } from 'react-router-dom';
import { useShopping } from '../context/ShoppingContext';
import Catalogue from '../components/Catalogue';
import Icon from '../components/Icon';

export default function Wishlist() {
  const { wishlist } = useShopping();
  return (
    <section>
      <div className="section-head">
        <h1>Wishlist</h1>
        <Link to="/shop" className="text-link">Shop all <Icon name="arrow" size={18} /></Link>
      </div>
      {wishlist.length ? <Catalogue wishlist={wishlist} /> :
        <div className="notice"><p>Your wishlist is empty. Select the heart on a product to save it here.</p>
          <Link className="text-link" to="/shop">Explore products <Icon name="arrow" size={17} /></Link>
        </div>}
    </section>
  );
}
