-- Create gemini-image-generation storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('gemini-image-generation', 'gemini-image-generation', true);

-- Create gemini_image_generations table
CREATE TABLE IF NOT EXISTS gemini_image_generations (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  prompt TEXT NOT NULL,
  generation_mode TEXT CHECK (generation_mode IN ('text2image', 'image2image', 'style_transfer', 'image_fusion', 'universal_tool')) NOT NULL,
  tool_name TEXT,
  is_liked BOOLEAN DEFAULT FALSE,
  visibility TEXT CHECK (visibility IN ('private', 'community', 'public')) DEFAULT 'private',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_gemini_image_generations_user_id ON gemini_image_generations(user_id);
CREATE INDEX IF NOT EXISTS idx_gemini_image_generations_created_at ON gemini_image_generations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_gemini_image_generations_visibility ON gemini_image_generations(visibility);
CREATE INDEX IF NOT EXISTS idx_gemini_image_generations_mode ON gemini_image_generations(generation_mode);
CREATE INDEX IF NOT EXISTS idx_gemini_image_generations_tool ON gemini_image_generations(tool_name);

-- Enable RLS
ALTER TABLE gemini_image_generations ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "gemini_select_image_generations" ON gemini_image_generations
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "gemini_insert_image_generations" ON gemini_image_generations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "gemini_update_image_generations" ON gemini_image_generations
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "gemini_delete_image_generations" ON gemini_image_generations
  FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "gemini_select_public_image_generations" ON gemini_image_generations
  FOR SELECT USING (visibility = 'public');

CREATE POLICY "gemini_select_community_image_generations" ON gemini_image_generations
  FOR SELECT USING (visibility = 'community' AND auth.role() = 'authenticated');

-- Storage policies
CREATE POLICY "gemini_insert_storage_objects" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'gemini-image-generation' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "gemini_select_storage_objects" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'gemini-image-generation' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "gemini_delete_storage_objects" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'gemini-image-generation' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "gemini_select_public_storage_objects" ON storage.objects
  FOR SELECT USING (bucket_id = 'gemini-image-generation');
