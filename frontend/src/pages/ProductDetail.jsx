import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import ProductImage from '../components/ProductImage';
import SaveButton from '../components/SaveButton';
import { readProducts, salePriceBase } from '../storefront';
import Icon from '../components/Icon';
import { money } from '../components/ProductCard';
import '../styles/product.css';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const request = new AbortController();
    setLoading(true);
    setAdded(false);
    async function fetchProduct() {
      try {
        setProduct(await readProducts(request.signal, id));
      } catch (error) {
        if (!request.signal.aborted) setProduct(null);
      } finally {
        if (!request.signal.aborted) setLoading(false);
      }
    }
    fetchProduct();
    return () => request.abort();
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      qty: 1
    }));
    setAdded(true);
  };

  if (loading) return <p className="notice">Loading product…</p>;
  if (!product) return <p className="notice">Product unavailable. <Link to="/shop" className="text-link">Back to shop</Link></p>;

  return (
    <div className="product-detail-wrapper">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.category} / {product.name}
      </nav>
      <div className="product-detail">
        <ProductImage product={product} />
        <div className="detail-info">
          {product.ratings > 0 && <span className="rating"><Icon name="star" size={16} />
            {product.ratings.toFixed(1)} ({product.numReviews} reviews)</span>}
          <h1>{product.name}</h1>
          <p className="detail-price">{money(product.price)} {salePriceBase(product) && <del>{money(salePriceBase(product))}</del>}</p>
          <p>{product.description}</p>
          <p className={'availability' + (product.stock > 0 ? '' : ' sold')}>
            {product.stock > 0 ? 'In stock · ' + product.stock + ' available' : 'Temporarily out of stock'}
          </p>
          <button onClick={handleAddToCart} className="btn">
            <Icon name={added ? 'check' : 'bag'} />{added ? 'Added to cart' : 'Add to cart'}
          </button>
          <SaveButton product={product} detail />
          {added && <Link className="text-link" to="/cart">View cart <Icon name="arrow" size={17} /></Link>}
        </div>
      </div>
    </div>
  );
}
