# Bilingual Login System (English/Spanish)

A modern, responsive login system with bilingual support (English/Spanish) built with React frontend and PHP/MySQL backend.

## Features

- 🌐 **Bilingual Support**: Full English and Spanish language support
- 🔐 **Secure Authentication**: Password hashing using PHP's `password_hash()`
- ✅ **Real-time Validation**: Username and password validation against MySQL database
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- 📱 **Mobile Friendly**: Works seamlessly on all device sizes
- 🔒 **SQL Injection Protection**: Prepared statements for secure database queries
- 🌍 **CORS Enabled**: Properly configured for React frontend communication

## Technology Stack

### Frontend
- **React 18.2.0**: Modern UI library
- **Axios**: HTTP client for API requests
- **CSS3**: Custom styling with animations

### Backend
- **PHP 7.4+**: Server-side logic
- **MySQL**: Database for user storage
- **mysqli**: Database connection and queries

## Project Structure

```
Test_demo/
├── backend/
│   ├── config.php          # Database configuration and connection
│   └── login.php           # Login API endpoint with bilingual support
├── database/
│   └── schema.sql          # Database schema and sample data
├── frontend/
│   ├── public/
│   │   └── index.html      # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── LoginForm.js    # Main login component
│   │   │   └── LoginForm.css   # Component styles
│   │   ├── App.js          # Main app component
│   │   ├── App.css         # App styles
│   │   ├── index.js        # React entry point
│   │   └── index.css       # Global styles
│   └── package.json        # Node.js dependencies
└── README.md               # This file
```

## Workflow Overview

### 1. **Database Setup**
   - MySQL database stores user credentials
   - Passwords are hashed using PHP's `password_hash()` function
   - Sample users are pre-populated for testing

### 2. **Backend API Flow**
   ```
   User Request → login.php → Validate Input → Query Database → 
   Verify Password → Return Response (in selected language)
   ```
   - Receives POST request with username, password, and language preference
   - Validates input fields
   - Queries MySQL database using prepared statements
   - Verifies password using `password_verify()`
   - Returns success/error message in the selected language (English/Spanish)

### 3. **Frontend Flow**
   ```
   User Input → Language Selection → Form Submit → API Call → 
   Display Message (Success/Error) → Update UI
   ```
   - User selects language (English/Spanish)
   - Form submission triggers API call to PHP backend
   - Response messages are displayed in the selected language
   - UI updates with success/error notifications

### 4. **Language Handling**
   - Language preference is sent with each login request
   - Backend maintains translation arrays for both languages
   - All error messages and success notifications are returned in the selected language
   - Frontend UI elements (labels, buttons) switch based on language selection

## Setup Instructions

### Prerequisites
- PHP 7.4 or higher
- MySQL 5.7 or higher
- Node.js 14+ and npm
- Web server (Apache/Nginx) or PHP built-in server

### Step 1: Database Setup

1. **Create the database:**
   ```bash
   mysql -u root -p < database/schema.sql
   ```
   
   Or manually:
   - Open MySQL command line or phpMyAdmin
   - Import `database/schema.sql`
   - This creates the database and sample users

2. **Update database credentials** in `backend/config.php`:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_USER', 'root');        // Your MySQL username
   define('DB_PASS', '');            // Your MySQL password
   define('DB_NAME', 'bilingual_login');
   ```

### Step 2: Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Start PHP development server:**
   ```bash
   php -S localhost:8000
   ```
   
   The backend API will be available at `http://localhost:8000`

### Step 3: Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start React development server:**
   ```bash
   npm start
   ```
   
   The frontend will open at `http://localhost:3000`

### Step 4: Access the Application

1. Open your browser and navigate to `http://localhost:3000`
2. Select your preferred language (English/Spanish)
3. Use the demo credentials to login:
   - **Username:** `admin`, `demo`, or `user1`
   - **Password:** `password123`

## Demo Credentials

The following users are pre-configured in the database:
- Username: `admin` | Password: `password123`
- Username: `demo` | Password: `password123`
- Username: `user1` | Password: `password123`

## API Endpoint

### POST `/backend/login.php`

**Request Body:**
```json
{
  "username": "admin",
  "password": "password123",
  "language": "en"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful!",
  "user": {
    "id": 1,
    "username": "admin"
  }
}
```

**Error Response (401/400/500):**
```json
{
  "success": false,
  "message": "Invalid username or password."
}
```

## Security Features

- ✅ **Password Hashing**: Uses PHP's `password_hash()` with bcrypt
- ✅ **SQL Injection Protection**: Prepared statements with parameter binding
- ✅ **Input Validation**: Server-side validation of all inputs
- ✅ **CORS Configuration**: Properly configured for cross-origin requests
- ✅ **Error Handling**: Graceful error handling without exposing sensitive information

## Customization

### Adding New Languages

1. **Backend (`backend/login.php`):**
   - Add new language key to `$translations` array
   - Update language validation logic

2. **Frontend (`frontend/src/components/LoginForm.js`):**
   - Add new language to `translations` object
   - Add option to language selector dropdown

### Changing Database Credentials

Update the constants in `backend/config.php`:
```php
define('DB_HOST', 'your_host');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
define('DB_NAME', 'your_database');
```

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check credentials in `backend/config.php`
- Ensure database exists and is accessible

### CORS Errors
- Verify backend is running on `localhost:8000`
- Check CORS headers in `backend/config.php`
- Ensure frontend is running on `localhost:3000`

### API Not Responding
- Verify PHP server is running: `php -S localhost:8000`
- Check PHP error logs
- Verify file paths are correct

## Development Notes

- The backend uses PHP's built-in server for development
- For production, configure Apache/Nginx with proper PHP setup
- Consider using environment variables for database credentials
- Implement session management for production use
- Add rate limiting for login attempts

## License

This project is open source and available for educational purposes.

