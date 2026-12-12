from pydantic import BaseModel
from typing import Optional

class UsuarioBase(BaseModel):
    nombre: str
    usuario: str
    rol: str = "usuario"

class UsuarioCreate(UsuarioBase):
    password: str

class UsuarioDB(UsuarioBase):
    id: int
    fecha_registro: Optional[str] = None

class LoginDTO(BaseModel):
    usuario: str
    password: str

class SesionDTO(BaseModel):
    id: int
    nombre: str
    usuario: str
    rol: str
    token: str