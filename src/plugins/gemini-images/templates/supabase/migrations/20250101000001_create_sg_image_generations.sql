-- Create fb-image-generation storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('fb-image-generation', 'fb-image-generation', true);

-- Create fb_image_generations table
CREATE TABLE IF NOT EXISTS fb_image_generations (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  prompt TEXT NOT NULL,
  generation_mode TEXT CHECK (generation_mode IN ('text2image', 'image2image', 'style_transfer', 'image_fusion', 'universal_tool')) NOT NULL,
  tool_name TEXT,
  provider TEXT,
  model_name TEXT,
  is_liked BOOLEAN DEFAULT FALSE,
  visibility TEXT CHECK (visibility IN ('private', 'community', 'public')) DEFAULT 'private',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_user_id ON fb_image_generations(user_id);
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_created_at ON fb_image_generations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_visibility ON fb_image_generations(visibility);
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_mode ON fb_image_generations(generation_mode);
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_tool ON fb_image_generations(tool_name);
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_provider ON fb_image_generations(provider);
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_model ON fb_image_generations(model_name);

-- Enable RLS
ALTER TABLE fb_image_generations ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "select_fb_image_generations" ON fb_image_generations
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "insert_fb_image_generations" ON fb_image_generations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "update_fb_image_generations" ON fb_image_generations
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "delete_fb_image_generations" ON fb_image_generations
  FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "select_public_fb_image_generations" ON fb_image_generations
  FOR SELECT USING (visibility = 'public');

CREATE POLICY "select_community_fb_image_generations" ON fb_image_generations
  FOR SELECT USING (visibility = 'community' AND auth.role() = 'authenticated');

-- Storage policies
CREATE POLICY "insert_fb_storage_objects" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'fb-image-generation' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "select_fb_storage_objects" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'fb-image-generation' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "delete_fb_storage_objects" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'fb-image-generation' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "select_public_fb_storage_objects" ON storage.objects
  FOR SELECT USING (bucket_id = 'fb-image-generation');
