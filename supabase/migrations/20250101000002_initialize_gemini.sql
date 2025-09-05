-- Create fb-image-generation storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('fb-image-generation', 'fb-image-generation', true);

-- Create fb_image_generations table
CREATE TABLE IF NOT EXISTS fb_image_generations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  prompt TEXT NOT NULL,
  generation_mode TEXT CHECK (generation_mode IN ('text2image', 'image2image', 'style_transfer', 'image_fusion', 'universal_tool')) NOT NULL,
  tool_name TEXT,
  provider TEXT,
  model_name TEXT,
  visibility TEXT CHECK (visibility IN ('private', 'community', 'public')) DEFAULT 'private',
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create fb_image_likes table
CREATE TABLE IF NOT EXISTS fb_image_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  image_id UUID REFERENCES fb_image_generations(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, image_id)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_user_id ON fb_image_generations(user_id);
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_created_at ON fb_image_generations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_visibility ON fb_image_generations(visibility);
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_mode ON fb_image_generations(generation_mode);
CREATE INDEX IF NOT EXISTS idx_fb_image_generations_tool ON fb_image_generations(tool_name);

-- Create indexes for likes table
CREATE INDEX IF NOT EXISTS idx_fb_image_likes_user_id ON fb_image_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_fb_image_likes_image_id ON fb_image_likes(image_id);
CREATE INDEX IF NOT EXISTS idx_fb_image_likes_created_at ON fb_image_likes(created_at DESC);

-- Enable RLS
ALTER TABLE fb_image_generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE fb_image_likes ENABLE ROW LEVEL SECURITY;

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

-- RLS Policies for likes table
CREATE POLICY "select_fb_image_likes" ON fb_image_likes
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "insert_fb_image_likes" ON fb_image_likes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "delete_fb_image_likes" ON fb_image_likes
  FOR DELETE USING (auth.uid() = user_id);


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

-- Function to update likes_count
CREATE OR REPLACE FUNCTION update_image_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE fb_image_generations 
    SET likes_count = likes_count + 1 
    WHERE id = NEW.image_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE fb_image_generations 
    SET likes_count = likes_count - 1 
    WHERE id = OLD.image_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for likes_count
CREATE TRIGGER update_likes_count_on_insert
  AFTER INSERT ON fb_image_likes
  FOR EACH ROW
  EXECUTE FUNCTION update_image_likes_count();

CREATE TRIGGER update_likes_count_on_delete
  AFTER DELETE ON fb_image_likes
  FOR EACH ROW
  EXECUTE FUNCTION update_image_likes_count();

-- Initialize likes_count for existing images
UPDATE fb_image_generations 
SET likes_count = (
  SELECT COUNT(*) 
  FROM fb_image_likes 
  WHERE fb_image_likes.image_id = fb_image_generations.id
);
