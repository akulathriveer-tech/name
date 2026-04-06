from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, UploadFile, File, Form, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId
import os
import logging
from pathlib import Path
from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
import uuid
from datetime import datetime, timezone, timedelta
import bcrypt
import jwt
import secrets
import base64

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

JWT_ALGORITHM = "HS256"

def get_jwt_secret() -> str:
    return os.environ.get("JWT_SECRET", "default-secret-change-in-production")

def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode("utf-8"), salt)
    return hashed.decode("utf-8")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))

def create_access_token(user_id: str, username: str) -> str:
    payload = {
        "sub": user_id,
        "username": username,
        "exp": datetime.now(timezone.utc) + timedelta(minutes=15),
        "type": "access"
    }
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)

def create_refresh_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(days=7),
        "type": "refresh"
    }
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)

async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user["_id"] = str(user["_id"])
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

class RegisterRequest(BaseModel):
    username: str
    password: str
    email: EmailStr

class LoginRequest(BaseModel):
    username: str
    password: str

class UserProfileUpdate(BaseModel):
    name: Optional[str] = None
    blood_group: Optional[str] = None
    alt_contact: Optional[str] = None
    vehicle1_name: Optional[str] = None
    vehicle1_number: Optional[str] = None
    vehicle2_name: Optional[str] = None
    vehicle2_number: Optional[str] = None
    vehicle3_name: Optional[str] = None
    vehicle3_number: Optional[str] = None

class FamilyMember(BaseModel):
    name: str
    blood_group: Optional[str] = None
    photo: Optional[str] = None

class WithdrawalRequest(BaseModel):
    upi_id: str
    amount: float

@api_router.post("/auth/register")
async def register(data: RegisterRequest, response: Response):
    username_lower = data.username.lower()
    email_lower = data.email.lower()
    
    existing_user = await db.users.find_one({"$or": [{"username": username_lower}, {"email": email_lower}]})
    if existing_user:
        raise HTTPException(status_code=400, detail="Username or email already exists")
    
    password_hash = hash_password(data.password)
    referral_code = secrets.token_urlsafe(8)
    
    user_doc = {
        "username": username_lower,
        "email": email_lower,
        "password_hash": password_hash,
        "name": "",
        "photo": "",
        "blood_group": "",
        "alt_contact": "",
        "vehicle1_name": "",
        "vehicle1_number": "",
        "vehicle2_name": "",
        "vehicle2_number": "",
        "vehicle3_name": "",
        "vehicle3_number": "",
        "family_members": [],
        "referral_code": referral_code,
        "wallet_balance": 0.0,
        "is_registered": False,
        "created_at": datetime.now(timezone.utc)
    }
    
    result = await db.users.insert_one(user_doc)
    user_id = str(result.inserted_id)
    
    access_token = create_access_token(user_id, username_lower)
    refresh_token = create_refresh_token(user_id)
    
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=900,
        path="/"
    )
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=604800,
        path="/"
    )
    
    return {
        "_id": user_id,
        "username": username_lower,
        "email": email_lower,
        "referral_code": referral_code,
        "wallet_balance": 0.0,
        "is_registered": False
    }

@api_router.post("/auth/login")
async def login(data: LoginRequest, response: Response, request: Request):
    username_lower = data.username.lower()
    
    ip = request.client.host
    identifier = f"{ip}:{username_lower}"
    
    lockout = await db.login_attempts.find_one({"identifier": identifier})
    if lockout and lockout.get("attempts", 0) >= 5:
        lockout_time = lockout.get("locked_until")
        if lockout_time and lockout_time > datetime.now(timezone.utc):
            raise HTTPException(status_code=429, detail="Too many failed attempts. Try again later.")
    
    user = await db.users.find_one({"username": username_lower})
    if not user or not verify_password(data.password, user["password_hash"]):
        await db.login_attempts.update_one(
            {"identifier": identifier},
            {
                "$inc": {"attempts": 1},
                "$set": {
                    "locked_until": datetime.now(timezone.utc) + timedelta(minutes=15)
                }
            },
            upsert=True
        )
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    await db.login_attempts.delete_one({"identifier": identifier})
    
    user_id = str(user["_id"])
    access_token = create_access_token(user_id, username_lower)
    refresh_token = create_refresh_token(user_id)
    
    response.set_cookie(
        key="access_token",
        value=access_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=900,
        path="/"
    )
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=604800,
        path="/"
    )
    
    user["_id"] = user_id
    user.pop("password_hash", None)
    return user

@api_router.get("/auth/me")
async def get_me(request: Request):
    user = await get_current_user(request)
    return user

@api_router.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"message": "Logged out successfully"}

@api_router.post("/profile/upload-photo")
async def upload_photo(request: Request, photo: UploadFile = File(...)):
    user = await get_current_user(request)
    
    content = await photo.read()
    photo_base64 = base64.b64encode(content).decode('utf-8')
    photo_data_url = f"data:{photo.content_type};base64,{photo_base64}"
    
    return {"photo_url": photo_data_url}

@api_router.post("/profile/complete-registration")
async def complete_registration(
    request: Request,
    name: str = Form(...),
    photo: str = Form(""),
    blood_group: str = Form(""),
    alt_contact: str = Form(""),
    vehicle1_name: str = Form(""),
    vehicle1_number: str = Form(...),
    vehicle2_name: str = Form(""),
    vehicle2_number: str = Form(""),
    vehicle3_name: str = Form(""),
    vehicle3_number: str = Form(""),
    family_members: str = Form("[]"),
    referral_code_used: str = Form(""),
):
    user = await get_current_user(request)
    user_id = user["_id"]
    
    import json
    family_list = json.loads(family_members)
    
    update_data = {
        "name": name,
        "photo": photo,
        "blood_group": blood_group,
        "alt_contact": alt_contact,
        "vehicle1_name": vehicle1_name,
        "vehicle1_number": vehicle1_number,
        "vehicle2_name": vehicle2_name,
        "vehicle2_number": vehicle2_number,
        "vehicle3_name": vehicle3_name,
        "vehicle3_number": vehicle3_number,
        "family_members": family_list,
        "is_registered": True,
        "registration_completed_at": datetime.now(timezone.utc)
    }
    
    if referral_code_used:
        referrer = await db.users.find_one({"referral_code": referral_code_used})
        if referrer and str(referrer["_id"]) != user_id:
            await db.users.update_one(
                {"_id": referrer["_id"]},
                {"$inc": {"wallet_balance": 50.0}}
            )
            update_data["referral_discount"] = 25.0
    
    await db.users.update_one({"_id": ObjectId(user_id)}, {"$set": update_data})
    
    updated_user = await db.users.find_one({"_id": ObjectId(user_id)}, {"password_hash": 0})
    updated_user["_id"] = str(updated_user["_id"])
    
    return updated_user

@api_router.put("/profile/update")
async def update_profile(
    request: Request,
    name: str = Form(""),
    photo: str = Form(""),
    blood_group: str = Form(""),
    alt_contact: str = Form(""),
    vehicle1_name: str = Form(""),
    vehicle1_number: str = Form(""),
    vehicle2_name: str = Form(""),
    vehicle2_number: str = Form(""),
    vehicle3_name: str = Form(""),
    vehicle3_number: str = Form(""),
    family_members: str = Form("[]"),
):
    user = await get_current_user(request)
    user_id = user["_id"]
    
    import json
    family_list = json.loads(family_members)
    
    update_data = {
        "name": name,
        "photo": photo,
        "blood_group": blood_group,
        "alt_contact": alt_contact,
        "vehicle1_name": vehicle1_name,
        "vehicle1_number": vehicle1_number,
        "vehicle2_name": vehicle2_name,
        "vehicle2_number": vehicle2_number,
        "vehicle3_name": vehicle3_name,
        "vehicle3_number": vehicle3_number,
        "family_members": family_list,
    }
    
    await db.users.update_one({"_id": ObjectId(user_id)}, {"$set": update_data})
    
    updated_user = await db.users.find_one({"_id": ObjectId(user_id)}, {"password_hash": 0})
    updated_user["_id"] = str(updated_user["_id"])
    
    return updated_user

@api_router.get("/search/vehicle/{vehicle_number}")
async def search_by_vehicle(vehicle_number: str, request: Request):
    await get_current_user(request)
    
    vehicle_number_upper = vehicle_number.upper().replace(" ", "")
    
    user = await db.users.find_one({
        "$or": [
            {"vehicle1_number": {"$regex": f"^{vehicle_number_upper}$", "$options": "i"}},
            {"vehicle2_number": {"$regex": f"^{vehicle_number_upper}$", "$options": "i"}},
            {"vehicle3_number": {"$regex": f"^{vehicle_number_upper}$", "$options": "i"}}
        ],
        "is_registered": True
    }, {"password_hash": 0})
    
    if not user:
        raise HTTPException(status_code=404, detail="No user found with this vehicle number")
    
    user["_id"] = str(user["_id"])
    return user

@api_router.post("/wallet/withdraw")
async def request_withdrawal(request: Request, data: WithdrawalRequest):
    user = await get_current_user(request)
    user_id = user["_id"]
    
    if user.get("wallet_balance", 0) < 100:
        raise HTTPException(status_code=400, detail="Minimum withdrawal amount is 100 Rs")
    
    if data.amount > user.get("wallet_balance", 0):
        raise HTTPException(status_code=400, detail="Insufficient balance")
    
    withdrawal_doc = {
        "user_id": user_id,
        "username": user.get("username"),
        "email": user.get("email"),
        "upi_id": data.upi_id,
        "amount": data.amount,
        "status": "pending",
        "requested_at": datetime.now(timezone.utc)
    }
    
    await db.withdrawal_requests.insert_one(withdrawal_doc)
    
    await db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$inc": {"wallet_balance": -data.amount}}
    )
    
    return {"message": "Withdrawal request submitted. You will receive payment manually.", "status": "pending"}

@api_router.get("/wallet/balance")
async def get_wallet_balance(request: Request):
    user = await get_current_user(request)
    return {"balance": user.get("wallet_balance", 0.0)}

@app.on_event("startup")
async def startup_event():
    await db.users.create_index("username", unique=True)
    await db.users.create_index("email", unique=True)
    await db.users.create_index("referral_code", unique=True)
    await db.login_attempts.create_index("identifier")
    
    os.makedirs("/app/memory", exist_ok=True)
    with open("/app/memory/test_credentials.md", "w") as f:
        f.write("# Test Credentials\n\n")
        f.write("## Test User\n")
        f.write("- Username: testuser\n")
        f.write("- Password: testpass123\n")
        f.write("- Email: test@example.com\n\n")
        f.write("## Auth Endpoints\n")
        f.write("/api/auth/register\n")
        f.write("/api/auth/login\n")
        f.write("/api/auth/me\n")
        f.write("/api/auth/logout\n")

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=[os.environ.get('REACT_APP_BACKEND_URL', '*')],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()