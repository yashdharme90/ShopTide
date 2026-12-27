import React, { useState } from 'react';
import samplePhotos from '../assets/samples.webp';
import Icon from './Icon';

const samples = [
  '1505740420928-5e560c06d30e', '1505843490538-5133c6c7d0e1',
  '1516035069371-29a1b244cc32', '1542291026-7eec264c27ff',
];

export default function ProductImage({ product, className = '' }) {
  const [failed, setFailed] = useState(null);
  const { imageUrl, name } = product;
  const position = samples.findIndex(id => imageUrl?.split('?')[0] === 'https://images.unsplash.com/photo-' + id);
  const classes = 'product-photo ' + className;
  if (imageUrl === 'sample:beauty' || imageUrl === 'sample:sports') {
    return <span className={classes + ' category-tile ' + (imageUrl === 'sample:beauty' ? 'tile-4' : 'tile-7')} role="img" aria-label={name} />;
  }
  if (position >= 0) {
    return (
      <span className={classes} role="img" aria-label={name}
        style={{
          backgroundImage: 'url(' + samplePhotos + ')',
          backgroundPosition: (position % 2 ? '99.5%' : '0.5%') + ' ' + (position > 1 ? '99.5%' : '0.5%')
        }} />
    );
  }
  if (!imageUrl || imageUrl === failed) {
    return <span className={classes} role="img" aria-label={name}><Icon name="bag" size={32} /></span>;
  }
  return <img className={classes} src={imageUrl} alt={name} loading="lazy" onError={() => setFailed(imageUrl)} />;
}
