import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { readProducts, selectProducts } from '../storefront';
import ProductCard from './ProductCard';

export function useCatalogue() {
  const [products, setProducts] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const request = new AbortController();
    async function load() {
      try {
        const data = await readProducts(request.signal);
        if (!Array.isArray(data)) throw new Error('Unexpected catalogue');
        setProducts(data);
      } catch (error) {
        if (!request.signal.aborted) setFailed(true);
      }
    }
    load();
    return () => request.abort();
  }, [attempt]);

  const retry = () => {
    setFailed(false);
    setAttempt(n => n + 1);
  };
  return { products, failed, retry };
}

export function CatalogueStatus({ failed, retry }) {
  return failed ? (
    <div className="notice" role="alert">
      <p>We couldn’t load the products.</p>
      <button className="text-link" onClick={retry}>Try again</button>
    </div>
  ) : <p className="notice" role="status">Loading products…</p>;
}

export default function Catalogue({ featured, query = '', collection, category, wishlist }) {
  const catalogue = useCatalogue();
  const { products } = catalogue;
  if (!products) return <CatalogueStatus {...catalogue} />;
  const visible = featured ? products.slice(0, 4)
    : wishlist ? wishlist.map(id => products.find(p => p._id === id)).filter(Boolean).reverse()
      : selectProducts(products, { collection, category, query });
  if (!visible.length) {
    const message = query ? 'No products match “' + query + '”. Try another name.'
      : wishlist ? 'Your saved items are no longer listed.'
        : collection === 'deals' ? 'There are no active deals right now.'
          : category ? 'No products are listed in ' + category + ' yet.'
            : 'No products are listed yet.';
    return (
      <div className="notice" role="status"><p>{message}</p>
        {(wishlist || category || collection) && <Link to="/shop" className="text-link">Browse all products</Link>}
      </div>
    );
  }
  return (
    <div className="product-grid">
      {visible.map(product => <ProductCard key={product._id} product={product} />)}
    </div>
  );
}
