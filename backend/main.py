from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import models
from sqlalchemy import func
import schemas
from database import engine, get_db, Base
from auth import hash_contrasena, verificar_contrasena, crear_token

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8443"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def raiz():
    return {"mensaje": "API funcionando"}


@app.post("/users", response_model=schemas.UserOut)
def crear_usuario(user: schemas.UserCreate, db: Session = Depends(get_db)):
    existente = db.query(models.User).filter(models.User.usuario == user.usuario).first()
    if existente:
        raise HTTPException(status_code=400, detail="El usuario ya existe")

    nuevo_usuario = models.User(
        nombre=user.nombre,
        usuario=user.usuario,
        contrasena=hash_contrasena(user.contrasena),
        status=True,
    )
    db.add(nuevo_usuario)
    db.commit()
    db.refresh(nuevo_usuario)
    return nuevo_usuario


@app.get("/users", response_model=list[schemas.UserOut])
def listar_usuarios(db: Session = Depends(get_db)):
    return db.query(models.User).all()


@app.post("/login", response_model=schemas.LoginResponse)
def login(datos: schemas.LoginRequest, db: Session = Depends(get_db)):
    usuario_db = db.query(models.User).filter(models.User.usuario == datos.usuario).first()

    credenciales_invalidas = HTTPException(
        status_code=401,
        detail="Usuario o contraseña incorrectos",
    )

    if not usuario_db:
        raise credenciales_invalidas

    if not verificar_contrasena(datos.contrasena, usuario_db.contrasena):
        raise credenciales_invalidas

    if not usuario_db.status:
        raise HTTPException(status_code=403, detail="Este usuario esta deshabilitado")

    token = crear_token({"sub": usuario_db.usuario, "id": usuario_db.id})

    return schemas.LoginResponse(
        access_token=token,
        usuario=usuario_db.usuario,
        nombre=usuario_db.nombre,
    )


@app.post("/cajas", response_model=schemas.CajaOut)
def crear_caja(caja: schemas.CajaCreate, db: Session = Depends(get_db)):
    nueva_caja = models.Caja(tipo=caja.tipo, color=caja.color)
    db.add(nueva_caja)
    db.commit()
    db.refresh(nueva_caja)
    return nueva_caja


@app.get("/cajas", response_model=list[schemas.CajaOut])
def listar_cajas(db: Session = Depends(get_db)):
    return db.query(models.Caja).order_by(models.Caja.fecha_deteccion.desc()).all()


@app.get("/cajas/conteo")
def conteo_cajas(db: Session = Depends(get_db)):
    resultados = (
        db.query(models.Caja.color, func.count(models.Caja.id))
        .group_by(models.Caja.color)
        .all()
    )
    return {color: cantidad for color, cantidad in resultados}