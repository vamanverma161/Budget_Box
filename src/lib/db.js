import pkg from 'mariadb';
const { createConnection, createPool } = pkg;

// Create a connection pool
const pool = createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '113114',
  database: process.env.DB_NAME || 'budgetbox',
  connectionLimit: 10,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true,
  minDelay: 200,
  maxDelay: 10000
});

// Test the connection
pool.getConnection()
  .then(conn => {
    console.log('Connected to MariaDB database');
    conn.release();
  })
  .catch(err => {
    console.error('Error connecting to MariaDB database:', err);
  });

export { pool };