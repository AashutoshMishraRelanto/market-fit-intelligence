import secrets
from pydantic import BaseModel
from fastapi import HTTPException

# In-memory mock database
users_db = {}

class AuthRequest(BaseModel):
    username: str
    password: str

def register_user(req: AuthRequest):
    if req.username in users_db:
        raise HTTPException(status_code=400, detail="Username already exists")
    if len(req.password) < 4:
        raise HTTPException(status_code=400, detail="Password must be at least 4 characters")
    
    users_db[req.username] = req.password
    token = secrets.token_hex(16)
    return {"token": token, "username": req.username}

def login_user(req: AuthRequest):
    if req.username not in users_db or users_db[req.username] != req.password:
        raise HTTPException(status_code=401, detail="Invalid username or password")
    
    token = secrets.token_hex(16)
    return {"token": token, "username": req.username}
