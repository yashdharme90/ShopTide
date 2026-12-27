import React from 'react';
import { Link } from 'react-router-dom';
import { salePriceBase } from '../storefront';
import SaveButton from './SaveButton';
import Icon from './Icon';
import ProductImage from './ProductImage';
import '../styles/product.css';

export const money = (price) => '₹' + price.toLocaleString('en-IN', {
  minimumFractionDigits: Number.isInteger(price) ? 0 : 2, maximumFractionDigits: 2
});

export default function ProductCard({ product }) {
  const mrp = salePriceBase(product);
  return (
    <article className="product-tile">
      <SaveButton product={product} />
      <Link className="product-card" to={'/product/' + product._id}>
        <div className="photo-frame">
          <ProductImage product={product} />
          {product.ratings > 0 && (
            <span className="rating"><Icon name="star" size={14} />{product.ratings.toFixed(1)}</span>
          )}
        </div>
        <div className="product-info">
          <span>{product.category}</span>
          <h3>{product.name}</h3>
          <div className="price"><div>{money(product.price)} {mrp && <del>{money(mrp)}</del>}</div>
            <span aria-label="View details"><Icon name="more" size={18} /></span>
          </div>
        </div>
      </Link>
    </article>
  );
}
