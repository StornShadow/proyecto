import { useState } from 'react';
import { X, ShoppingCart, Tag, Box } from 'lucide-react';
import type { Repuesto } from '../datos/Tipos';

interface Props {
  producto: Repuesto | null;
  alCerrar: () => void;
  alAgregarAlCarro: (producto: Repuesto, cantidad: number) => void;
  soloVisualizacion?: boolean;
}

export default function FichaProducto({
  producto,
  alCerrar,
  alAgregarAlCarro,
  soloVisualizacion = false,
}: Props) {
  const [cantidad, setCantidad] = useState(1);

  if (!producto) return null;

  const estaAgotado = producto.agotado || producto.stock_actual <= 0;
  const stockCritico = !estaAgotado && producto.stock_actual <= producto.stock_minimo;

  return (
    <div style={{
      position: 'fixed', inset: 0,
      backgroundColor: 'rgba(2, 6, 23, 0.88)',
      backdropFilter: 'blur(8px)',
      zIndex: 350,
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      padding: '16px'
    }}>
      <div style={{
        backgroundColor: '#0f172a',
        border: '1px solid #334155',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '850px',
        maxHeight: '90vh',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* ENCABEZADO */}
        <div style={{ padding: '14px 20px', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Tag size={18} color="#f97316" />
            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>SKU: {producto.sku || `REP-${producto.id}`}</span>
          </div>
          <button onClick={alCerrar} style={{ background: '#1e293b', border: '1px solid #475569', color: '#fff', borderRadius: '8px', padding: '6px 10px', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* CONTENIDO */}
        <div style={{ padding: '24px', display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px' }}>
          {/* FOTO Y BADGE DE ESTADO */}
          <div>
            <div style={{ width: '100%', height: '240px', backgroundColor: '#020617', borderRadius: '12px', border: '1px solid #1e293b', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {producto.imagen ? (
                <img src={producto.imagen} alt={producto.nombre} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              ) : (
                <span style={{ fontSize: '3rem', fontWeight: 'bold', color: '#334155' }}>{producto.moto[0]}</span>
              )}
            </div>

            <div style={{
              marginTop: '12px', padding: '8px', borderRadius: '8px', textAlign: 'center',
              fontWeight: 'bold', fontSize: '0.85rem',
              backgroundColor: estaAgotado ? '#ef444422' : stockCritico ? '#eab30822' : '#22c55e22',
              color: estaAgotado ? '#ef4444' : stockCritico ? '#eab308' : '#22c55e',
              border: `1px solid ${estaAgotado ? '#ef4444' : stockCritico ? '#eab308' : '#22c55e'}`
            }}>
              {estaAgotado ? 'Agotado (0 unidades)' : stockCritico ? `¡Últimas ${producto.stock_actual} unidades!` : `En Stock (${producto.stock_actual} disponibles)`}
            </div>
          </div>

          {/* DETALLES Y COMPRA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <span style={{ backgroundColor: '#1e293b', color: '#f97316', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                {producto.moto} ({producto.modelo})
              </span>
              <h2 style={{ color: '#f8fafc', fontSize: '1.4rem', margin: '8px 0 4px' }}>{producto.nombre}</h2>
              <p style={{ color: '#f97316', fontSize: '1.7rem', fontWeight: 'bold', margin: 0 }}>C${producto.precio}</p>
            </div>

            <div style={{ background: '#020617', border: '1px solid #1e293b', borderRadius: '10px', padding: '14px' }}>
              <h4 style={{ color: '#cbd5e1', fontSize: '0.85rem', margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Box size={16} color="#94a3b8" /> Descripción del Repuesto
              </h4>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
                {producto.descripcion || 'Sin descripción detallada registrada para este repuesto.'}
              </p>
            </div>

            {!soloVisualizacion && !estaAgotado ? (
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', background: '#020617', border: '1px solid #334155', borderRadius: '8px' }}>
                  <button onClick={() => setCantidad(Math.max(1, cantidad - 1))} style={{ background: 'transparent', border: 'none', color: '#fff', padding: '8px 12px', cursor: 'pointer' }}>-</button>
                  <span style={{ color: '#fff', fontWeight: 'bold', padding: '0 6px' }}>{cantidad}</span>
                  <button onClick={() => setCantidad(Math.min(producto.stock_actual, cantidad + 1))} style={{ background: 'transparent', border: 'none', color: '#fff', padding: '8px 12px', cursor: 'pointer' }}>+</button>
                </div>

                <button
                  onClick={() => alAgregarAlCarro(producto, cantidad)}
                  style={{
                    flex: 1, backgroundColor: '#f97316', color: '#020617',
                    border: 'none', borderRadius: '8px', padding: '12px',
                    fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                  }}
                >
                  <ShoppingCart size={18} />
                  <span>Agregar C${producto.precio * cantidad}</span>
                </button>
              </div>
            ) : !soloVisualizacion ? (
              <div style={{ background: '#ef444422', border: '1px solid #ef4444', color: '#f87171', padding: '12px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                Este producto no se puede agregar porque no hay existencias en bodega.
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
