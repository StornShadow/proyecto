from pydantic import BaseModel

class MovimientoModelo(BaseModel):
    repuesto_id: int
    tipo: str  # 'ENTRADA' o 'AJUSTE'
    cantidad: int
    motivo: str