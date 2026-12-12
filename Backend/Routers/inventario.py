from fastapi import APIRouter
from database import get_connection
from Models.inventario import MovimientoModelo

router = APIRouter(prefix="/api/inventario", tags=["Inventario"])

@router.post("/movimiento")
def registrar_movimiento(m: MovimientoModelo):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO Movimientos_Inventario (repuesto_id, tipo, cantidad, motivo)
        VALUES (?, ?, ?, ?)
    """, (m.repuesto_id, m.tipo, m.cantidad, m.motivo))

    if m.tipo == 'ENTRADA':
        cursor.execute("UPDATE Repuestos SET stock_actual = stock_actual + ? WHERE id = ?", (m.cantidad, m.repuesto_id))
    elif m.tipo == 'AJUSTE':
        cursor.execute("UPDATE Repuestos SET stock_actual = CASE WHEN stock_actual >= ? THEN stock_actual - ? ELSE 0 END WHERE id = ?", (m.cantidad, m.cantidad, m.repuesto_id))

    conn.commit()
    conn.close()
    return {"mensaje": "Inventario actualizado exitosamente"}