-- ============================================
-- SUPABASE STORAGE BUCKETS CONFIGURATION
-- ============================================
-- Run this SQL in your Supabase SQL Editor to set up storage buckets

-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage bucket for artisan profile images
INSERT INTO storage.buckets (id, name, public)
VALUES ('artisan-images', 'artisan-images', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage bucket for category images
INSERT INTO storage.buckets (id, name, public)
VALUES ('category-images', 'category-images', true)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- STORAGE POLICIES
-- ============================================

-- Product Images: Anyone can view, authenticated users can upload
CREATE POLICY "Product images are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-images');

CREATE POLICY "Authenticated users can upload product images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'product-images' 
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Authenticated users can update product images"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'product-images' 
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Authenticated users can delete product images"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'product-images' 
  AND auth.role() = 'authenticated'
);

-- Artisan Images: Anyone can view, authenticated users can upload
CREATE POLICY "Artisan images are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'artisan-images');

CREATE POLICY "Authenticated users can upload artisan images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'artisan-images' 
  AND auth.role() = 'authenticated'
);

-- Category Images: Anyone can view, authenticated users can upload
CREATE POLICY "Category images are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'category-images');

CREATE POLICY "Authenticated users can upload category images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'category-images' 
  AND auth.role() = 'authenticated'
);
