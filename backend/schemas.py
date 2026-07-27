from datetime import datetime
from pydantic import BaseModel


class UserCreate(BaseModel):
    nombre: str
    usuario: str
    contrasena: str


class UserOut(BaseModel):
    id: int
    nombre: str
    usuario: str
    status: bool

    class Config:
        from_attributes = True


class LoginRequest(BaseModel):
    usuario: str
    contrasena: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    usuario: str
    nombre: str


class CajaCreate(BaseModel):
    tipo: str
    color: str


class CajaOut(BaseModel):
    id: int
    tipo: str
    color: str
    fecha_deteccion: datetime

    class Config:
        from_attributes = True