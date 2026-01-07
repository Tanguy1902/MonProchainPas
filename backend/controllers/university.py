
from litestar import Controller, get, post, delete, put
from litestar.di import Provide
from litestar.exceptions import HTTPException, NotFoundException, NotAuthorizedException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from database import get_db_session
from models.db import University, Program
from auth import get_password_hash, authenticate_university
import msgspec

class UniversityLogin(msgspec.Struct):
    email: str
    password: str

class ProgramCreate(msgspec.Struct):
    name: str
    category: str
    description: str
    duration: str | None = None
    degree: str | None = None

class UniversityRegister(msgspec.Struct):
    name: str
    email: str
    password: str
    description: str
    location: str

class UniversityController(Controller):
    path = "/university"
    # dependencies = {"db_session": Provide(get_db_session)} # Inherited from app

    @post("/register")
    async def register(self, data: UniversityRegister, db_session: AsyncSession) -> dict:
        # Check if email exists
        result = await db_session.execute(select(University).where(University.email == data.email))
        if result.scalars().first():
            raise HTTPException(status_code=400, detail="Email déjà utilisé")
            
        new_univ = University(
            name=data.name,
            email=data.email,
            password_hash=get_password_hash(data.password),
            description=data.description,
            location=data.location,
            status="pending"
        )
        db_session.add(new_univ)
        await db_session.commit()
        return {"message": "Inscription réussie. En attente de validation."}

    @post("/login")
    async def login(self, data: UniversityLogin, db_session: AsyncSession) -> dict[str, int]:
        user = await authenticate_university(db_session, data.email, data.password)
        if not user:
             raise NotAuthorizedException("Invalid credentials")
        
        if user.status != "approved":
             raise NotAuthorizedException("Compte en attente de validation ou rejeté.")

        # In a real app, return JWT. Here, return ID for simple client-side session.
        return {"university_id": user.id}

    @get("/{university_id:int}/programs")
    async def get_programs(self, university_id: int, db_session: AsyncSession) -> list[dict]:
        stmt = select(Program).where(Program.university_id == university_id)
        result = await db_session.execute(stmt)
        programs = result.scalars().all()
        return [
            {"id": p.id, "name": p.name, "category": p.category, "description": p.description, "duration": p.duration, "degree": p.degree}
            for p in programs
        ]

    @post("/{university_id:int}/programs")
    async def create_program(self, university_id: int, data: ProgramCreate, db_session: AsyncSession) -> dict:
        # Verify university exists
        result = await db_session.execute(select(University).where(University.id == university_id))
        uni = result.scalars().first()
        if not uni:
            raise NotFoundException("University not found")

        prog = Program(
            university_id=university_id,
            name=data.name,
            category=data.category,
            description=data.description,
            duration=data.duration,
            degree=data.degree
        )
        db_session.add(prog)
        await db_session.commit()
        return {"message": "Program created", "id": prog.id}
    
    @delete("/{university_id:int}/programs/{program_id:int}", status_code=200)
    async def delete_program(self, university_id: int, program_id: int, db_session: AsyncSession) -> dict:
        stmt = select(Program).where(Program.id == program_id, Program.university_id == university_id)
        result = await db_session.execute(stmt)
        prog = result.scalars().first()
        
        if not prog:
            raise NotFoundException("Program not found")
            
        await db_session.delete(prog)
        await db_session.commit()
        return {"message": "Program deleted"}

    @post("/track")
    async def track_event(self, data: dict, db_session: AsyncSession) -> dict:
        # data: { university_id: 1, event_type: "impression" | "click" }
        from models.db import AnalyticsEvent
        # Basic validation
        if "university_id" not in data or "event_type" not in data:
            return {"status": "ignored"}
            
        event = AnalyticsEvent(
            university_id=data["university_id"],
            event_type=data["event_type"]
        )
        db_session.add(event)
        await db_session.commit()
        return {"status": "ok"}

    @get("/{university_id:int}/stats")
    async def get_stats(self, university_id: int, db_session: AsyncSession) -> dict:
        # Check auth ideally, but for now just public or assume ID is known
        # In real app: verify session matches university_id
        from models.db import AnalyticsEvent
        from sqlalchemy import func
        
        # Count impressions
        res_imp = await db_session.execute(
            select(func.count(AnalyticsEvent.id))
            .where(AnalyticsEvent.university_id == university_id, AnalyticsEvent.event_type == "impression")
        )
        impressions = res_imp.scalars().first()

        # Count clicks
        res_click = await db_session.execute(
            select(func.count(AnalyticsEvent.id))
            .where(AnalyticsEvent.university_id == university_id, AnalyticsEvent.event_type == "click")
        )
        clicks = res_click.scalars().first()
        
        return {"impressions": impressions, "clicks": clicks}

    @get("/programs/search")
    async def search_programs(
        self, 
        db_session: AsyncSession, 
        q: str | None = None, 
        category: str | None = None
    ) -> list[dict]:
        from models.db import Program
        from sqlalchemy import or_
        from sqlalchemy.orm import selectinload
        
        stmt = select(Program).options(selectinload(Program.university))
        
        if category:
            stmt = stmt.where(Program.category == category)
            
        if q:
            search = f"%{q}%"
            stmt = stmt.where(
                or_(
                    Program.name.ilike(search),
                    Program.description.ilike(search),
                    # Program.university.name.ilike(search) # Requires join or hybrid property for ilike on related
                )
            )
            
        result = await db_session.execute(stmt)
        programs = result.scalars().all()
        
        return [
            {
                "id": p.id,
                "name": p.name,
                "category": p.category,
                "description": p.description,
                "duration": p.duration,
                "degree": p.degree,
                "university": {
                    "id": p.university.id,
                    "name": p.university.name,
                    "location": p.university.location,
                    "logo_url": p.university.logo_url
                }
            }
            for p in programs
        ]
