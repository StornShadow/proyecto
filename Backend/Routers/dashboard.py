from fastapi import APIRouter
from database import get_connection
from Models.dashboard import ResumenDashboard

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])

@router.get("/metricas", response_model=ResumenDashboard)
def metricas_dashboard():
    conn = get_connection()
    cursor = conn.cursor()

    # 1. Top 5 Más Vendidos
    cursor.execute("""
        SELECT TOP 5 r.id, r.nombre, r.moto, r.modelo, r.precio, r.stock_actual,
               COALESCE(SUM(dp.cantidad), 0) AS total_vendido
        FROM Repuestos r
        INNER JOIN Detalles_Pedido dp ON r.id = dp.repuesto_id
        GROUP BY r.id, r.nombre, r.moto, r.modelo, r.precio, r.stock_actual
        ORDER BY total_vendido DESC
    """)
    mas_vendidos = [
        {"id": row[0], "nombre": row[1], "moto": row[2], "modelo": row[3],
         "precio": float(row[4]), "stock_actual": int(row[5]), "total_vendido": int(row[6])}
        for row in cursor.fetchall()
    ]

    # 2. Top 5 Menos Vendidos
    cursor.execute("""
        SELECT TOP 5 r.id, r.nombre, r.moto, r.modelo, r.precio, r.stock_actual,
               COALESCE(SUM(dp.cantidad), 0) AS total_vendido
        FROM Repuestos r
        LEFT JOIN Detalles_Pedido dp ON r.id = dp.repuesto_id
        GROUP BY r.id, r.nombre, r.moto, r.modelo, r.precio, r.stock_actual
        ORDER BY total_vendido ASC, r.stock_actual DESC
    """)
    menos_vendidos = [
        {"id": row[0], "nombre": row[1], "moto": row[2], "modelo": row[3],
         "precio": float(row[4]), "stock_actual": int(row[5]), "total_vendido": int(row[6])}
        for row in cursor.fetchall()
    ]

    cursor.execute("SELECT COALESCE(SUM(total), 0), COUNT(*) FROM Pedidos")
    row_pedidos = cursor.fetchone()

    cursor.execute("SELECT COUNT(*) FROM Repuestos WHERE stock_actual <= stock_minimo")
    stock_critico = cursor.fetchone()[0]

    conn.close()
    return {
        "total_ventas_dinero": float(row_pedidos[0]),
        "total_pedidos": int(row_pedidos[1]),
        "productos_stock_bajo": int(stock_critico),
        "mas_vendidos": mas_vendidos,
        "menos_vendidos": menos_vendidos
    }