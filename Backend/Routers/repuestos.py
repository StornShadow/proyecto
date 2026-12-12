from fastapi import APIRouter
from database import get_connection
from Models.repuesto import RepuestoModelo

router = APIRouter(prefix="/api/repuestos", tags=["Repuestos"])

@router.get("")
def listar_repuestos():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, nombre, moto, modelo, precio, agotado, 
               COALESCE(imagen, ''), COALESCE(sku, ''), 
               COALESCE(descripcion, ''), COALESCE(stock_actual, 0), 
               COALESCE(stock_minimo, 4)
        FROM Repuestos
        ORDER BY id DESC
    """)
    filas = cursor.fetchall()
    conn.close()

    return [
        {
            "id": f[0], "nombre": f[1], "moto": f[2], "modelo": f[3],
            "precio": float(f[4]), "agotado": bool(f[5]), "imagen": f[6],
            "sku": f[7], "descripcion": f[8], "stock_actual": int(f[9]),
            "stock_minimo": int(f[10])
        }
        for f in filas
    ]

@router.post("")
def crear_repuesto(r: RepuestoModelo):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO Repuestos (nombre, moto, modelo, precio, agotado, imagen, sku, descripcion, stock_actual, stock_minimo)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (r.nombre, r.moto, r.modelo, r.precio, (1 if r.stock_actual <= 0 else 0), r.imagen, r.sku, r.descripcion, r.stock_actual, r.stock_minimo))
    conn.commit()
    conn.close()
    return {"mensaje": "Repuesto creado exitosamente"}

@router.put("/{id}")
def actualizar_repuesto(id: int, r: RepuestoModelo):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        UPDATE Repuestos
        SET nombre=?, moto=?, modelo=?, precio=?, imagen=?, sku=?, descripcion=?, stock_actual=?, stock_minimo=?, agotado=?
        WHERE id=?
    """, (
        r.nombre, r.moto, r.modelo, r.precio, r.imagen, r.sku, r.descripcion,
        r.stock_actual, r.stock_minimo, 1 if r.stock_actual <= 0 else 0, id
    ))
    conn.commit()
    conn.close()
    return {"mensaje": "Repuesto actualizado"}

@router.delete("/{id}")
def eliminar_repuesto(id: int):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM Repuestos WHERE id=?", (id,))
    conn.commit()
    conn.close()
    return {"mensaje": "Repuesto eliminado"}