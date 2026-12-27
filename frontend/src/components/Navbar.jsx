import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AuthContext } from '../context/AuthContext';
import { useShopping } from '../context/ShoppingContext';
import { categoryMenu, categoryUrl, collections, preview } from '../storefront';
import Brand from './Brand';
import Icon from './Icon';
import '../styles/navbar.css';

function PinEditor({ close }) {
  const { pin, savePin } = useShopping();
  const [value, setValue] = useState(pin);
  const [error, setError] = useState(false);
  const input = useRef(null);
  useEffect(() => { input.current.focus(); }, []);

  function submit(e) {
    e.preventDefault();
    if (!/^[1-9][0-9]{5}$/.test(value)) {
      setError(true);
      return;
    }
    savePin(value);
    close();
  }

  return (
    <form className="dropdown pin-editor" onSubmit={submit} id="delivery-panel">
      <label htmlFor="pin-entry">Set delivery PIN</label>
      <p>Save a 6-digit Indian PIN on this device for checkout.</p>
      <input ref={input} value={value} id="pin-entry" inputMode="numeric" maxLength={6}
        placeholder="Enter PIN code" autoComplete="postal-code" aria-invalid={error}
        onChange={e => { setError(false); setValue(e.target.value.replace(/\D/g, '')); }} />
      {error && <p role="alert">Enter six digits, starting with 1–9.</p>}
      <div>
        <button className="btn" type="submit">Save PIN</button>
        {pin && <button className="text-link" type="button" onClick={() => { savePin(''); close(); }}>Remove</button>}
      </div>
    </form>
  );
}

export default function Navbar({ openAssistant }) {
  const { user, logout } = useContext(AuthContext);
  const { wishlist, pin } = useShopping();
  const count = useSelector(state => state.cart.cartItems.length);
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const [draft, setDraft] = useState('');
  const [narrow, setNarrow] = useState(() => window.innerWidth < 385);
  useEffect(() => {
    const resize = () => setNarrow(window.innerWidth < 385);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  const [panel, setPanel] = useState('');
  const header = useRef(null);
  const opener = useRef(null);
  const shopping = location.pathname === '/shop';
  const activeCategory = shopping && params.get('category');
  const query = shopping ? params.get('q') || '' : draft;

  function dismiss(restore) {
    setPanel('');
    if (restore) opener.current?.focus();
  }
  function toggle(name, event) {
    opener.current = event.currentTarget;
    setPanel(current => current === name ? '' : name);
  }
  useEffect(() => {
    setPanel('');
    setDraft('');
    window.scrollTo(0, 0);
  }, [location.pathname, location.search]);
  useEffect(() => {
    if (!panel) return undefined;
    const outside = e => {
      if (!header.current?.querySelector('[data-open="true"]')?.contains(e.target)) setPanel('');
    };
    const key = e => { if (e.key === 'Escape') dismiss(true); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', key);
    };
  }, [panel]);

  function update(value) {
    if (!shopping) return setDraft(value);
    const next = new URLSearchParams(params);
    if (value) next.set('q', value);
    else next.delete('q');
    setParams(next, { replace: true });
  }
  function submit(event) {
    event.preventDefault();
    if (shopping) return update(query.trim());
    navigate(query.trim() ? '/shop?q=' + encodeURIComponent(query.trim()) : '/shop');
  }
  const current = target => {
    const url = location.pathname + location.search;
    if (target === '/shop') return shopping && !activeCategory && !params.get('collection');
    return url === target || (shopping && target === '/shop?collection=' + params.get('collection'));
  };
  const navItem = (path, label, deals = false) => (
    <Link key={path} to={path} aria-current={current(path) ? 'page' : undefined}
      className={deals ? 'deals-link' : ''}>
      {deals && <Icon name="tag" size={18} />}{label}
    </Link>
  );
  return (
    <header className="site-header" ref={header}>
      <div className="wrap header-inner">
        <Brand />
        <form role="search" className="site-search" onSubmit={submit}>
          <button aria-label="Search shop"><Icon name="search" size={20} /></button>
          <input type="search" aria-label="Search products" placeholder={narrow ? 'Search products and categories' : 'Search for products, categories and more'}
            value={query} onChange={e => update(e.target.value)} />
        </form>
        <div className="account">
          <button className="ai-link" onClick={openAssistant} aria-label="Ask Tide AI">
            <Icon name="twinkle" size={19} /><span>Ask Tide AI</span>
          </button>
          <span className="nav-divider" />
          <Link className="nav-icon" aria-label={'Wishlist (' + wishlist.length + ')'} to="/wishlist">
            <Icon name="heart" size={24} />{wishlist.length > 0 && <b>{wishlist.length}</b>}
          </Link>
          <Link to="/cart" className="nav-icon cart-link" aria-label={'Cart (' + count + ')'}>
            <Icon name="cart" size={25} /><b>{count}</b>
          </Link>
          <div className="popover-anchor" data-open={panel === 'account'}>
            <button className="user-menu" aria-label="Account menu" aria-expanded={panel === 'account'}
              aria-controls="account-panel" onClick={e => toggle('account', e)}>
              <span><Icon name="user" size={20} /></span><Icon name="down" size={13} />
            </button>
            {panel === 'account' && (
              <div id="account-panel" className="dropdown account-panel" onClick={() => dismiss(false)}>
                <strong>{user ? user.name : 'Guest preview'}</strong>
                {user ? <Link to="/profile">My profile &amp; orders</Link> : <Link to="/demo-orders">Demo orders</Link>}
                <Link to="/wishlist">Wishlist</Link>
                <Link to="/about">About ShopTide</Link>
                {user?.role === 'admin' && <Link to="/admin">Admin dashboard</Link>}
                {user ? <button className="account-action" onClick={() => { logout(); navigate('/login'); }}>Log out</button>
                  : !preview && <div className="account-actions"><Link to="/login">Login</Link><Link to="/register">Register</Link></div>}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="nav-border">
        <div className="wrap nav-row">
          <div className="popover-anchor" data-open={panel === 'categories'}>
            <button className="categories-btn" onClick={e => toggle('categories', e)}
              aria-expanded={panel === 'categories'} aria-controls="category-panel">
              <Icon name="grid" size={18} /> All categories <Icon name="down" size={14} />
            </button>
            {panel === 'categories' &&
              <nav className="dropdown category-panel" id="category-panel" aria-label="Product categories"
                onClick={() => dismiss(false)}>
                <Link to="/shop">All products</Link>
                {categoryMenu.map(name => <Link to={categoryUrl(name)} key={name}
                  aria-current={activeCategory === name ? 'page' : undefined}>
                  {name}<Icon name="chevron" size={15} />
                </Link>)}
              </nav>}
          </div>
          <span className="nav-divider" />
          <nav className="nav-links" aria-label="Main navigation">
            {navItem('/', 'Home')}
            {navItem('/shop', 'Shop all')}
            {Object.entries(collections).map(([key, label]) => navItem('/shop?collection=' + key, label, key === 'deals'))}
          </nav>
          <div className="popover-anchor delivery" data-open={panel === 'delivery'}>
            <button aria-expanded={panel === 'delivery'} aria-controls="delivery-panel" onClick={e => toggle('delivery', e)}>
              <Icon name="pin" size={18} />{pin ? 'Deliver to ' + pin : 'Set delivery PIN'}<Icon name="down" size={13} />
            </button>
            {panel === 'delivery' && <PinEditor close={() => dismiss(true)} />}
          </div>
        </div>
      </div>
    </header>
  );
}
