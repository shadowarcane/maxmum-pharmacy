// server.js
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MySQL Connection Pool (better for production)
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'admin@123', // Change this to your MySQL password
  database: 'maxmum',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Test database connection
db.getConnection((err, connection) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    console.error('Error code:', err.code);
    console.error('Error message:', err.message);
    return;
  }
  console.log('✅ Successfully connected to MySQL database: maxmum');
  connection.release(); // Release the connection back to the pool
});

// Health check endpoint to test database connection
app.get('/api/health', (req, res) => {
  db.query('SELECT 1 as test', (err, results) => {
    if (err) {
      return res.status(500).json({ 
        status: 'error', 
        message: 'Database connection failed',
        error: err.message 
      });
    }
    res.json({ 
      status: 'success', 
      message: 'Database connection is healthy',
      database: 'maxmum'
    });
  });
});

// Generic GET route for all tables
app.get('/api/:table', (req, res) => {
  const table = req.params.table;
  const validTables = ['Patient', 'Doctor', 'Staff', 'Supplier', 'Prescription', 'Drug', 'Sale', 'Delivery'];
  
  if (!validTables.includes(table)) {
    return res.status(400).json({ error: 'Invalid table name' });
  }

  const query = table === 'Sale' ? 'SELECT * FROM `Sale`' : `SELECT * FROM ${table}`;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching data:', err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Generic POST route for all tables
app.post('/api/:table', (req, res) => {
  const table = req.params.table;
  const data = req.body;
  
  const validTables = ['Patient', 'Doctor', 'Staff', 'Supplier', 'Prescription', 'Drug', 'Sale', 'Delivery'];
  
  if (!validTables.includes(table)) {
    return res.status(400).json({ error: 'Invalid table name' });
  }

  const columns = Object.keys(data).join(', ');
  const values = Object.values(data);
  const placeholders = values.map(() => '?').join(', ');
  
  const query = table === 'Sale' 
    ? `INSERT INTO \`Sale\` (${columns}) VALUES (${placeholders})`
    : `INSERT INTO ${table} (${columns}) VALUES (${placeholders})`;

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('Error inserting data:', err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Record created successfully', id: result.insertId });
  });
});

// Generic PUT route for all tables
app.put('/api/:table/:id', (req, res) => {
  const table = req.params.table;
  const id = req.params.id;
  const data = req.body;
  
  const validTables = ['Patient', 'Doctor', 'Staff', 'Supplier', 'Prescription', 'Drug', 'Sale', 'Delivery'];
  
  if (!validTables.includes(table)) {
    return res.status(400).json({ error: 'Invalid table name' });
  }

  // Determine ID column name
  const idColumns = {
    'Patient': 'Patient_ID',
    'Doctor': 'Doctor_ID',
    'Staff': 'Staff_ID',
    'Supplier': 'Supplier_ID',
    'Prescription': 'Prescription_ID',
    'Drug': 'Drug_ID',
    'Sale': 'Sale_ID',
    'Delivery': 'Delivery_ID'
  };

  const idColumn = idColumns[table];
  const setClause = Object.keys(data).map(key => `${key} = ?`).join(', ');
  const values = [...Object.values(data), id];

  const query = table === 'Sale'
    ? `UPDATE \`Sale\` SET ${setClause} WHERE ${idColumn} = ?`
    : `UPDATE ${table} SET ${setClause} WHERE ${idColumn} = ?`;

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('Error updating data:', err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Record updated successfully' });
  });
});

// Generic DELETE route for all tables
app.delete('/api/:table/:id', (req, res) => {
  const table = req.params.table;
  const id = req.params.id;
  
  const validTables = ['Patient', 'Doctor', 'Staff', 'Supplier', 'Prescription', 'Drug', 'Sale', 'Delivery'];
  
  if (!validTables.includes(table)) {
    return res.status(400).json({ error: 'Invalid table name' });
  }

  const idColumns = {
    'Patient': 'Patient_ID',
    'Doctor': 'Doctor_ID',
    'Staff': 'Staff_ID',
    'Supplier': 'Supplier_ID',
    'Prescription': 'Prescription_ID',
    'Drug': 'Drug_ID',
    'Sale': 'Sale_ID',
    'Delivery': 'Delivery_ID'
  };

  const idColumn = idColumns[table];
  
  const query = table === 'Sale'
    ? `DELETE FROM \`Sale\` WHERE ${idColumn} = ?`
    : `DELETE FROM ${table} WHERE ${idColumn} = ?`;

  db.query(query, [id], (err, result) => {
    if (err) {
      console.error('Error deleting data:', err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Record deleted successfully' });
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🌐 API available at http://localhost:${PORT}`);
  console.log(`💚 Health check: http://localhost:${PORT}/api/health`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Error: Port ${PORT} is already in use!`);
    console.error(`💡 Solution: Stop the other process or change PORT in server.js`);
    console.error(`   To find the process: netstat -ano | findstr :${PORT}`);
    console.error(`   To kill it: taskkill /PID <PID> /F`);
  } else {
    console.error('❌ Server error:', err);
  }
  process.exit(1);
});