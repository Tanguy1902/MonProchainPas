
from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship, Mapped, mapped_column
from database import Base

class University(Base):
    __tablename__ = "universities"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String, unique=True, index=True)
    email: Mapped[str] = mapped_column(String, unique=True)
    password_hash: Mapped[str] = mapped_column(String)
    description: Mapped[str] = mapped_column(Text, nullable=True)
    logo_url: Mapped[str] = mapped_column(String, nullable=True)
    location: Mapped[str] = mapped_column(String, nullable=True)
    website: Mapped[str] = mapped_column(String, nullable=True)
    status: Mapped[str] = mapped_column(String, default="pending") # pending, approved, rejected

    programs: Mapped[list["Program"]] = relationship(back_populates="university", cascade="all, delete-orphan")

class Admin(Base):
    __tablename__ = "admins"
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    email: Mapped[str] = mapped_column(String, unique=True)
    password_hash: Mapped[str] = mapped_column(String)

class Program(Base):
    __tablename__ = "programs"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    university_id: Mapped[int] = mapped_column(ForeignKey("universities.id"))
    name: Mapped[str] = mapped_column(String)
    category: Mapped[str] = mapped_column(String, index=True) # Matches the prediction (e.g. "Comptabilité")
    description: Mapped[str] = mapped_column(Text)
    duration: Mapped[str] = mapped_column(String, nullable=True) # e.g. "3 ans"
    degree: Mapped[str] = mapped_column(String, nullable=True) # e.g. "Licence"

    university: Mapped["University"] = relationship(back_populates="programs")

from datetime import datetime
class AnalyticsEvent(Base):
    __tablename__ = "analytics_events"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    university_id: Mapped[int] = mapped_column(ForeignKey("universities.id"), index=True)
    event_type: Mapped[str] = mapped_column(String) # impression, click
    timestamp: Mapped[datetime] = mapped_column(default=datetime.utcnow)
