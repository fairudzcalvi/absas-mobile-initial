const db = require('./config/db');

async function testConnection() {
  try {
    const [rows] = await db.query('SELECT 1 as test');
    console.log('Database connection successful!', rows);
  } catch (error) {
    console.error('Database connection failed:', error);
  } finally {
    process.exit();
  }
}

testConnection();