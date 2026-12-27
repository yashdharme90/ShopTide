import { createRecommender } from './recommender';

const product = (name, category, price, stock, ratings, numReviews) =>
  ({ name, category, price, stock, ratings, numReviews });
const headphones = product('Wireless Headphones', 'Electronics', 299.99, 3, 4.8, 40);
const chair = product('Oak Chair', 'Furniture', 150, 1, 4.2, 9);
const camera = product('DSLR Camera', 'Electronics', 1199.99, 8, 4.9, 25);
const shoe = product('White Sneakers', 'Clothing', 85, 5, 4.5, 90);
const sold = product('Sold-out Headphones', 'Electronics', 14, 0, 5, 300);
const recommend = createRecommender([headphones, chair, camera, shoe, sold]);

test.each([
  ['Something for listening to songs', [headphones]],
  ['I want to take pictures', [camera]],
  ['shoes for walking', [shoe]],
  ['something to sit on', [chair]],
  ['music under ₹500', [headphones]],
  ['headphones under ₹100', []],
  ['best electronics under 1k', [headphones]],
  ['top rated electronics', [camera, headphones]],
  ['between INR 100 and 300', [headphones, chair]],
  ['up to ₹150', [shoe, chair]],
  ['under ₹150', [shoe]],
  ['over ₹1,000', [camera]],
  ['for ₹100', [shoe]],
  ['cheapest first', [shoe, chair, headphones]],
  ['most popular', [shoe, headphones, camera]],
  ['laptop under ₹500', []],
])('matches %s', (query, expected) => expect(recommend(query).items).toEqual(expected));

test('learns from updated catalogues and supports an empty store', () => {
  const lamp = { ...product('Amber lamp', 'Lighting', 499, 1, 0, 0), description: 'Warm bedside light' };
  expect(createRecommender([lamp])('bedside light').items).toEqual([lamp]);
  expect(createRecommender([])('music').items).toEqual([]);
  expect(createRecommender([sold])('headphones').items).toEqual([]);
});
