/** Free-license photos from Pexels, each opened and checked to show this dish. A dish without a true match has none. */
const files = import.meta.glob<string>('./photos/*.webp', { eager: true, import: 'default', query: '?url' });

const stock: Record<string, [pexels: number, alt: string]> = {
  cheeseburgers: [14014041, 'A cheeseburger with two patties, lettuce and tomato, and potato wedges in front'],
  'beef-tacos': [6400028, 'Two ground beef tacos on a grey plate, with lime, tomatoes and avocado'],
  'beef-rice-bowl': [5774000, 'Browned beef and spinach over white rice in a stoneware bowl'],
  'burrito-bowls': [16123122, 'A bowl with chicken in red sauce, black beans, corn, tomatoes and avocado'],
  'curry-potstickers': [5409015, 'Dumplings in orange coconut curry with green vegetables'],
  'chicken-thighs': [15833952, 'Browned chicken thighs with crisp potato chunks and lettuce on a white plate'],
  shakshuka: [35672954, 'Shakshuka in a black skillet, with feta and chopped herbs'],
  'coconut-chicken-curry': [31653133, 'A bowl of red-orange coconut curry with pieces of chicken'],
  'beef-mushroom-ragu': [14930655, 'Pasta in a dark bowl with tomato meat sauce, Parmesan and herbs'],
  'garlic-shrimp': [8697539, 'Garlic shrimp with parsley in a small dark pan'],
  'crispy-salmon': [12318013, 'A seared salmon fillet with asparagus on a white plate'],
  carbonara: [29039084, 'Spaghetti carbonara in a blue striped bowl'],
  'steak-herb-butter': [6542787, 'A steak sliced across the grain, pink in the middle'],
  'short-ribs': [5638533, 'Braised beef in a glossy sauce over something creamy'],
  'roast-chicken': [6210955, 'A deep brown roast chicken with carrots'],
  'fried-rice': [24334865, 'Fried rice with carrots and scallions'],
  frittata: [4103221, 'A golden frittata in a black skillet'],
  'pantry-pasta': [5639994, 'Rigatoni in tomato sauce with basil'],
  'grain-bowl': [2741448, 'A grain bowl topped with sliced chicken'],
  'fridge-soup': [34389369, 'A white bowl of vegetable soup'],
  'coconut-lime-soup': [19992964, 'Orange coconut soup with cilantro, lime and a bowl of rice'],
};

export const photos: Record<string, { src: string; alt: string; url: string }> = Object.fromEntries(
  Object.entries(stock).map(([id, [n, alt]]) => [id, { src: files[`./photos/${id}.webp`], alt, url: `https://www.pexels.com/photo/${n}/` }]));
