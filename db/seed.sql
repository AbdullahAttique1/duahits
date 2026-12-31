-- Optional SAMPLE products for development. Run after schema.sql.
-- Names, prices and photos are placeholders: delete these rows before launch.
-- Removes the old trousers sample if you seeded it earlier.
DELETE FROM products WHERE slug = 'sample-dress-trousers';

INSERT INTO products (category_id, slug, name, price_pkr, image_url, is_new)
SELECT c.id, v.slug, v.name, v.price, CASE WHEN v.file LIKE 'https://%' THEN v.file ELSE 'https://kaamil.com.pk/cdn/shop/files/' || v.file END, TRUE
FROM (VALUES
  ('suits',    'sample-charcoal-suit',    'Charcoal Two-Piece Suit',  18500, 'SophisticatedPinstripeStudioPortrait.png?v=1790868107'),
  ('shirts',   'sample-white-shirt',      'White Formal Shirt',        3200, 'SkyBluePinstripes_NavyPleats.png?v=1794309757'),
  ('blazers',  'sample-evening-blazer',   'Black Evening Blazer',     11500, 'Branded-FreeBlackFormalwearArrangement.png?v=1797329581'),
  ('belts',    'sample-brown-belt',       'Brown Leather Belt',        1800, 'https://kaamil.com.pk/cdn/shop/files/05_brown_accessories_flatlay.png?v=1794308882&width=900'),
  ('suits',    'sample-wedding-suit',     'Ivory Wedding Suit',       24000, 'MonochromeGurkhaTailoringEditorial-3.png?v=1796915209'),
  ('blazers',  'sample-overcoat-blazer',  'Camel Overcoat Blazer',    14500, 'BrownPlaidTieFashionPortrait.png?v=1796661267')
) AS v(category, slug, name, price, file)
JOIN categories c ON c.slug = v.category
ON CONFLICT (slug) DO NOTHING;

UPDATE products SET sizes = CASE
  WHEN slug IN ('sample-white-shirt') THEN 'S,M,L,XL'
  WHEN slug = 'sample-brown-belt' THEN '32,34,36,38,40'
  ELSE '36,38,40,42,44,46' END
WHERE slug LIKE 'sample-%' AND sizes = '';
