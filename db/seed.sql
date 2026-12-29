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
