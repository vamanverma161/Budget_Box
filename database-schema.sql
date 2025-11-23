
CREATE TABLE IF NOT EXISTS budgets (
  id VARCHAR(255) PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  income DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  bills DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  food DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  transport DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  subscriptions DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  miscellaneous DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create index on user_id for faster queries
CREATE INDEX idx_budgets_user_id ON budgets(user_id);

-- Create index on updated_at for sync queries
CREATE INDEX idx_budgets_updated_at ON budgets(updated_at);

-- Create users table (for future expansion)
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(255) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Insert demo user
INSERT IGNORE INTO users (id, email, password_hash) 
VALUES ('demo-user-123', 'hire-me@anshumat.org', 'demo-password-hash');
