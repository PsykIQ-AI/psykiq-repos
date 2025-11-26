/*
  # Create contact submissions table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `first_name` (text) - First name of the contact
      - `last_name` (text) - Last name of the contact
      - `email` (text) - Email address of the contact
      - `phone_number` (text) - Phone number of the contact
      - `business_website` (text) - Business website URL or name
      - `product_interest` (text) - Product they are interested in
      - `message` (text, nullable) - Optional message from the user
      - `created_at` (timestamptz) - Timestamp of submission

  2. Security
    - Enable RLS on `contact_submissions` table
    - No public read access (admin only)
    - Allow anonymous users to insert their contact form submissions
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone_number text NOT NULL,
  business_website text NOT NULL,
  product_interest text NOT NULL,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous users to submit contact forms"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);