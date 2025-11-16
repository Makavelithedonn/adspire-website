/*
  # Contact Form Submissions Table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `full_name` (text) - Client's full name
      - `email` (text) - Client's email address
      - `client_type` (text) - Whether client is 'company' or 'personal'
      - `preferred_contact` (text) - Preferred contact method (email, phone, etc.)
      - `message` (text, optional) - Additional message from client
      - `created_at` (timestamptz) - Timestamp of submission
      - `status` (text) - Status of submission (new, contacted, completed)
  
  2. Security
    - Enable RLS on `contact_submissions` table
    - Add policy for inserting submissions (public can submit)
    - Add policy for viewing submissions (authenticated users only)

  3. Indexes
    - Add index on email for faster lookups
    - Add index on created_at for sorting
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  client_type text NOT NULL CHECK (client_type IN ('company', 'personal')),
  preferred_contact text NOT NULL,
  message text DEFAULT '',
  status text DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'completed')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_email ON contact_submissions(email);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at ON contact_submissions(created_at DESC);