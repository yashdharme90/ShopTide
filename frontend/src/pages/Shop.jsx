import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Catalogue from '../components/Catalogue';
import Icon from '../components/Icon';
import { collections } from '../storefront';

export default function Shop({ openAssistant }) {
  const [params] = useSearchParams();
  const query = params.get('q') || '';
  const collection = params.get('collection');
  const category = params.get('category');
  const label = Object.hasOwn(collections, collection) && collections[collection];
  const clear = new URLSearchParams(params);
  clear.delete('q');
  return (
    <section>
      <div className="section-head">
        <h1>{category || label || (query ? 'Search results' : 'All products')}</h1>
        {query ? <Link to={'/shop?' + clear} className="text-link">Clear search <Icon name="close" size={17} /></Link>
          : category || label ? <Link to="/shop" className="text-link">All products <Icon name="arrow" size={18} /></Link>
            : <button className="text-link" onClick={openAssistant}><Icon name="twinkle" size={18} />Ask Tide AI</button>}
      </div>
      <Catalogue key={collection || category || 'all'} query={query} collection={collection} category={category} />
    </section>
  );
}
