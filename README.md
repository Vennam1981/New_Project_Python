# MyProject

A full-stack application with a FastAPI backend and React Native mobile app.

## Project Structure

```
MyProjet/
├── backend/                 # FastAPI Backend
│   ├── app/                # Application modules
│   │   ├── __init__.py
│   │   ├── models.py       # Database models
│   │   └── database.py     # Database configuration
│   ├── tests/              # Test files
│   │   └── test_main.py
│   ├── main.py             # FastAPI application
│   ├── requirements.txt    # Python dependencies
│   └── env.example         # Environment variables template
├── mobile/                 # React Native Mobile App
│   ├── src/
│   │   ├── screens/        # App screens
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── ItemsScreen.tsx
│   │   │   ├── ItemDetailScreen.tsx
│   │   │   └── ProfileScreen.tsx
│   │   └── theme/          # App theme
│   │       └── theme.ts
│   ├── App.tsx             # Main app component
│   ├── package.json        # Node.js dependencies
│   ├── tsconfig.json       # TypeScript configuration
│   ├── babel.config.js     # Babel configuration
│   └── metro.config.js     # Metro bundler configuration
└── README.md               # This file
```

## Features

### Backend (FastAPI)
- ✅ RESTful API with FastAPI
- ✅ Pydantic models for data validation
- ✅ CORS middleware for mobile app communication
- ✅ SQLAlchemy models for database
- ✅ Authentication with JWT tokens
- ✅ Comprehensive test suite
- ✅ Environment configuration
- ✅ API documentation with Swagger UI

### Mobile App (React Native)
- ✅ Cross-platform mobile app
- ✅ Modern UI with React Native Paper
- ✅ Navigation with React Navigation
- ✅ TypeScript support
- ✅ API integration
- ✅ Search and filtering
- ✅ Pull-to-refresh functionality
- ✅ Responsive design

## Quick Start

### Prerequisites

- Python 3.8+ (for backend)
- Node.js 16+ (for mobile app)
- React Native development environment
- Android Studio / Xcode (for mobile development)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   ```bash
   # Windows
   venv\Scripts\activate
   
   # macOS/Linux
   source venv/bin/activate
   ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Copy environment variables:
   ```bash
   copy env.example .env
   ```

6. Run the development server:
   ```bash
   python main.py
   ```

The API will be available at `http://localhost:8000`
API documentation: `http://localhost:8000/docs`

### Mobile App Setup

1. Navigate to the mobile directory:
   ```bash
   cd mobile
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. For iOS (macOS only):
   ```bash
   cd ios && pod install && cd ..
   ```

4. Start the Metro bundler:
   ```bash
   npm start
   ```

5. Run the app:
   ```bash
   # Android
   npm run android
   
   # iOS
   npm run ios
   ```

## API Endpoints

### Items
- `GET /items` - Get all items
- `POST /items` - Create a new item
- `GET /items/{item_id}` - Get item by ID
- `PUT /items/{item_id}` - Update item
- `DELETE /items/{item_id}` - Delete item

### Users
- `GET /users` - Get all users
- `POST /users` - Create a new user

### Health
- `GET /health` - Health check
- `GET /` - Root endpoint

## Development

### Backend Development

- Run tests: `pytest`
- Run with auto-reload: `uvicorn main:app --reload`
- Format code: `black .`
- Lint code: `flake8 .`

### Mobile Development

- Run tests: `npm test`
- Lint code: `npm run lint`
- Build Android: `npm run build:android`
- Build iOS: `npm run build:ios`

## Configuration

### Backend Environment Variables

Create a `.env` file in the `backend` directory:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/myproject_db
REDIS_URL=redis://localhost:6379
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
API_V1_STR=/api/v1
PROJECT_NAME=MyProject
ENVIRONMENT=development
```

### Mobile Configuration

Update the API base URL in your mobile app if needed. The default is `http://localhost:8000`.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository.


