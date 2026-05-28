-- ============================================
-- SAMPLE DATA FOR TESTING
-- ============================================
-- Run this after the main schema setup to populate your database with test data

-- Insert Categories
INSERT INTO categories (name, slug, description, image_url) VALUES
  ('Jewelry', 'jewelry', 'Handcrafted jewelry pieces including necklaces, earrings, and bracelets', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800'),
  ('Home Decor', 'home-decor', 'Artisan home decorations and functional art pieces', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800'),
  ('Ceramics', 'ceramics', 'Handmade pottery, bowls, mugs, and ceramic art', 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800'),
  ('Textiles', 'textiles', 'Woven, knitted, and sewn fabric art and accessories', 'https://images.unsplash.com/photo-1528459105426-b9548367069b?w=800'),
  ('Art', 'art', 'Original artwork, prints, and illustrations', 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800'),
  ('Woodwork', 'woodwork', 'Hand-carved wooden items and furniture', 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800');

-- Insert Products
INSERT INTO products (name, description, price, category_id, material, in_stock, stock_quantity, rating, review_count, image_url) VALUES
  -- Jewelry
  (
    'Handwoven Silver Necklace',
    'A beautiful handwoven necklace crafted from sterling silver. Each piece is unique and takes 3 days to complete.',
    89.99,
    (SELECT id FROM categories WHERE slug = 'jewelry'),
    'Sterling Silver',
    true,
    15,
    4.8,
    24,
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800'
  ),
  (
    'Ceramic Bead Earrings',
    'Lightweight ceramic beads hand-painted with traditional patterns. Nickel-free hooks.',
    34.99,
    (SELECT id FROM categories WHERE slug = 'jewelry'),
    'Ceramic',
    true,
    30,
    4.9,
    45,
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800'
  ),
  (
    'Leather Wrap Bracelet',
    'Genuine leather bracelet with brass accents. Adjustable size.',
    42.00,
    (SELECT id FROM categories WHERE slug = 'jewelry'),
    'Leather',
    true,
    20,
    4.7,
    18,
    'https://images.unsplash.com/photo-1611652022419-a9419f74343a?w=800'
  ),

  -- Home Decor
  (
    'Macrame Wall Hanging',
    'Large macrame wall art made from natural cotton rope. Perfect for bohemian interiors.',
    78.00,
    (SELECT id FROM categories WHERE slug = 'home-decor'),
    'Cotton',
    true,
    8,
    4.6,
    12,
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800'
  ),
  (
    'Hand-Poured Soy Candles Set',
    'Set of 3 hand-poured candles with essential oils. Includes lavender, eucalyptus, and vanilla scents.',
    45.00,
    (SELECT id FROM categories WHERE slug = 'home-decor'),
    'Soy Wax',
    true,
    50,
    4.9,
    67,
    'https://images.unsplash.com/photo-1602874801006-fb1a1e3b6e0d?w=800'
  ),
  (
    'Woven Rattan Basket',
    'Handwoven storage basket made from sustainable rattan. Perfect for organizing or as a planter.',
    56.00,
    (SELECT id FROM categories WHERE slug = 'home-decor'),
    'Rattan',
    true,
    12,
    4.8,
    31,
    'https://images.unsplash.com/photo-1558211583-803a0d2c00ca?w=800'
  ),

  -- Ceramics
  (
    'Ceramic Coffee Mug Set',
    'Set of 2 handthrown ceramic mugs with reactive glaze. Microwave and dishwasher safe.',
    52.00,
    (SELECT id FROM categories WHERE slug = 'ceramics'),
    'Stoneware',
    true,
    25,
    4.9,
    89,
    'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800'
  ),
  (
    'Artisan Serving Bowl',
    'Large ceramic serving bowl with hand-painted design. Food safe glazes.',
    68.00,
    (SELECT id FROM categories WHERE slug = 'ceramics'),
    'Ceramic',
    true,
    10,
    4.7,
    22,
    'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800'
  ),
  (
    'Hand-Painted Dinner Plates',
    'Set of 4 dinner plates with unique hand-painted patterns. No two are exactly alike.',
    125.00,
    (SELECT id FROM categories WHERE slug = 'ceramics'),
    'Porcelain',
    true,
    6,
    4.8,
    15,
    'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800'
  ),

  -- Textiles
  (
    'Handwoven Cotton Throw',
    'Soft cotton throw blanket woven on a traditional loom. Perfect for cozy evenings.',
    95.00,
    (SELECT id FROM categories WHERE slug = 'textiles'),
    'Cotton',
    true,
    15,
    4.9,
    43,
    'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800'
  ),
  (
    'Embroidered Linen Cushion',
    'Hand-embroidered cushion cover made from natural linen. Insert included.',
    48.00,
    (SELECT id FROM categories WHERE slug = 'textiles'),
    'Linen',
    true,
    20,
    4.6,
    28,
    'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800'
  ),
  (
    'Handknit Wool Scarf',
    'Chunky knit scarf made from 100% merino wool. Incredibly soft and warm.',
    72.00,
    (SELECT id FROM categories WHERE slug = 'textiles'),
    'Wool',
    true,
    18,
    4.9,
    51,
    'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800'
  ),

  -- Art
  (
    'Abstract Watercolor Print',
    'Limited edition print of original watercolor painting. Signed and numbered.',
    85.00,
    (SELECT id FROM categories WHERE slug = 'art'),
    'Paper',
    true,
    50,
    4.8,
    34,
    'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800'
  ),
  (
    'Hand-Lettered Quote Art',
    'Custom hand-lettered quote on premium paper. Frame not included.',
    45.00,
    (SELECT id FROM categories WHERE slug = 'art'),
    'Paper',
    true,
    30,
    4.7,
    19,
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800'
  ),

  -- Woodwork
  (
    'Carved Wooden Bowl',
    'Hand-carved wooden bowl from sustainable hardwood. Food safe oil finish.',
    92.00,
    (SELECT id FROM categories WHERE slug = 'woodwork'),
    'Walnut Wood',
    true,
    8,
    4.9,
    27,
    'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800'
  ),
  (
    'Wooden Cutting Board',
    'Large end-grain cutting board with juice groove. Made from maple and walnut.',
    115.00,
    (SELECT id FROM categories WHERE slug = 'woodwork'),
    'Maple & Walnut',
    true,
    12,
    4.9,
    62,
    'https://images.unsplash.com/photo-1565183928294-7d22f0445863?w=800'
  );

-- Insert Artisan Stories for some products
INSERT INTO artisan_stories (product_id, story, artisan_name, artisan_location, artisan_image_url)
VALUES
  (
    (SELECT id FROM products WHERE name = 'Handwoven Silver Necklace' LIMIT 1),
    'I learned silversmithing from my grandmother in a small village in Mexico. Each piece I create carries the traditions passed down through generations, combined with my own modern aesthetic. Working with silver allows me to create jewelry that is both timeless and contemporary.',
    'Maria Rodriguez',
    'Oaxaca, Mexico',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'
  ),
  (
    (SELECT id FROM products WHERE name = 'Ceramic Coffee Mug Set' LIMIT 1),
    'I have been working with clay for over 15 years. Each mug is thrown on my pottery wheel and carefully glazed to create unique reactive patterns. I fire my pieces in a gas kiln, which creates beautiful variations in color and texture that make each set truly one-of-a-kind.',
    'David Chen',
    'Portland, Oregon',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
  ),
  (
    (SELECT id FROM products WHERE name = 'Macrame Wall Hanging' LIMIT 1),
    'Macrame has been my passion for 8 years. I use only natural, unbleached cotton rope and traditional knotting techniques. Each piece takes approximately 12 hours to complete, and I find the meditative process of knotting incredibly fulfilling. My designs blend traditional patterns with modern minimalist aesthetics.',
    'Sarah Johnson',
    'Austin, Texas',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400'
  );

-- Insert Sample Reviews
INSERT INTO reviews (product_id, user_id, rating, comment) VALUES
  -- Note: You'll need to replace these user_ids with actual authenticated user IDs
  -- For now, we'll leave them as placeholders
  -- (
  --   (SELECT id FROM products WHERE name = 'Handwoven Silver Necklace' LIMIT 1),
  --   'user-id-here',
  --   5,
  --   'Absolutely stunning! The craftsmanship is incredible and it arrived beautifully packaged.'
  -- )
;

-- Insert Sample Testimonials
INSERT INTO testimonials (author_name, rating, comment, is_featured) VALUES
  ('Emily Watson', 5, 'I love supporting independent artisans through this marketplace. Every purchase feels special and the quality is always exceptional.', true),
  ('Michael Brown', 5, 'The attention to detail and customer service is outstanding. I have bought multiple items and each one has exceeded my expectations.', true),
  ('Jessica Lee', 5, 'Finding unique, handmade gifts has never been easier. The artisan stories make each purchase even more meaningful.', true),
  ('Robert Taylor', 5, 'Quality craftsmanship at fair prices. I appreciate knowing exactly who made each item I purchase.', true);

-- Update product ratings based on initial data
-- (This would normally be handled by the trigger, but we can set initial values)
UPDATE products SET rating = 4.8, review_count = 24 WHERE name = 'Handwoven Silver Necklace';
UPDATE products SET rating = 4.9, review_count = 45 WHERE name = 'Ceramic Bead Earrings';
UPDATE products SET rating = 4.9, review_count = 89 WHERE name = 'Ceramic Coffee Mug Set';
