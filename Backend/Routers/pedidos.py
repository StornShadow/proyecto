from fastapi import APIRouter
from database import get_connection
from Models.pedido import PedidoCrearModelo

router = APIRouter(prefix="/api/pedidos", tags=["Pedidos"])

# 👇 ESTA ES LA FUNCIÓN NUEVA QUE DEBES AGREGARLE A PEDIDOS:
@router.post("")
def crear_pedido(p: PedidoCrearModelo):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO Pedidos (nombre_cliente, telefono, direccion, total, estado)
        OUTPUT INSERTED.id
        VALUES (?, ?, ?, ?, 'COMPLETADO')
    """, (p.nombre, p.telefono, p.direccion, p.total))
    pedido_id = cursor.fetchone()[0]

    for item in p.items:
        cursor.execute("""
            INSERT INTO Detalles_Pedido (pedido_id, repuesto_id, repuesto_nombre, cantidad, precio_unitario)
            VALUES (?, ?, ?, ?, ?)
        """, (pedido_id, item.id, item.nombre, item.cantidad, item.precio))

        # Descuenta stock físico
        cursor.execute("""
            UPDATE Repuestos 
            SET stock_actual = CASE WHEN stock_actual >= ? THEN stock_actual - ? ELSE 0 END
            WHERE id = ?
        """, (item.cantidad, item.cantidad, item.id))

        # Guarda registro en Kardex
        cursor.execute("""
            INSERT INTO Movimientos_Inventario (repuesto_id, tipo, cantidad, motivo)
            VALUES (?, 'VENTA', ?, ?)
        """, (item.id, item.cantidad, f"Venta en Pedido #{pedido_id}"))

    conn.commit()
    conn.close()
    return {"mensaje": "Pedido registrado exitosamente", "pedido_id": pedido_id}

# [ESTE GET YA LO TENÍAS - SE QUEDA TAL CUAL]:
@router.get("")
def listar_pedidos():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id, nombre_cliente, telefono, direccion, total, fecha FROM Pedidos ORDER BY id DESC")
    pedidos = cursor.fetchall()

    resultado = []
    for p in pedidos:
        cursor.execute("SELECT id, repuesto_nombre, cantidad, precio_unitario FROM Detalles_Pedido WHERE pedido_id = ?", (p[0],))
        detalles = [
            {"id": d[0], "repuesto_nombre": d[1], "cantidad": d[2], "precio_unitario": float(d[3])}
            for d in cursor.fetchall()
        ]
        resultado.append({
            "id": p[0], "nombre_cliente": p[1], "telefono": p[2], "direccion": p[3],
            "total": float(p[4]), "fecha": str(p[5]), "detalles": detalles
        })

    conn.close()
    return resultado