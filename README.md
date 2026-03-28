# MaxMum Pharmacy Management System - Backend

## Prerequisites
- Node.js installed (v14 or higher)
- MySQL Server running on localhost:3306
- Database: `maxmum` must exist

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Server

### Option 1: Using npm start (Recommended)
```bash
npm start
```

### Option 2: Using node directly
```bash
node server.js
```

### Option 3: Development mode with auto-restart (requires nodemon)
```bash
npm run dev
```

## Server Configuration

The server runs on: **http://localhost:5000**

### Database Configuration
- Host: `localhost`
- Port: `3306`
- User: `root`
- Password: `admin@123`
- Database: `maxmum`

To change these settings, edit `server.js` lines 16-20.

## API Endpoints

### Health Check
- **GET** `http://localhost:5000/api/health`
  - Tests database connection

### Generic CRUD Operations
- **GET** `http://localhost:5000/api/:table` - Get all records
- **POST** `http://localhost:5000/api/:table` - Create new record
- **PUT** `http://localhost:5000/api/:table/:id` - Update record
- **DELETE** `http://localhost:5000/api/:table/:id` - Delete record

### Available Tables
- Patient
- Doctor
- Staff
- Supplier
- Prescription
- Drug
- Sale
- Delivery

## Testing the Connection

Run the connection test script:
```bash
node test-connection.js
```

## Troubleshooting

1. **Port already in use**: Change PORT in server.js (line 8)
2. **MySQL connection failed**: 
   - Check MySQL is running
   - Verify database `maxmum` exists
   - Check username/password in server.js
3. **Module not found**: Run `npm install`
