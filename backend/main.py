from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from typing import List, Optional
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(
    title="MyProject API",
    description="A FastAPI backend for MyProject",
    version="1.0.0"
)

# CORS middleware for mobile app communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure this properly for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()

# Pydantic models
class Item(BaseModel):
    id: Optional[int] = None
    name: str
    description: Optional[str] = None
    price: float
    category: str

class ItemCreate(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    category: str

class User(BaseModel):
    id: Optional[int] = None
    username: str
    email: str
    is_active: bool = True

# In-memory storage (replace with database in production)
items_db = []
users_db = []

# Authentication dependency
async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    # Implement your authentication logic here
    # For now, we'll just return a mock user
    return {"username": "testuser", "id": 1}

# Routes
@app.get("/")
async def root():
    return {"message": "Welcome to MyProject API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.get("/items", response_model=List[Item])
async def get_items():
    return items_db

@app.post("/items", response_model=Item)
async def create_item(item: ItemCreate, current_user: dict = Depends(get_current_user)):
    new_item = Item(
        id=len(items_db) + 1,
        name=item.name,
        description=item.description,
        price=item.price,
        category=item.category
    )
    items_db.append(new_item)
    return new_item

@app.get("/items/{item_id}", response_model=Item)
async def get_item(item_id: int):
    for item in items_db:
        if item.id == item_id:
            return item
    raise HTTPException(status_code=404, detail="Item not found")

@app.put("/items/{item_id}", response_model=Item)
async def update_item(item_id: int, item_update: ItemCreate, current_user: dict = Depends(get_current_user)):
    for i, item in enumerate(items_db):
        if item.id == item_id:
            updated_item = Item(
                id=item_id,
                name=item_update.name,
                description=item_update.description,
                price=item_update.price,
                category=item_update.category
            )
            items_db[i] = updated_item
            return updated_item
    raise HTTPException(status_code=404, detail="Item not found")

@app.delete("/items/{item_id}")
async def delete_item(item_id: int, current_user: dict = Depends(get_current_user)):
    for i, item in enumerate(items_db):
        if item.id == item_id:
            del items_db[i]
            return {"message": "Item deleted successfully"}
    raise HTTPException(status_code=404, detail="Item not found")

@app.get("/users", response_model=List[User])
async def get_users(current_user: dict = Depends(get_current_user)):
    return users_db

@app.post("/users", response_model=User)
async def create_user(user: User):
    new_user = User(
        id=len(users_db) + 1,
        username=user.username,
        email=user.email,
        is_active=user.is_active
    )
    users_db.append(new_user)
    return new_user

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

