const examples = [
  ['headphones earphones headset earbuds speaker audio music',
    'music listening listen songs sound noise cancelling cancellation audio calls podcast podcasts commute quiet headphones earphones earbuds headset'],
  ['camera dslr lens photography photo',
    'photography photographer photos photo picture pictures capture shoots shooting videos vlogging vlog portraits memories dslr camera lens'],
  ['sneaker shoe footwear trainer',
    'walking walk footwear shoes sneakers trainers feet running jogging runs jog run sneaker shoe gym workout'],
  ['chair furniture seating sofa',
    'sit sitting seating lounge chair chairs furniture relaxing reading living room sofa apartment furnishing'],
  ['clothing fashion apparel outfit',
    'fashion clothes clothing shirt dress apparel outfit wardrobe wear style casual outfits dressing'],
  ['electronics tech gadget',
    'gadgets tech technology electronic electronics gadget devices digital'],
];

function terms(text) {
  return (text.toLowerCase().match(/[a-z0-9\u0080-\uffff]+/g) || [])
    .map(word => word.length > 3 && !word.endsWith('ss') ? word.replace(/s$/, '') : word);
}

const vocabulary = new Set();
const model = examples.map(([related, text]) => {
  const words = terms(text);
  const counts = new Map();
  for (const word of words) {
    vocabulary.add(word);
    counts.set(word, (counts.get(word) || 0) + 1);
  }
  return { counts, size: words.length, related: terms(related) };
});

function predict(words) {
  const known = words.filter(term => vocabulary.has(term));
  if (!known.length) return [];
  const scores = model.map(({ counts, size, related }) => {
    const score = known.reduce((sum, term) =>
      sum + Math.log(((counts.get(term) || 0) + 0.1) / (size + vocabulary.size * 0.1)), 0);
    return { score, related };
  }).sort((a, b) => b.score - a.score);
  const probability = 1 / scores.reduce((s, item) => s + Math.exp(item.score - scores[0].score), 0);
  return probability > 0.55 ? scores[0].related : [];
}

const stop = new Set(terms(
  'a an the and of is are or in on to me i my need want would like please can you what which do have ' +
  'could should get looking for something show some any find recommend recommendation suggest suggestion ' +
  'product pick thing item your all buy shop shopping best good amazing great top high highest rated rating ' +
  'star reviewed popular most favorite cheapest cheap affordable lowest first low price priced expensive inexpensive ' +
  'budget cost gift idea in stock available just only with around from that this under up below within less than ' +
  'at max maximum most above over more least minimum between around about upto rs inr rupee ₹ k perfect help ' +
  'give see option shoptide deal per by and also new sort order value money someone'
));

function parseRequest(input) {
  const currency = /₹|\b(?:rs\.?|inr|rupees?)\b/i.test(input);
  const text = input.toLowerCase().replace(/(\d),(?=\d)/g, '$1')
    .replace(/₹|\b(?:inr|rs\.?)\s*/g, ' ')
    .replace(/(\d+(?:\.\d+)?)\s*k\b/g, (_, amount) => String(Number(amount) * 1000))
    .replace(/\s+/g, ' ').trim();
  let min = 0;
  let max = Infinity;
  const range = text.match(/(?:between |from )?(\d+(?:\.\d+)?)\s*(?:and|to|[-–])\s*(\d+(?:\.\d+)?)/);
  const upper = text.match(/\b(under|below|less than|up to|upto|within|budget(?: of| is)?|max(?:imum)?|at most|for|around|about)\s*(\d+(?:\.\d+)?)/);
  const lower = text.match(/\b(above|over|more than|at least|minimum)\s*(\d+(?:\.\d+)?)/);
  if (range) {
    min = Number(range[1]);
    max = Number(range[2]);
  } else {
    if (upper) max = Number(upper[2]);
    else if (!lower && currency) {
      const amount = text.match(/\b\d+(?:\.\d+)?\b/);
      if (amount) max = Number(amount[0]);
    }
    if (lower) min = Number(lower[2]);
  }
  const order = /\b(affordable|cheap|cheapest|lowest|low price|inexpensive)\b/.test(text) ? 'price'
    : /\b(popular|most reviewed)\b/.test(text) ? 'popular'
      : /\b(top|rating|rated|best|highest)\b/.test(text) ? 'rating' : 'relevance';
  const words = terms(text.replace(/\b\d+(?:\.\d+)?\b/g, ' '))
    .filter(word => !stop.has(word));
  return {
    words, min, max, order,
    exclusiveMax: !range && ['under', 'below', 'less than'].includes(upper?.[1]),
    exclusiveMin: !range && ['above', 'over', 'more than'].includes(lower?.[1]),
  };
}

function addTerms(vector, words, weight) {
  for (const term of words) vector.set(term, (vector.get(term) || 0) + weight);
}

// Fit weighted TF-IDF vectors using the catalogue itself as the document corpus.
export function createRecommender(products) {
  const frequency = new Map();
  const inventory = products.filter(p => p.stock > 0 && Number.isFinite(p.price));
  const documents = inventory.map(product => {
    const vector = new Map();
    addTerms(vector, terms(product.name), 4);
    addTerms(vector, terms(product.category), 3);
    addTerms(vector, terms(product.description || '').filter(t => !stop.has(t)), 1);
    for (const term of vector.keys()) frequency.set(term, (frequency.get(term) || 0) + 1);
    return { product, vector };
  });

  function normalize(vector) {
    let squared = 0;
    for (const [term, weight] of vector) {
      const idf = 1 + Math.log((1 + inventory.length) / (1 + (frequency.get(term) || 0)));
      const value = weight * idf;
      squared += value ** 2;
      vector.set(term, value);
    }
    const length = Math.sqrt(squared) || 1;
    for (const [term, value] of vector) vector.set(term, value / length);
    return vector;
  }
  documents.forEach(doc => normalize(doc.vector));

  return function recommend(input) {
    const request = parseRequest(input);
    const { words, min, max, exclusiveMin, exclusiveMax, order } = request;
    const query = new Map();
    addTerms(query, words, 1);
    const expansion = predict(words);
    // Keep literal matches precise. Broaden the vocabulary for use cases like
    // "taking pictures" when the catalogue says "camera" instead.
    const exact = words.some(word => frequency.has(word) && vocabulary.has(word));
    if (!exact) addTerms(query, expansion, 0.55);
    normalize(query);
    const ranked = [];
    for (const { product, vector } of documents) {
      if (exclusiveMin ? product.price <= min : product.price < min) continue;
      if (exclusiveMax ? product.price >= max : product.price > max) continue;
      let similarity = 0;
      for (const [term, weight] of query) similarity += (vector.get(term) || 0) * weight;
      if (words.length && !similarity) continue;
      const score = similarity + (product.ratings || 0) * 0.012 + Math.log1p(product.numReviews || 0) * 0.004;
      ranked.push({ product, score });
    }
    ranked.sort((a, b) => {
      const first = a.product, second = b.product;
      if (order === 'price') return first.price - second.price || b.score - a.score;
      if (order === 'popular') return (second.numReviews || 0) - (first.numReviews || 0) || b.score - a.score;
      if (order === 'rating') return (second.ratings || 0) - (first.ratings || 0) || b.score - a.score;
      return b.score - a.score;
    });
    return { order, items: ranked.slice(0, 3).map(result => result.product) };
  };
}
