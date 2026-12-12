from fastapi import APIRouter, HTTPException
from database import get_connection
from Models.usuario import LoginDTO, UsuarioCreate, SesionDTO

router = APIRouter(prefix="/api/auth", tags=["Autenticacion"])

@router.post("/login", response_model=SesionDTO)
def login(datos: LoginDTO):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT id, nombre, usuario, rol FROM Usuarios WHERE usuario = ? AND password = ?",
        (datos.usuario, datos.password)
    )
    user = cursor.fetchone()
    conn.close()

    if not user:
        raise HTTPException(status_code=401, detail="Usuario o contraseña incorrectos")

    return {
        "id": user[0],
        "nombre": user[1],
        "usuario": user[2],
        "rol": user[3],
        "token": f"token-{user[0]}-{user[3]}"
    }

@router.post("/registro")
def registro(datos: UsuarioCreate):
    conn = get_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            "INSERT INTO Usuarios (nombre, usuario, password, rol) VALUES (?, ?, ?, ?)",
            (datos.nombre, datos.usuario, datos.password, datos.rol)
        )
        conn.commit()
    except Exception:
        conn.close()
        raise HTTPException(status_code=400, detail="El usuario ya existe")
    
    conn.close()
    return {"mensaje": "Usuario creado exitosamente"}