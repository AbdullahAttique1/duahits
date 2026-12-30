-- Optional SAMPLE products for development. Run after schema.sql.
-- Names, prices and photos are placeholders: delete these rows before launch.
-- Removes the old trousers sample if you seeded it earlier.
DELETE FROM products WHERE slug = 'sample-dress-trousers';

INSERT INTO products (category_id, slug, name, price_pkr, image_url, is_new)
SELECT c.id, v.slug, v.name, v.price, CASE WHEN v.file LIKE 'https://%' THEN v.file ELSE 'https://cdn.moss.co.uk/1/cms/' || v.file END, TRUE
FROM (VALUES
  ('suits',    'sample-charcoal-suit',    'Charcoal Two-Piece Suit',  18500, '1cdcb0d3_suit_mobile.jpg'),
  ('shirts',   'sample-white-shirt',      'White Formal Shirt',        3200, '14805648_shirt_mobile.jpg'),
  ('blazers',  'sample-evening-blazer',   'Black Evening Blazer',     11500, 'f7214d03_partywear_mobile.jpg'),
  ('belts',    'sample-brown-belt',       'Brown Leather Belt',        1800, 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=900&q=75&auto=format'),
  ('suits',    'sample-wedding-suit',     'Ivory Wedding Suit',       24000, '32c982b5_wedding_mobile.jpg'),
  ('blazers',  'sample-overcoat-blazer',  'Camel Overcoat Blazer',    14500, '8225d5a7_coats_mobile.jpg')
) AS v(category, slug, name, price, file)
JOIN categories c ON c.slug = v.category
ON CONFLICT (slug) DO NOTHING;

-- Trousers and colour match looks, so checkout can find them. Not shown in new arrivals.
INSERT INTO products (category_id, slug, name, price_pkr, image_url, is_new)
SELECT c.id, v.slug, v.name, v.price, v.url, FALSE
FROM (VALUES
  ('trousers', 'sample-slim-fit-dress-trousers', 'Slim Fit Dress Trousers', 4500, 'https://cdn.moss.co.uk/1/cms/b530f874_knit_mobile.jpg'),
  ('suits', 'sample-fair-look-1', 'Fair Look 1', 16500, 'https://i.pinimg.com/736x/95/3b/a8/953ba89af3d8d43de46509c5415d77b9.jpg'),
  ('suits', 'sample-fair-look-2', 'Fair Look 2', 18500, 'https://i.pinimg.com/736x/a7/14/c3/a714c3eb0688bef4bf7c59f63a1623fe.jpg'),
  ('suits', 'sample-fair-look-3', 'Fair Look 3', 20500, 'https://i.pinimg.com/736x/20/ce/77/20ce77c9fc8cb175f7d8e49e61181284.jpg'),
  ('suits', 'sample-navy-two-piece', 'Navy Two-Piece', 22500, '/images/hero-studio.jpg'),
  ('suits', 'sample-wheatish-look-2', 'Wheatish Look 2', 16500, 'https://i.pinimg.com/736x/10/69/cb/1069cb1ad741c9ed7c36a56df0fedb9c.jpg'),
  ('suits', 'sample-wheatish-look-3', 'Wheatish Look 3', 18500, 'https://i.pinimg.com/736x/39/bc/05/39bc0559fb7fa558d9493424d9ed30a4.jpg'),
  ('suits', 'sample-navy-three-piece', 'Navy Three-Piece', 20500, '/images/hero-lounge.jpg'),
  ('suits', 'sample-tan-look-2', 'Tan Look 2', 22500, 'https://i.pinimg.com/1200x/e4/14/84/e41484243865772e0189918810aa0446.jpg'),
  ('suits', 'sample-tan-look-3', 'Tan Look 3', 16500, 'https://i.pinimg.com/1200x/5e/f7/d5/5ef7d589449dbac43cea74e62696c5c9.jpg'),
  ('suits', 'sample-charcoal-three-piece', 'Charcoal Three-Piece', 18500, '/images/hero-office.jpg'),
  ('suits', 'sample-deep-look-2', 'Deep Look 2', 20500, 'https://i.pinimg.com/736x/e6/7f/3d/e67f3dbcddb56c198f325ee7e4f721c9.jpg'),
  ('suits', 'sample-deep-look-3', 'Deep Look 3', 22500, 'https://i.pinimg.com/736x/43/2a/a2/432aa26780285ade5072c72bf4cebc13.jpg')
) AS v(category, slug, name, price, url)
JOIN categories c ON c.slug = v.category
ON CONFLICT (slug) DO NOTHING;
