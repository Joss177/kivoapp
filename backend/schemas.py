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