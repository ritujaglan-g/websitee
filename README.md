# Backend Server

This is the backend server for the education platform.

## Setup

1. Create a `.env` file in the backend directory with the following content:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_secure
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

Or for development with auto-restart:
```bash
npm run dev
```

## API Endpoints

- `POST /api/register` - User registration
- `POST /api/login` - User login
- `POST /api/enroll` - Course enrollment (requires authentication)
- `GET /api/profile` - Get user profile (requires authentication)
- `GET /api/courses` - Get all courses
- `POST /api/init-courses` - Initialize course data in database

## Features

- User authentication with JWT
- Course enrollment system
- MongoDB database integration
- Password hashing with bcrypt
- CORS enabled for frontend integration
