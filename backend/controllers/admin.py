
from litestar import Controller, get, post, put
from litestar.di import Provide
from litestar.exceptions import NotFoundException, NotAuthorizedException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from database import get_db_session
from models.db import University, Program
from auth import authenticate_admin
import msgspec

class AdminLogin(msgspec.Struct):
    email: str
    password: str

class AdminController(Controller):
    path = "/admin"
    # dependencies inherited

    @post("/login")
    async def login(self, data: AdminLogin, db_session: AsyncSession) -> dict[str, int]:
        user = await authenticate_admin(db_session, data.email, data.password)
        if not user:
            raise NotAuthorizedException("Invalid credentials")
        return {"admin_id": user.id}

    @get("/stats")
    async def get_stats(self, db_session: AsyncSession) -> dict:
        # Total Universities
        result = await db_session.execute(select(func.count(University.id)))
        total_univs = result.scalars().first()
        
        # Pending
        result = await db_session.execute(select(func.count(University.id)).where(University.status == "pending"))
        pending_univs = result.scalars().first()

        # Total Programs
        result = await db_session.execute(select(func.count(Program.id)))
        total_programs = result.scalars().first()

        return {
            "total_universities": total_univs,
            "pending_universities": pending_univs,
            "total_programs": total_programs
        }

    @get("/universities")
    async def get_universities(self, db_session: AsyncSession) -> list[dict]:
        # Return list of universities with status
        result = await db_session.execute(select(University))
        univs = result.scalars().all()
        return [
            {"id": u.id, "name": u.name, "email": u.email, "status": u.status, "description": u.description}
            for u in univs
        ]

    @put("/universities/{university_id:int}/approve")
    async def approve_university(self, university_id: int, db_session: AsyncSession) -> dict:
        result = await db_session.execute(select(University).where(University.id == university_id))
        uni = result.scalars().first()
        if not uni:
            raise NotFoundException("University not found")
        
        uni.status = "approved"
        await db_session.commit()
        return {"message": "University approved"}

    @put("/universities/{university_id:int}/reject")
    async def reject_university(self, university_id: int, db_session: AsyncSession) -> dict:
        result = await db_session.execute(select(University).where(University.id == university_id))
        uni = result.scalars().first()
        if not uni:
            raise NotFoundException("University not found")
        
        uni.status = "rejected"
        await db_session.commit()
        return {"message": "University rejected"}
