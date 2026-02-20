/*
  # Create Messaging System Tables

  1. New Tables
    - `emails`
      - `id` (bigserial, primary key) - Auto-incrementing serial number
      - `recipient` (text) - Email recipient address
      - `subject` (text) - Email subject
      - `body` (text) - Email body/message
      - `created_at` (timestamptz) - Timestamp when email was sent
    
    - `sms`
      - `id` (bigserial, primary key) - Auto-incrementing serial number
      - `mobile` (text) - Mobile phone number
      - `message` (text) - SMS message content
      - `created_at` (timestamptz) - Timestamp when SMS was sent
    
    - `whatsapp`
      - `id` (bigserial, primary key) - Auto-incrementing serial number
      - `number` (text) - WhatsApp number
      - `message` (text) - WhatsApp message content
      - `created_at` (timestamptz) - Timestamp when WhatsApp message was sent

  2. Security
    - Enable RLS on all tables
    - Add policies for public access (since this is a mock system without authentication)
    
  Note: This is a mock messaging system for development purposes.
  In production, you would add proper authentication and restrict access.
*/

-- Create emails table
CREATE TABLE IF NOT EXISTS emails (
  id bigserial PRIMARY KEY,
  recipient text NOT NULL,
  subject text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create SMS table
CREATE TABLE IF NOT EXISTS sms (
  id bigserial PRIMARY KEY,
  mobile text NOT NULL,
  message text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create WhatsApp table
CREATE TABLE IF NOT EXISTS whatsapp (
  id bigserial PRIMARY KEY,
  number text NOT NULL,
  message text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE emails ENABLE ROW LEVEL SECURITY;
ALTER TABLE sms ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (for demo purposes)
-- In production, these should be restricted to authenticated users

CREATE POLICY "Allow public read access to emails"
  ON emails
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to emails"
  ON emails
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read access to sms"
  ON sms
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to sms"
  ON sms
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read access to whatsapp"
  ON whatsapp
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to whatsapp"
  ON whatsapp
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_emails_created_at ON emails(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sms_created_at ON sms(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_whatsapp_created_at ON whatsapp(created_at DESC);