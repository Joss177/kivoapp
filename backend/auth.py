import os
from datetime import datetime, timedelta, timezone

import bcrypt
import jwt

SECRET_KEY = os.getenv("JWT_SECRET_KEY", "cambia_esta_llave_en_produccion")
ALGORITHM = "HS256"
EXPIRACION_MINUTOS = 60 * 8  # 8 horas


def hash_contrasena(contrasena_plana: str) -> str:
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(contrasena_plana.encode("utf-8"), salt).decode("utf-8")


def verificar_contrasena(contrasena_plana: str, contrasena_hash: str) -> bool:
    return bcrypt.checkpw(
        contrasena_plana.encode("utf-8"),
        contrasena_hash.encode("utf-8"),
    )


def crear_token(datos: dict) -> str:
    a_codificar = datos.copy()
    expira = datetime.now(timezone.utc) + timedelta(minutes=EXPIRACION_MINUTOS)
    a_codificar.update({"exp": expira})
    return jwt.encode(a_codificar, SECRET_KEY, algorithm=ALGORITHM)


def decodificar_token(token: str) -> dict | None:
    try:
        return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None