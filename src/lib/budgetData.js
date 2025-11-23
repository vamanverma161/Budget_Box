import { pool } from './db';

class BudgetStorage {
  constructor() {
    // Initialize the database tables if they don't exist
    this.initDatabase();
  }

  async initDatabase() {
    let conn;
    try {
      conn = await pool.getConnection();
      
      // Create budgets table
      await conn.query(`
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
        )
      `);
      
      // Create users table
      await conn.query(`
        CREATE TABLE IF NOT EXISTS users (
          id VARCHAR(255) PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password_hash VARCHAR(255) NOT NULL,
          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);
      
      // Insert demo user if not exists
      await conn.query(`
        INSERT IGNORE INTO users (id, email, password_hash) 
        VALUES ('demo-user-123', 'hire-me@anshumat.org', 'demo-password-hash')
      `);
      
      console.log('Database initialized successfully');
    } catch (err) {
      console.error('Error initializing database:', err);
    } finally {
      if (conn) conn.release();
    }
  }

  async save(userId, budgetData) {
    let conn;
    try {
      conn = await pool.getConnection();
      const timestamp = new Date().toISOString();
      const id = `${userId}-${timestamp}`;
      
      // Use INSERT ... ON DUPLICATE KEY UPDATE for MariaDB
      const query = `
        INSERT INTO budgets 
        (id, user_id, income, bills, food, transport, subscriptions, miscellaneous, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          income = VALUES(income),
          bills = VALUES(bills),
          food = VALUES(food),
          transport = VALUES(transport),
          subscriptions = VALUES(subscriptions),
          miscellaneous = VALUES(miscellaneous),
          updated_at = VALUES(updated_at)
      `;
      
      await conn.query(query, [
        id,
        userId,
        budgetData.income || 0,
        budgetData.bills || 0,
        budgetData.food || 0,
        budgetData.transport || 0,
        budgetData.subscriptions || 0,
        budgetData.miscellaneous || 0,
        timestamp,
        timestamp
      ]);
      
      // Return the saved budget record
      const result = await conn.query('SELECT * FROM budgets WHERE id = ?', [id]);
      return result[0];
    } catch (err) {
      console.error('Error saving budget:', err);
      throw err;
    } finally {
      if (conn) conn.release();
    }
  }

  async get(userId) {
    let conn;
    try {
      conn = await pool.getConnection();
      const query = `
        SELECT * FROM budgets 
        WHERE user_id = ? 
        ORDER BY updated_at DESC 
        LIMIT 1
      `;
      
      const result = await conn.query(query, [userId]);
      return result[0] || null;
    } catch (err) {
      console.error('Error fetching budget:', err);
      throw err;
    } finally {
      if (conn) conn.release();
    }
  }

  async getAll() {
    let conn;
    try {
      conn = await pool.getConnection();
      const result = await conn.query('SELECT * FROM budgets ORDER BY updated_at DESC');
      
      // Convert array to object keyed by user_id (taking latest for each user)
      const budgets = {};
      result.forEach(row => {
        if (!budgets[row.user_id] || new Date(row.updated_at) > new Date(budgets[row.user_id].updatedAt)) {
          budgets[row.user_id] = row;
        }
      });
      
      return budgets;
    } catch (err) {
      console.error('Error fetching all budgets:', err);
      throw err;
    } finally {
      if (conn) conn.release();
    }
  }
}

// Export a singleton instance
export const budgetStorage = new BudgetStorage();