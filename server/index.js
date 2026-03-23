const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

require('dotenv').config();

const app = express();
const port = 3001;

// PostgreSQL connection setup
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT || 5432),
});

// Add a listener for connection errors
pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

// Function to create the table if it doesn't exist
const createTable = async () => {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS messages (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    console.log('Connecting to database to create table...');
    const client = await pool.connect();
    console.log('Connected to database.');
    await client.query(createTableQuery);
    client.release();
    console.log('Table "messages" is ready.');
  } catch (err) {
    console.error('Error creating table or connecting to DB', err.stack);
  }
};

app.use(cors());
app.use(express.json());

// Minimal request logger to confirm the frontend is reaching this server
app.use((req, res, next) => {
  console.log(`[HTTP] ${req.method} ${req.url}`);
  next();
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  console.log('Received request to /api/contact with data:', req.body);
  const insertQuery = 'INSERT INTO messages (name, email, message) VALUES ($1, $2, $3) RETURNING *';
  const values = [name, email, message];

  try {
    const result = await pool.query(insertQuery, values);
    console.log('Saved to database:', result.rows[0]);
    res.status(200).json({ message: 'Form submitted successfully and stored in database!' });
  } catch (err) {
    console.error('Error executing query', err.stack);
    res.status(500).json({ message: 'Error storing data' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  createTable(); // Ensure the table exists when the server starts
});