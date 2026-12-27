import React from 'react';
import { Link } from 'react-router-dom';
import Brand from './Brand';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Brand />
        <nav aria-label="Footer">
          <Link to="/about">About us</Link>
          <Link to="/return">Return policy</Link>
          <Link to="/disclaimer">Disclaimer</Link>
        </nav>
        <p>© {new Date().getFullYear()} ShopTide &nbsp;·&nbsp; Made with <span>♥</span> by Yash</p>
      </div>
    </footer>
  );
}
