-- Enable RLS on newsletters table (if not already enabled)
ALTER TABLE newsletters ENABLE ROW LEVEL SECURITY;

-- Create policy to allow authenticated users to insert their own newsletters
CREATE POLICY "Users can insert their own newsletters" ON newsletters
  FOR INSERT WITH CHECK (auth.uid() = author_id);

-- Create policy to allow everyone to read published newsletters
CREATE POLICY "Anyone can view published newsletters" ON newsletters
  FOR SELECT USING (published = true);

-- Create policy to allow users to update their own newsletters
CREATE POLICY "Users can update their own newsletters" ON newsletters
  FOR UPDATE USING (auth.uid() = author_id);