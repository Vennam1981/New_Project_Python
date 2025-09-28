# MyProject Backend

FastAPI backend for the MyProject application.

## Features

- FastAPI framework with automatic API documentation
- SQLAlchemy ORM for database operations
- JWT authentication
- CORS middleware for mobile app support
- Pydantic models for data validation
- Comprehensive test suite
- Environment-based configuration

## Setup

1. Install Python 3.8+
2. Create virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy environment file:
   ```bash
   cp env.example .env
   ```
5. Run the application:
   ```bash
   python main.py
   ```

## API Documentation

Once running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Testing

Run tests with:
```bash
pytest
```

## Environment Variables

See `env.example` for required environment variables.


