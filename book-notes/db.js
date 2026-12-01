// Import the PostgreSQL Pool class
const { Pool } = require("pg");

// Load environment variables
require("dotenv").config();

// Create a connection pool for PostgreSQL
const db = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Export the database connection
module.exports = db;