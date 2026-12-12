from pydantic import BaseModel
from typing import Optional

class RepuestoModelo(BaseModel):
    nombre: str
    moto: str
    modelo: str
    precio: float
    agotado: bool = False
    imagen: Optional[str] = ""
    # 👇 AGREGAR ESTAS 4 LÍNEAS:
    sku: Optional[str] = ""
    descripcion: Optional[str] = ""
    stock_actual: int = 15
    stock_minimo: int = 4