/**
 * Supabase Client Configuration
 * Replace these values with your actual Supabase project credentials
 */

const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';

// Initialize client only if valid credentials are set
if (SUPABASE_URL !== 'https://YOUR_PROJECT_ID.supabase.co' && typeof supabase !== 'undefined') {
    window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

/**
 * SQL to create tables in Supabase SQL Editor:
 *
 * -- Enable UUID extension
 * CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
 *
 * -- User profiles
 * CREATE TABLE user_profiles (
 *     id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 *     full_name TEXT,
 *     role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'agency_owner', 'user')),
 *     created_at TIMESTAMPTZ DEFAULT NOW()
 * );
 *
 * -- Categories
 * CREATE TABLE categories (
 *     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 *     name TEXT NOT NULL,
 *     slug TEXT UNIQUE NOT NULL
 * );
 *
 * -- Agencies
 * CREATE TABLE agencies (
 *     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 *     name TEXT NOT NULL,
 *     slug TEXT UNIQUE NOT NULL,
 *     description TEXT,
 *     short_description TEXT,
 *     logo_url TEXT,
 *     cover_image_url TEXT,
 *     state TEXT,
 *     city TEXT,
 *     budget_range TEXT CHECK (budget_range IN ('bajo', 'medio', 'alto', 'premium')),
 *     specialties TEXT[],
 *     website TEXT,
 *     email TEXT,
 *     phone TEXT,
 *     social_links JSONB DEFAULT '{}',
 *     portfolio_images TEXT[],
 *     founded_year INT,
 *     team_size TEXT,
 *     is_claimed BOOLEAN DEFAULT FALSE,
 *     is_featured BOOLEAN DEFAULT FALSE,
 *     featured_tier TEXT CHECK (featured_tier IN ('basico', 'premium', 'elite')),
 *     featured_until TIMESTAMPTZ,
 *     status TEXT DEFAULT 'active' CHECK (status IN ('draft', 'active', 'inactive')),
 *     created_at TIMESTAMPTZ DEFAULT NOW(),
 *     updated_at TIMESTAMPTZ DEFAULT NOW()
 * );
 *
 * -- Agency owners
 * CREATE TABLE agency_owners (
 *     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 *     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
 *     agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
 *     role TEXT DEFAULT 'owner',
 *     created_at TIMESTAMPTZ DEFAULT NOW(),
 *     UNIQUE(user_id, agency_id)
 * );
 *
 * -- Claim requests
 * CREATE TABLE claim_requests (
 *     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 *     user_id UUID REFERENCES auth.users(id),
 *     agency_id UUID REFERENCES agencies(id),
 *     proof_document_url TEXT,
 *     message TEXT,
 *     status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
 *     reviewed_by UUID REFERENCES auth.users(id),
 *     created_at TIMESTAMPTZ DEFAULT NOW()
 * );
 *
 * -- Blog posts
 * CREATE TABLE blog_posts (
 *     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 *     title TEXT NOT NULL,
 *     slug TEXT UNIQUE NOT NULL,
 *     content TEXT,
 *     excerpt TEXT,
 *     featured_image_url TEXT,
 *     category_id UUID REFERENCES categories(id),
 *     tags TEXT[],
 *     author_id UUID REFERENCES auth.users(id),
 *     status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
 *     published_at TIMESTAMPTZ,
 *     created_at TIMESTAMPTZ DEFAULT NOW()
 * );
 *
 * -- Promotion packages
 * CREATE TABLE promotion_packages (
 *     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 *     name TEXT NOT NULL,
 *     price_monthly DECIMAL(10,2),
 *     features JSONB DEFAULT '[]',
 *     badge_color TEXT,
 *     sort_boost INT DEFAULT 0,
 *     is_active BOOLEAN DEFAULT TRUE
 * );
 *
 * -- Reviews
 * CREATE TABLE reviews (
 *     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 *     agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
 *     author_name TEXT NOT NULL,
 *     author_email TEXT,
 *     rating INT CHECK (rating >= 1 AND rating <= 5),
 *     comment TEXT,
 *     is_approved BOOLEAN DEFAULT FALSE,
 *     created_at TIMESTAMPTZ DEFAULT NOW()
 * );
 *
 * -- Row Level Security
 * ALTER TABLE agencies ENABLE ROW LEVEL SECURITY;
 * ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
 * ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
 * ALTER TABLE claim_requests ENABLE ROW LEVEL SECURITY;
 * ALTER TABLE agency_owners ENABLE ROW LEVEL SECURITY;
 * ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
 * ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
 * ALTER TABLE promotion_packages ENABLE ROW LEVEL SECURITY;
 *
 * -- Public read for agencies, blog, categories, packages
 * CREATE POLICY "Public read agencies" ON agencies FOR SELECT USING (status = 'active');
 * CREATE POLICY "Public read blog" ON blog_posts FOR SELECT USING (status = 'published');
 * CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
 * CREATE POLICY "Public read packages" ON promotion_packages FOR SELECT USING (is_active = true);
 * CREATE POLICY "Public read approved reviews" ON reviews FOR SELECT USING (is_approved = true);
 *
 * -- Insert seed data for categories
 * INSERT INTO categories (name, slug) VALUES
 *     ('Tendencias', 'tendencias'),
 *     ('Guías', 'guias'),
 *     ('Packaging', 'packaging'),
 *     ('Branding', 'branding'),
 *     ('Diseño', 'diseno'),
 *     ('Marketing', 'marketing');
 */
