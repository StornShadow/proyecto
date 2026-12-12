import { useState } from 'react';
import { PlusCircle, Eye, Pencil, Trash2 } from 'lucide-react';
import type { Repuesto } from '../datos/Tipos';

interface Props {
  repuestos: Repuesto[];
  alRecargar: () => void;
  alSeleccionarProducto: (id: number) => void;
  alEditar: (repuesto: Repuesto) => void;
  alEliminar?: (id: number) => void;
}

export default function GestionInventario({
  repuestos,
  alRecargar,
  alSeleccionarProducto,
  alEditar,
  alEliminar,
}: Props) {
  const [repuestoId, setRepuestoId] = useState<number | null>(null);
  const [cantidad, setCantidad] = useState<number>(10);
  const [motivo, setMotivo] = useState<string>('Compra a proveedor');

  const guardarEntrada = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repuestoId) return;

    try {
      const res = await fetch('http://localhost:8000/api/inventario/movimiento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repuesto_id: repuestoId, tipo: 'ENTRADA', cantidad: Number(cantidad), motivo })
      });
      if (res.ok) {
        alert('Stock agregado exitosamente. El producto se ha reactivado automáticamente si estaba agotado.');
        setRepuestoId(null);
        alRecargar();
      }
    } catch {
      alert('Error al registrar inventario');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* FORMULARIO DE ENTRADA RÁPIDA */}
      {repuestoId && (
        <form onSubmit={guardarEntrada} style={{ background: '#020617', border: '1px solid #f97316', borderRadius: '8px', padding: '12px', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <strong style={{ color: '#fff', fontSize: '0.85rem' }}>➕ Reabastecer repuesto #{repuestoId}:</strong>
          <input type="number" min="1" value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))} placeholder="Cant." style={{ width: '80px', padding: '6px', borderRadius: '6px', background: '#0f172a', border: '1px solid #334155', color: '#fff' }} />
          <input type="text" value={motivo} onChange={(e) => setMotivo(e.target.value)} placeholder="Motivo" style={{ flex: 1, padding: '6px', borderRadius: '6px', background: '#0f172a', border: '1px solid #334155', color: '#fff' }} />
          <button type="submit" style={{ background: '#22c55e', color: '#000', border: 'none', padding: '6px 12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Guardar</button>
          <button type="button" onClick={() => setRepuestoId(null)} style={{ background: '#334155', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer' }}>Cancelar</button>
        </form>
      )}

      {/* TABLA DE INVENTARIO */}
      <table style={{ width: '100%', borderCollapse: 'collapse', color: '#f8fafc' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #334155', color: '#94a3b8', fontSize: '0.85rem', textAlign: 'left' }}>
            <th style={{ padding: '8px' }}>Producto</th>
            <th style={{ padding: '8px' }}>Moto/Modelo</th>
            <th style={{ padding: '8px' }}>Precio</th>
            <th style={{ padding: '8px' }}>Stock</th>
            <th style={{ padding: '8px' }}>Estado</th>
            <th style={{ padding: '8px', textAlign: 'right' }}>Acción</th>
          </tr>
        </thead>
        <tbody>
          {repuestos.map((r) => {
            const esAgotado = r.stock_actual <= 0 || r.agotado;
            const esCritico = !esAgotado && r.stock_actual <= r.stock_minimo;

            return (
              <tr key={r.id} style={{ borderBottom: '1px solid #1e293b' }}>
                <td style={{ padding: '10px 8px', fontWeight: 600 }}>{r.nombre}</td>
                <td style={{ padding: '10px 8px', color: '#cbd5e1' }}>{r.moto} ({r.modelo})</td>
                <td style={{ padding: '10px 8px', color: '#f97316', fontWeight: 'bold' }}>C${r.precio}</td>
                <td style={{ padding: '10px 8px', fontWeight: 'bold' }}>{r.stock_actual} uds.</td>
                <td style={{ padding: '10px 8px' }}>
                  <span style={{
                    padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600,
                    backgroundColor: esAgotado ? '#ef444422' : esCritico ? '#eab30822' : '#22c55e22',
                    color: esAgotado ? '#ef4444' : esCritico ? '#eab308' : '#22c55e',
                    border: `1px solid ${esAgotado ? '#ef4444' : esCritico ? '#eab308' : '#22c55e'}`
                  }}>
                    {esAgotado ? 'Agotado' : esCritico ? 'Reabastecer' : 'Disponible'}
                  </span>
                </td>
                <td style={{ padding: '10px 8px', textAlign: 'right', display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                  <button onClick={() => setRepuestoId(r.id)} style={{ background: '#1e293b', border: '1px solid #334155', color: '#22c55e', padding: '5px 8px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
                    <PlusCircle size={14} /> Entrada
                  </button>
                  <button
                    onClick={() => alEditar(r)}
                    title={`Editar ${r.nombre}`}
                    aria-label={`Editar ${r.nombre}`}
                    style={{ background: '#1e293b', border: '1px solid #334155', color: '#f97316', padding: '5px 8px', borderRadius: '6px', cursor: 'pointer' }}
                  >
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => alSeleccionarProducto(r.id)} style={{ background: '#1e293b', border: '1px solid #334155', color: '#38bdf8', padding: '5px 8px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.75rem' }}>
                    <Eye size={14} />
                  </button>
                  {alEliminar && (
                    <button onClick={() => alEliminar(r.id)} title="Eliminar repuesto" style={{ background: '#1e293b', border: '1px solid #334155', color: '#f87171', padding: '5px 8px', borderRadius: '6px', cursor: 'pointer' }}>
                      <Trash2 size={14} />
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
