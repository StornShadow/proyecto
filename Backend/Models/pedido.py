from pydantic import BaseModel
from typing import List

class ItemPedido(BaseModel):
    id: int
    nombre: str
    precio: float
    cantidad: int

class PedidoCrearModelo(BaseModel):
    nombre: str
    telefono: str
    direccion: str
    total: float
    items: List[ItemPedido]