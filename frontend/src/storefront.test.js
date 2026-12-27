import { section, selectProducts, salePriceBase } from './storefront';

const a = { name: 'Sneakers', category: 'Clothing', price: 99, ratings: 4, createdAt: '2026-03-01' };
const b = { name: 'Oak chair', category: 'Furniture', price: 500, ratings: 5, mrp: 650, createdAt: '2025-01-01' };
const c = { name: 'Analog watch', category: 'Accessories', price: 190, ratings: 3, mrp: 190 };
const products = [a, b, c];

test('recognises existing product categories without updating the catalogue', () => {
  expect([section(a), section(b), section(c)]).toEqual(['Footwear', 'Home & Living', 'Watches']);
  expect(selectProducts(products, { category: 'Footwear' })).toEqual([a]);
  expect(selectProducts(products, { query: 'living oak' })).toEqual([b]);
  expect(selectProducts(products, { category: 'Bags' })).toEqual([]);
});
test('handles prices and honest discounts', () => {
  expect(salePriceBase(a)).toBeNull();
  expect(salePriceBase(c)).toBeNull();
  expect(selectProducts(products, { collection: 'deals' })).toEqual([b]);
});
test('sorts using ratings and timestamps without mutating input', () => {
  expect(selectProducts(products, { collection: 'rated' })).toEqual([b, a, c]);
  expect(selectProducts([b, c, a], { collection: 'new' })).toEqual([a, b, c]);
  expect(products).toEqual([a, b, c]);
});
