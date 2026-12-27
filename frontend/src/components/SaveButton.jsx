import React from 'react';
import Icon from './Icon';
import { useShopping } from '../context/ShoppingContext';

export default function SaveButton({ product, detail }) {
  const { wishlist, toggle } = useShopping();
  const saved = wishlist.includes(product._id);
  const label = saved ? 'Remove from wishlist' : 'Save to wishlist';
  return (
    <button type="button" className={'save-button' + (detail ? ' save-detail' : '')}
      aria-pressed={saved} title={label} aria-label={label + ' · ' + product.name} onClick={() => toggle(product._id)}>
      <Icon name="heart" size={19} />{detail && <span>{saved ? 'Saved' : 'Wishlist'}</span>}
    </button>
  );
}
