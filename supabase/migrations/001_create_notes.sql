CREATE TABLE notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  raw_content TEXT NOT NULL,
  cleaned_content TEXT,
  title TEXT,
  summary TEXT,
  tags TEXT[] DEFAULT '{}',
  todos JSONB DEFAULT '[]',
  mood TEXT,
  source_type TEXT NOT NULL DEFAULT 'text',
  enrichment_status TEXT NOT NULL DEFAULT 'pending',
  fts tsvector,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can CRUD own notes"
  ON notes FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION notes_fts_update() RETURNS trigger AS $$
BEGIN
  NEW.fts := to_tsvector('english'::regconfig,
    COALESCE(NEW.title, '') || ' ' ||
    COALESCE(NEW.cleaned_content, NEW.raw_content) || ' ' ||
    COALESCE(NEW.summary, '') || ' ' ||
    COALESCE(array_to_string(NEW.tags, ' '), '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER notes_fts_trigger
  BEFORE INSERT OR UPDATE ON notes
  FOR EACH ROW EXECUTE FUNCTION notes_fts_update();

CREATE INDEX notes_fts_idx ON notes USING GIN(fts);
CREATE INDEX notes_user_id_idx ON notes(user_id);
CREATE INDEX notes_created_at_idx ON notes(created_at DESC);