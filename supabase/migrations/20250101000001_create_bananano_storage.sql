-- Create bananano storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('bananano', 'bananano', true);

-- Create bananano_generation table
CREATE TABLE IF NOT EXISTS bananano_generation (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  prompt TEXT NOT NULL,
  is_liked BOOLEAN DEFAULT FALSE,
  visibility TEXT CHECK (visibility IN ('private', 'community', 'public')) DEFAULT 'private',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_bananano_generation_user_id ON bananano_generation(user_id);
CREATE INDEX IF NOT EXISTS idx_bananano_generation_created_at ON bananano_generation(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bananano_generation_visibility ON bananano_generation(visibility);

-- Enable RLS
ALTER TABLE bananano_generation ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own images" ON bananano_generation
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own images" ON bananano_generation
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own images" ON bananano_generation
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own images" ON bananano_generation
  FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Public images are viewable by everyone" ON bananano_generation
  FOR SELECT USING (visibility = 'public');

CREATE POLICY "Community images are viewable by authenticated users" ON bananano_generation
  FOR SELECT USING (visibility = 'community' AND auth.role() = 'authenticated');

-- Storage policies
CREATE POLICY "Users can upload to their own folder" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'bananano' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can view their own files" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'bananano' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can delete their own files" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'bananano' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Public images are viewable by everyone" ON storage.objects
  FOR SELECT USING (bucket_id = 'bananano');
