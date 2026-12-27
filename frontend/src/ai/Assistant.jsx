import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CatalogueStatus, useCatalogue } from '../components/Catalogue';
import Icon from '../components/Icon';
import ProductImage from '../components/ProductImage';
import { money } from '../components/ProductCard';
import { createRecommender } from './recommender';
import '../styles/assistant.css';

const labels = {
  relevance: 'Best matches', price: 'Lowest prices first',
  rating: 'Highest ratings first', popular: 'Most reviews first',
};

function Suggestions({ products }) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const input = useRef(null);
  const recommend = useMemo(() => createRecommender(products), [products]);
  const results = query && recommend(query);
  const first = products.find(p => p.stock > 0);
  if (!first) return <p className="notice">There are no in-stock products to recommend right now.</p>;
  const suggestions = ['Top rated ' + first.category, 'Cheapest first', 'Up to ' + money(Math.ceil(first.price / 500) * 500)];
  const ask = value => {
    setQuery(value.trim());
    setDraft(value.trim());
    input.current?.focus();
    input.current?.select();
  };

  return (
    <>
      <div className="assistant-intro">
        <h3>What are you looking for?</h3>
        <p>Tell me what you like or how much you want to spend. I’ll find up to three in-stock picks.</p>
      </div>
      <form className="ai-search" onSubmit={event => { event.preventDefault(); ask(draft); }}>
        <input ref={input} value={draft} onChange={e => setDraft(e.target.value)}
          maxLength={180} placeholder="Try “music under ₹500”" aria-label="Your shopping request" />
        <button aria-label="Get recommendations" disabled={!draft.trim()}><Icon name="send" /></button>
      </form>
      <div className="ai-prompts">
        {suggestions.map(value => <button key={value} onClick={() => ask(value)}>{value}</button>)}
      </div>
      <div className="ai-results" aria-live="polite">
        {results && (results.items.length ? (
          <>
            <h4>{labels[results.order]} <span>· {results.items.length}</span></h4>
            {results.items.map(product => (
              <Link key={product._id} to={'/product/' + product._id} className="ai-result">
                <ProductImage product={product} />
                <div>
                  <strong>{product.name}</strong>
                  <p>{product.description}</p>
                  <b>{money(product.price)}</b>
                  {product.ratings > 0 && <span className="rating"><Icon name="star" size={13} />{product.ratings.toFixed(1)}</span>}
                </div>
                <Icon name="chevron" size={17} />
              </Link>
            ))}
          </>
        ) : <p className="notice">No in-stock matches for “{query}”. Try a different category or a higher budget.</p>)}
      </div>
      <p className="ai-note">Recommendations use the ShopTide catalogue. Your search stays in this tab.</p>
    </>
  );
}

export default function Assistant({ onClose }) {
  const dialog = useRef(null);
  const catalogue = useCatalogue();
  const location = useLocation();
  const openedAt = useRef(location.key);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  useEffect(() => {
    if (location.key !== openedAt.current) onClose();
  }, [location.key, onClose]);

  return (
    <dialog ref={dialog} aria-labelledby="assistant-title" className="assistant"
      onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="assistant-inner">
        <div className="assistant-heading">
          <div><Icon name="spark" size={23} /></div>
          <h2 id="assistant-title">Tide AI</h2>
          <button aria-label="Close assistant" onClick={onClose}><Icon name="close" size={22} /></button>
        </div>
        {catalogue.products ? <Suggestions products={catalogue.products} /> : <CatalogueStatus {...catalogue} />}
      </div>
    </dialog>
  );
}
