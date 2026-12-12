from pydantic import BaseModel
from typing import Optional

class DetallePedidoBase(BaseModel):
    repuesto_id: int
    repuesto_nombre: str
    cantidad: int
    precio_unitario: float

class DetallePedidoCreate(DetallePedidoBase):
    pass

class DetallePedidoDB(DetallePedidoBase):
    id: int
    pedido_id: Optional[int] = None