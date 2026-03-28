// Simple MySQL connection test script
const mysql = require('mysql2');

console.log('Testing MySQL connection...\n');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'admin@123',
  database: 'maxmum',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test connection
db.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Connection FAILED!');
    console.error('Error Code:', err.code);
    console.error('Error Message:', err.message);
    console.error('\nPossible issues:');
    console.error('1. MySQL server is not running');
    console.error('2. Wrong password');
    console.error('3. Database "maxmum" does not exist');
    console.error('4. MySQL service is not accessible on localhost:3306');
    process.exit(1);
  }
  
  console.log('✅ Connection SUCCESSFUL!');
  console.log('Connected to database: maxmum');
  
  // Test a simple query
  connection.query('SELECT DATABASE() as current_db, USER() as current_user', (err, results) => {
    if (err) {
      console.error('❌ Query test failed:', err.message);
    } else {
      console.log('\n📊 Connection Details:');
      console.log('Current Database:', results[0].current_db);
      console.log('Current User:', results[0].current_user);
    }
    
    connection.release();
    
    // Test listing tables
    db.query('SHOW TABLES', (err, tables) => {
      if (err) {
        console.error('\n⚠️  Could not list tables:', err.message);
      } else {
        console.log('\n📋 Available Tables:');
        if (tables.length === 0) {
          console.log('  (No tables found)');
        } else {
          tables.forEach((table, index) => {
            const tableName = Object.values(table)[0];
            console.log(`  ${index + 1}. ${tableName}`);
          });
        }
      }
      
      db.end();
      console.log('\n✅ Connection test completed!');
      process.exit(0);
    });
  });
});
