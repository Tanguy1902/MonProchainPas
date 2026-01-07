
import asyncio
from sqlalchemy.ext.asyncio import create_async_engine
from database import Base, DATABASE_URL
from models.db import University, Program


from auth import get_password_hash

async def seed_db():
    print("Creating database tables...")
    engine = create_async_engine(DATABASE_URL, echo=True)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    # We will just create tables for now. 
    # Real data seeding can be done via API or a separate script later if needed.
    # But let's add at least one university for testing.
    
    from sqlalchemy.orm import sessionmaker
    from sqlalchemy.ext.asyncio import AsyncSession
    
    async_session = sessionmaker(engine, expire_on_commit=False, class_=AsyncSession)
    
    async with async_session() as session:
        # Check if exists
        from sqlalchemy import select
        result = await session.execute(select(University).where(University.name == "Université d'Antananarivo"))
        if result.scalars().first():
            print("Database already seeded.")
            return

        print("Seeding data...")
        
        # Univ 1
        univ_tana = University(
            name="Université d'Antananarivo",
            email="contact@univ-tana.mg",
            password_hash=get_password_hash("secret"),
            description="La plus grande université publique de Madagascar.",
            location="Ankatso, Antananarivo",
            logo_url="https://upload.wikimedia.org/wikipedia/fr/4/46/Logo_Université_d%27Antananarivo.png",
            status="approved"
        )
        
        # Univ 2
        univ_nord = University(
            name="Université d'Antsiranana",
            email="contact@univ-antsiranana.mg",
            password_hash=get_password_hash("secret"),
            description="Université spécialisée en sciences et technologies.",
            location="Antsiranana",
            status="approved"
        )

        session.add_all([univ_tana, univ_nord])
        await session.flush() # to get IDs

        # Programs matching our 21 labels + others
        programs = [
            Program(university_id=univ_tana.id, name="Licence en Informatique", category="Informatique", description="Formation générale en développement et réseaux."),
            Program(university_id=univ_tana.id, name="Master en Droit Privé", category="Droit", description="Spécialisation en droit des affaires."),
            Program(university_id=univ_tana.id, name="Licence Gestion", category="Comptabilité", description="Bases de la comptabilité et finance."),
            Program(university_id=univ_tana.id, name="Master en Data Science", category="Informatique", description="Formation avancée en Big Data, IA et Machine Learning."),
            
            Program(university_id=univ_nord.id, name="Ingénierie Informatique", category="Informatique", description="Cursus ingénieur en 5 ans."),
            Program(university_id=univ_nord.id, name="Architecture Navale", category="Ingénierie", description="Conception de navires."),
        ]
        
        session.add_all(programs)
        
        # Admin User
        from models.db import Admin
        result = await session.execute(select(Admin).where(Admin.email == "admin@monprochainpas.mg"))
        if not result.scalars().first():
             admin = Admin(
                 email="admin@monprochainpas.mg",
                 password_hash=get_password_hash("admin123")
             )
             session.add(admin)

        await session.commit()
        print("Seeding complete!")

if __name__ == "__main__":
    asyncio.run(seed_db())
