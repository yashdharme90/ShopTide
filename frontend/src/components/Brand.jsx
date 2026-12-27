import React from 'react';
import { Link } from 'react-router-dom';

export default function Brand() {
  return (
    <Link to="/" className="brand" aria-label="ShopTide home">
      <img src="/ShopTideLogo.svg" width="42" height="45" alt="" />
      <span>Shop<span className="tide">Tide</span><small>Your everyday marketplace.</small></span>
    </Link>
  );
}
