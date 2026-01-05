-- Selfish AI Lab - D1 Database Schema
-- 이 파일을 Cloudflare D1에서 실행하세요

-- ==================== Portfolio Table ====================
CREATE TABLE IF NOT EXISTS portfolio (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  content TEXT,
  category TEXT NOT NULL,
  tags TEXT,
  client TEXT,
  project_date TEXT,
  [order] INTEGER DEFAULT 0,
  is_visible INTEGER DEFAULT 1,
  is_featured INTEGER DEFAULT 0,
  images TEXT DEFAULT '[]',
  youtube_embeds TEXT DEFAULT '[]',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_portfolio_order ON portfolio([order]);
CREATE INDEX IF NOT EXISTS idx_portfolio_visible ON portfolio(is_visible);
CREATE INDEX IF NOT EXISTS idx_portfolio_created ON portfolio(created_at DESC);

-- ==================== Instagram Table ====================
CREATE TABLE IF NOT EXISTS instagram (
  id TEXT PRIMARY KEY,
  description TEXT,
  embed_code TEXT NOT NULL,
  [order] INTEGER DEFAULT 0,
  is_visible INTEGER DEFAULT 1,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_instagram_order ON instagram([order]);
CREATE INDEX IF NOT EXISTS idx_instagram_visible ON instagram(is_visible);

-- ==================== Announcements Table ====================
CREATE TABLE IF NOT EXISTS announcements (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT DEFAULT '일반',
  is_pinned INTEGER DEFAULT 0,
  is_visible INTEGER DEFAULT 1,
  views INTEGER DEFAULT 0,
  display_order INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_announcements_pinned ON announcements(is_pinned DESC);
CREATE INDEX IF NOT EXISTS idx_announcements_order ON announcements(display_order);
CREATE INDEX IF NOT EXISTS idx_announcements_visible ON announcements(is_visible);

-- ==================== Contact Inquiries Table ====================
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  inquiry_type TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_inquiries_status ON contact_inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_created ON contact_inquiries(created_at DESC);

-- ==================== Blog Table ====================
CREATE TABLE IF NOT EXISTS blog (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  thumbnail_url TEXT,
  category TEXT DEFAULT 'AI',
  tags TEXT,
  author TEXT DEFAULT 'SELFISH AI LAB',
  views INTEGER DEFAULT 0,
  is_visible INTEGER DEFAULT 1,
  is_featured INTEGER DEFAULT 0,
  display_order INTEGER DEFAULT 0,
  published_at TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted INTEGER DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_blog_published ON blog(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_visible ON blog(is_visible);
CREATE INDEX IF NOT EXISTS idx_blog_featured ON blog(is_featured);

-- Success message
SELECT 'Database schema created successfully!' as message;
