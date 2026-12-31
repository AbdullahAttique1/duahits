-- Optional SAMPLE products for development. Run after schema.sql.
-- Names, prices and photos are placeholders: delete these rows before launch.
-- Removes the old trousers sample if you seeded it earlier.
DELETE FROM products WHERE slug = 'sample-dress-trousers';

INSERT INTO products (category_id, slug, name, price_pkr, image_url, is_new)
SELECT c.id, v.slug, v.name, v.price, v.file, TRUE
FROM (VALUES
  ('suits',    'sample-charcoal-suit',    'Charcoal Two-Piece Suit',  18500, 'https://kaamil.com.pk/cdn/shop/files/SophisticatedPinstripeStudioPortrait.png?v=1790868107&width=900'),
  ('shirts',   'sample-white-shirt',      'White Formal Shirt',        3200, 'https://kaamil.com.pk/cdn/shop/files/RelaxedStripedShirtMenswearPortrait.png?v=1790868275&width=900'),
  ('blazers',  'sample-evening-blazer',   'Black Evening Blazer',     11500, 'https://kaamil.com.pk/cdn/shop/files/Branded-FreeBlackFormalwearArrangement.png?v=1797329581&width=900'),
  ('belts',    'sample-brown-belt',       'Brown Leather Belt',        1800, 'https://kaamil.com.pk/cdn/shop/files/05_brown_accessories_flatlay.png?v=1794308882&width=900'),
  ('suits',    'sample-wedding-suit',     'Ivory Wedding Suit',       24000, 'https://kaamil.com.pk/cdn/shop/files/Contemplative_Evening_in_a_Luxury_Lobby.png?v=1785938907&width=900'),
  ('blazers',  'sample-overcoat-blazer',  'Camel Overcoat Blazer',    14500, 'https://kaamil.com.pk/cdn/shop/files/BrownPlaidTieFashionPortrait.png?v=1796661267&width=900')
) AS v(category, slug, name, price, file)
JOIN categories c ON c.slug = v.category
ON CONFLICT (slug) DO NOTHING;

-- Trousers and colour match looks, so checkout can find them. Not shown in new arrivals.
INSERT INTO products (category_id, slug, name, price_pkr, image_url, is_new)
SELECT c.id, v.slug, v.name, v.price, v.url, FALSE
FROM (VALUES
  ('trousers', 'sample-slim-fit-dress-trousers', 'Slim Fit Dress Trousers', 4500, 'https://kaamil.com.pk/cdn/shop/files/MonochromeGurkhaTailoringEditorial-3.png?v=1796915209&width=900'),
  ('suits', 'sample-fair-look-1', 'Fair Look 1', 16500, 'https://kaamil.com.pk/cdn/shop/files/KAAMIL_burgundy_04_full_outfit_1122x1402_473d4501-340a-4ac4-bf8b-dfb934e52c51.png?v=1792599994&width=900'),
  ('suits', 'sample-fair-look-2', 'Fair Look 2', 18500, 'https://kaamil.com.pk/cdn/shop/files/SkyBluePinstripes_NavyPleats.png?v=1794309757&width=900'),
  ('suits', 'sample-fair-look-3', 'Fair Look 3', 20500, 'https://kaamil.com.pk/cdn/shop/files/KAAMIL_burgundy_03_shirt_1122x1402_eb3e2541-62a9-4714-bd08-5d1a30ab7584.png?v=1792599994&width=900'),
  ('suits', 'sample-navy-two-piece', 'Navy Two-Piece', 22500, '/images/hero-studio.jpg'),
  ('suits', 'sample-wheatish-look-2', 'Wheatish Look 2', 16500, 'https://kaamil.com.pk/cdn/shop/files/KAAMILBlueShirtandSteelTrousersEnsemble.png?v=1794308644&width=900'),
  ('suits', 'sample-wheatish-look-3', 'Wheatish Look 3', 18500, 'https://kaamil.com.pk/cdn/shop/files/light-grey-matte-henley-standing.png?v=1797936687&width=900'),
  ('suits', 'sample-navy-three-piece', 'Navy Three-Piece', 20500, '/images/hero-lounge.jpg'),
  ('suits', 'sample-tan-look-2', 'Tan Look 2', 22500, 'https://kaamil.com.pk/cdn/shop/files/Black_image1.png?v=1786840139&width=900'),
  ('suits', 'sample-tan-look-3', 'Tan Look 3', 16500, 'https://kaamil.com.pk/cdn/shop/files/ModernStreet-LuxeEditorialPortrait.png?v=1792599295&width=900'),
  ('suits', 'sample-charcoal-three-piece', 'Charcoal Three-Piece', 18500, '/images/hero-office.jpg'),
  ('suits', 'sample-deep-look-2', 'Deep Look 2', 20500, 'https://kaamil.com.pk/cdn/shop/files/new_brown1.png?v=1790369916&width=900'),
  ('suits', 'sample-deep-look-3', 'Deep Look 3', 22500, 'https://kaamil.com.pk/cdn/shop/files/LuxuryCreamCable-KnitPortrait.png?v=1796659265&width=900')
) AS v(category, slug, name, price, url)
JOIN categories c ON c.slug = v.category
ON CONFLICT (slug) DO NOTHING;
