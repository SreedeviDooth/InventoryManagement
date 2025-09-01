const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

// Database connection
const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'postgres',
  database: process.env.DB_NAME || 'inventory',
});

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Login endpoint
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Simple authentication for demo
    if (email === 'admin@example.com' && password === 'Admin@12345') {
      res.json({
        access_token: 'demo-token',
        refresh_token: 'demo-refresh-token',
        expires_in: 3600,
        token_type: 'Bearer',
        user: {
          id: '1',
          email: 'admin@example.com',
          first_name: 'Admin',
          last_name: 'User',
          roles: ['ADMIN'],
          company_id: '1'
        }
      });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Items endpoints
app.get('/api/items', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM items WHERE deleted_at IS NULL ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

// Dashboard stats
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const itemsCount = await pool.query('SELECT COUNT(*) FROM items WHERE deleted_at IS NULL');
    const totalValue = await pool.query('SELECT SUM(cost * quantity) FROM items WHERE deleted_at IS NULL');
    const lowStock = await pool.query('SELECT COUNT(*) FROM items WHERE quantity < 10 AND deleted_at IS NULL');
    
    res.json({
      totalItems: parseInt(itemsCount.rows[0].count),
      totalValue: parseFloat(totalValue.rows[0].sum || 0),
      lowStockItems: parseInt(lowStock.rows[0].count)
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Simple server running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  pool.end();
  process.exit(0);
});

