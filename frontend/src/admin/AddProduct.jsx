import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', description: '', price: '', mrp: '', category: '', stock: ''
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!user || user.role !== 'admin') {
    navigate('/');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return alert('Please select an image');

    setLoading(true);
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('mrp', formData.mrp);
    data.append('category', formData.category);
    data.append('stock', formData.stock);
    data.append('image', image);

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { Authorization: `Bearer ${user.token}` },
        body: data
      });
      const responseData = await res.json();

      if (res.ok) {
        alert('Product created successfully with Cloudinary Image URL!');
        navigate('/shop');
      } else {
        alert(responseData.message || 'Error creating product');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '18px auto', background: 'white', padding: 'clamp(18px,4vw,40px)', borderRadius: '18px', border: '1px solid var(--line)' }}>
      <h2 style={{ color: 'var(--blue)', marginBottom: '20px' }}>Add New Product</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="text" placeholder="Product Name" required
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          style={inputStyle}
        />
        <textarea
          placeholder="Description" required rows="4"
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          style={inputStyle}
        />
        <input
          type="number" step="0.01" placeholder="Price" required
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          style={inputStyle}
        />
        <label>MRP (optional)
          <input type="number" min="0" step="0.01" placeholder="Original price" value={formData.mrp}
            onChange={e => setFormData({ ...formData, mrp: e.target.value })}
            style={{ ...inputStyle, width: '100%', marginTop: 6 }} />
          <small>Products with an MRP above the selling price appear in Deals.</small>
        </label>
        <input
          type="text" placeholder="Category" required
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          style={inputStyle}
        />
        <input
          type="number" placeholder="Stock Quantity" required
          onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          style={inputStyle}
        />

        <div style={{ padding: '15px', border: '1px dashed var(--blue)', borderRadius: '8px' }}>
          <label style={{ display: 'block', marginBottom: '10px', color: 'var(--muted)' }}>Upload Product Image (Cloudinary)</label>
          <input
            type="file" accept="image/*" required
            onChange={(e) => setImage(e.target.files[0])}
            style={{ color: 'var(--ink)', width: '100%' }}
          />
        </div>

        <button type="submit" disabled={loading} className="btn" style={{ marginTop: '10px' }}>
          {loading ? 'Uploading & Creating...' : 'Publish Product'}
        </button>
      </form>
    </div>
  );
};

const inputStyle = {
  padding: '12px',
  background: 'var(--dim)',
  border: '1px solid var(--line)',
  borderRadius: '6px',
  color: 'var(--ink)',
  fontSize: '15px',
  outlineColor: 'var(--blue)'
};

export default AddProduct;