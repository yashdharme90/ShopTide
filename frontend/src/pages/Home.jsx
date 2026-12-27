import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Catalogue from '../components/Catalogue';
import Icon from '../components/Icon';
import { categories, categoryUrl } from '../storefront';
import shoes from '../assets/shoe.webp';
import audio from '../assets/audio.webp';
import top from '../assets/picks.webp';

const slides = [
  {
    image: shoes, label: 'New arrivals', title: 'Fresh looks.', accent: 'Just in.',
    line: 'Explore the latest additions to ShopTide.', action: 'Shop new arrivals', to: '/shop?collection=new'
  },
  {
    image: audio, label: 'Everyday essentials', title: 'Everyday finds.', accent: 'Made for you.',
    line: 'Explore tech, fashion and home essentials.', action: 'Shop all', to: '/shop'
  },
  {
    image: top, label: 'The top picks', title: 'Highly rated.', accent: 'Easy to love.',
    line: 'Explore the collection by customer rating.', action: 'Shop top rated', to: '/shop?collection=rated'
  },
];

function Carousel() {
  const [index, setIndex] = useState(2);
  const start = useRef(null);
  const current = slides[index];
  const move = delta => setIndex(old => (old + slides.length + delta) % slides.length);
  return (
    <section className={'showcase slide-' + index} aria-roledescription="carousel" aria-label="Featured collections"
      onKeyDown={e => {
        if (e.key === 'ArrowRight') move(1);
        if (e.key === 'ArrowLeft') move(-1);
      }}
      onTouchStart={e => { start.current = e.touches[0]; }}
      onTouchEnd={e => {
        if (!start.current) return;
        const horizontal = e.changedTouches[0].clientX - start.current.clientX;
        const vertical = e.changedTouches[0].clientY - start.current.clientY;
        if (Math.abs(horizontal) > Math.max(40, Math.abs(vertical))) move(horizontal < 0 ? 1 : -1);
        start.current = null;
      }}>
      <div className="showcase-photo" style={{ backgroundImage: 'url(' + current.image + ')' }} />
      <div className="showcase-copy" aria-live="polite" aria-atomic="true">
        <span className="slide-tag"><Icon name="twinkle" size={16} />{current.label}</span>
        <h1>{current.title}<br /><em>{current.accent}</em></h1>
        <p>{current.line}</p>
        <Link to={current.to} className="btn">{current.action}<Icon name="arrow" /></Link>
      </div>
      <div className="slide-dots">
        {slides.map((slide, i) => <button type="button" key={slide.label} aria-pressed={index === i}
          aria-label={'Show ' + slide.label} onClick={() => setIndex(i)} />)}
      </div>
      <div className="slide-arrows">
        <button type="button" aria-label="Previous slide" onClick={() => move(-1)}><Icon name="left" size={18} /></button>
        <button type="button" aria-label="Next slide" onClick={() => move(1)}><Icon name="chevron" size={18} /></button>
      </div>
    </section>
  );
}

function Heading({ children }) {
  return <div className="section-head">
    <h2>{children}</h2>
    <Link to="/shop" className="text-link">View all <Icon name="arrow" size={18} /></Link>
  </div>;
}

export default function Home() {
  return (
    <div className="marketplace">
      <Carousel />
      <section>
        <Heading>Shop by category</Heading>
        <div className="category-grid">
          {categories.map((category, i) => (
            <Link to={categoryUrl(category)} key={category}>
              <span className={'category-tile tile-' + i} />{category}
            </Link>
          ))}
        </div>
      </section>
      <section>
        <Heading>Featured products</Heading>
        <Catalogue featured />
      </section>
    </div>
  );
}
