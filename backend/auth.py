
import bcrypt
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from models.db import University

def verify_password(plain_password, hashed_password):
    # bcrypt.checkpw requires bytes
    if isinstance(plain_password, str):
        plain_password = plain_password.encode('utf-8')
    if isinstance(hashed_password, str):
        hashed_password = hashed_password.encode('utf-8')
    return bcrypt.checkpw(plain_password, hashed_password)

def get_password_hash(password):
    if isinstance(password, str):
        password = password.encode('utf-8')
    # gensalt() generates a salt, hashpw hashes it
    return bcrypt.hashpw(password, bcrypt.gensalt()).decode('utf-8')

async def authenticate_university(session: AsyncSession, email: str, password: str) -> University | None:
    result = await session.execute(select(University).where(University.email == email))
    user = result.scalars().first()
    if not user:
        return None
    if not verify_password(password, user.password_hash):
        return None
    return user

async def authenticate_admin(session: AsyncSession, email: str, password: str):
    from models.db import Admin
    result = await session.execute(select(Admin).where(Admin.email == email))
    user = result.scalars().first()
    if not user:
        return None
    if not verify_password(password, user.password_hash):
        return None
    return user
