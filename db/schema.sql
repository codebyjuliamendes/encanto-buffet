CREATE TABLE IF NOT EXISTS menus (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  tag TEXT NOT NULL,
  price_per_person INTEGER NOT NULL,
  min_guests INTEGER NOT NULL,
  duration_hours INTEGER NOT NULL,
  summary_json TEXT NOT NULL,
  mobile_summary_json TEXT NOT NULL,
  sections_json TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS locations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  fee INTEGER NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS blocked_dates (
  event_date TEXT PRIMARY KEY,
  reason TEXT NOT NULL,
  reservation_code TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reservations (
  id TEXT PRIMARY KEY,
  protocol_code TEXT UNIQUE NOT NULL,
  menu_id TEXT NOT NULL,
  menu_name TEXT NOT NULL,
  guests INTEGER NOT NULL,
  billable_guests INTEGER NOT NULL,
  event_date TEXT NOT NULL,
  location_id TEXT NOT NULL,
  location_name TEXT NOT NULL,
  event_type TEXT,
  menu_subtotal INTEGER NOT NULL,
  displacement_fee INTEGER NOT NULL,
  total_estimated INTEGER NOT NULL,
  deposit_amount INTEGER NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  event_address TEXT NOT NULL,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ai_logs (
  id TEXT PRIMARY KEY,
  session_id TEXT,
  user_message TEXT NOT NULL,
  ai_reply TEXT NOT NULL,
  suggestion_json TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
