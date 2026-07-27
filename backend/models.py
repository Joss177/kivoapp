from sqlalchemy import Column, Integer, String, Boolean
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100), nullable=False)
    usuario = Column(String(50), nullable=False, unique=True, index=True)
    contrasena = Column("contraseña", String(255), nullable=False)
    status = Column(Boolean, nullable=False, default=True)