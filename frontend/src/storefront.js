// The optional single-file preview supplies only sample merchandise. Normal builds use the API.
export const preview = Array.isArray(window.__SHOP_PREVIEW__);
export const categories = ['Electronics', 'Fashion', 'Home & Living', 'Footwear', 'Beauty', 'Watches', 'Bags', 'Sports'];
export const categoryMenu = [0, 3, 5, 6, 2, 7, 4, 1].map(index => categories[index]);
export const categoryUrl = name => '/shop?category=' + encodeURIComponent(name);
export const collections = {
  new: 'New arrivals',
  rated: 'Top rated',
  deals: 'Deals',
};

const keywords = [
  ['Watches', /\b(?:smart)?watch(es)?\b|timepiece/i],
  ['Footwear', /shoes?|sneakers?|footwear|boots?|sandals?|slippers?|trainers?|loafers?/i],
  ['Bags', /handbag|backpack|daypack|\bbags?\b|purse|luggage/i],
  ['Beauty', /beauty|skincare|skin care|cosmetic|serum|makeup|perfume|lipstick|shampoo/i],
  ['Sports', /sports?|fitness|yoga|football|basketball|cricket|soccer|athletic|gym/i],
  ['Home & Living', /\bhome\b|living|furniture|kitchen|decor|lamp|chair|sofa|bedding/i],
  ['Fashion', /fashion|apparel|clothing|clothes|shirt|hoodie|sweater|jacket|sunglasses|jeans|dresses|menswear|womenswear/i],
  ['Electronics', /electronics?|audio|tech|mobile|phone|computer|laptop|speaker|camera|gadget|earbuds/i],
];

export function section(product) {
  const category = product.category?.trim() || '';
  const label = categories.find(c => c.toLowerCase() === category.toLowerCase());
  if (label) return label;
  // Older listings store sneakers under Clothing and watches under Accessories.
  return keywords.find(([, pattern]) => pattern.test(product.name))?.[0]
    || keywords.find(([, pattern]) => pattern.test(category))?.[0] || category;
}
export function salePriceBase(product) {
  const original = Number(product.mrp ?? product.originalPrice ?? product.compareAtPrice);
  return Number.isFinite(original) && original > product.price ? original : null;
}
export function selectProducts(products, { collection, category, query = '' }) {
  const tokens = query.toLowerCase().trim().split(/\s+/);
  const visible = products.filter(product => {
    const group = section(product);
    if (category && group !== category) return false;
    if (collection === 'deals' && !salePriceBase(product)) return false;
    const text = [product.name, product.category, group, product.description].join(' ').toLowerCase();
    return tokens.every(word => text.includes(word));
  });
  if (collection === 'rated') {
    visible.sort((a, b) => (b.ratings || 0) - (a.ratings || 0) || (b.numReviews || 0) - (a.numReviews || 0));
  }
  if (collection === 'new') {
    const added = p => Date.parse(p.createdAt) || 0;
    visible.sort((a, b) => added(b) - added(a));
  }
  return visible;
}

export async function readProducts(signal, id) {
  if (preview) {
    return id ? window.__SHOP_PREVIEW__.find(p => p._id === id) : window.__SHOP_PREVIEW__;
  }
  const res = await fetch('/api/products' + (id ? '/' + encodeURIComponent(id) : ''), { signal });
  if (!res.ok) throw new Error('Catalogue unavailable');
  return res.json();
}
