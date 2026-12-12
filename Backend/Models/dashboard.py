from pydantic import BaseModel
from typing import List

class ProductoRanking(BaseModel):
    id: int
    nombre: str
    moto: str
    modelo: str
    precio: float
    stock_actual: int
    total_vendido: int

class ResumenDashboard(BaseModel):
    total_ventas_dinero: float
    total_pedidos: int
    productos_stock_bajo: int
    mas_vendidos: List[ProductoRanking]
    menos_vendidos: List[ProductoRanking]