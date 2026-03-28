# Frontend-Backend Connection Guide

## ✅ Connection Complete!

The frontend (`maxmum ui.html`) is now fully connected to the backend API (`backend/server.js`).

## How It Works

### Backend API (Port 5000)
- **Base URL**: `http://localhost:5000/api`
- **Health Check**: `http://localhost:5000/api/health`
- **Endpoints**: 
  - `GET /api/:table` - Get all records
  - `POST /api/:table` - Create new record
  - `PUT /api/:table/:id` - Update record
  - `DELETE /api/:table/:id` - Delete record

### Frontend (HTML File)
- **File**: `maxmum ui.html`
- **API Base**: `http://localhost:5000/api`
- **Features**:
  - ✅ Loads data from MySQL database via API
  - ✅ Creates new records via API
  - ✅ Updates existing records via API
  - ✅ Deletes records via API
  - ✅ Real-time data refresh
  - ✅ Error handling and user feedback

## How to Run

### Step 1: Start the Backend Server
```bash
cd backend
npm start
```

You should see:
```
✅ Successfully connected to MySQL database: maxmum
✅ Server running on port 5000
```

### Step 2: Open the Frontend
1. Open `maxmum ui.html` in your web browser
2. Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   # Then open http://localhost:8000/maxmum ui.html
   ```

### Step 3: Login
- Enter any username and password
- The system will connect to the backend and load data from MySQL

## Features

### ✅ CRUD Operations
- **Create**: Fill out forms and submit to add new records
- **Read**: Data automatically loads from database when you open a tab
- **Update**: Click "Edit" button, modify the form, and submit to update
- **Delete**: Click "Delete" button to remove records

### ✅ Real-time Updates
- Data refreshes automatically when switching tabs
- Dashboard statistics update in real-time
- Low stock alerts based on actual database data

### ✅ Error Handling
- Connection errors are displayed to users
- Form validation and error messages
- Success notifications for all operations

## API Endpoints Used

| Table | GET | POST | PUT | DELETE |
|-------|-----|------|-----|--------|
| Patient | ✅ | ✅ | ✅ | ✅ |
| Doctor | ✅ | ✅ | ✅ | ✅ |
| Staff | ✅ | ✅ | ✅ | ✅ |
| Supplier | ✅ | ✅ | ✅ | ✅ |
| Prescription | ✅ | ✅ | ✅ | ✅ |
| Drug | ✅ | ✅ | ✅ | ✅ |
| Sale | ✅ | ✅ | ✅ | ✅ |
| Delivery | ✅ | ✅ | ✅ | ✅ |

## Troubleshooting

### Backend Not Connecting
- Ensure MySQL is running
- Check that port 5000 is not in use: `netstat -ano | findstr :5000`
- Verify database credentials in `backend/server.js`

### Frontend Not Loading Data
- Check browser console for errors (F12)
- Verify backend is running on port 5000
- Check CORS settings (already configured)

### CORS Errors
- CORS is already enabled in the backend
- If you see CORS errors, ensure backend is running

## Testing the Connection

1. **Test Backend Health**:
   ```
   http://localhost:5000/api/health
   ```

2. **Test API Endpoint**:
   ```
   http://localhost:5000/api/Patient
   ```

3. **Test Frontend**:
   - Open `maxmum ui.html`
   - Login with any credentials
   - Check if data loads from database

## Notes

- All data is now stored in MySQL database
- No local storage or sample data is used
- Changes persist in the database
- The frontend automatically syncs with the backend
