import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, DollarSign, PackageCheck, Eye } from 'lucide-react';
import type { ResumenDashboard } from '../datos/Tipos';

interface Props {
  alSeleccionarProducto: (id: number) => void;
}

export default function DashboardAdmin({ alSeleccionarProducto }: Props) {
  const [datos, setDatos] = useState<ResumenDashboard | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/dashboard/metricas')
      .then((res) => res.json())
      .then((data) => {
        setDatos(data);
        setCargando(false);
      })
      .catch(() => setCargando(false));
  }, []);

  if (cargando) return <p style={{ color: '#94a3b8', padding: '20px' }}>Cargando analítica...</p>;
  if (!datos) return <p style={{ color: '#ef4444', padding: '20px' }}>Error al conectar con las métricas.</p>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* TARJETAS KPI */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
        <div style={{ background: '#020617', border: '1px solid #1e293b', padding: '16px', borderRadius: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.85rem' }}>
            <span>Ingresos Totales</span>
            <DollarSign size={18} color="#22c55e" />
          </div>
          <h3 style={{ color: '#fff', fontSize: '1.4rem', margin: '8px 0 0' }}>C${datos.total_ventas_dinero.toLocaleString()}</h3>
        </div>

        <div style={{ background: '#020617', border: '1px solid #1e293b', padding: '16px', borderRadius: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.85rem' }}>
            <span>Total Pedidos</span>
            <PackageCheck size={18} color="#38bdf8" />
          </div>
          <h3 style={{ color: '#fff', fontSize: '1.4rem', margin: '8px 0 0' }}>{datos.total_pedidos}</h3>
        </div>

        <div style={{ background: '#020617', border: '1px solid #1e293b', padding: '16px', borderRadius: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.85rem' }}>
            <span>Stock Bajo / Crítico</span>
            <AlertTriangle size={18} color="#eab308" />
          </div>
          <h3 style={{ color: '#eab308', fontSize: '1.4rem', margin: '8px 0 0' }}>{datos.productos_stock_bajo} repuestos</h3>
        </div>
      </div>

      {/* TABLAS MÁS Y MENOS VENDIDOS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
        {/* MÁS VENDIDOS */}
        <div style={{ background: '#020617', border: '1px solid #1e293b', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <TrendingUp size={20} color="#22c55e" />
            <h4 style={{ color: '#fff', margin: 0 }}>🔥 Más Vendidos</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {datos.mas_vendidos.length === 0 ? <p style={{ color: '#64748b', fontSize: '0.85rem' }}>Sin ventas registradas aún.</p> : (
              datos.mas_vendidos.map((prod, idx) => (
                <div key={prod.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', padding: '10px 12px', borderRadius: '8px', border: '1px solid #1e293b' }}>
                  <div>
                    <span style={{ color: '#f97316', fontWeight: 'bold', marginRight: '6px' }}>#{idx + 1}</span>
                    <strong style={{ color: '#f8fafc', fontSize: '0.85rem' }}>{prod.nombre}</strong>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.75rem' }}>{prod.moto} ({prod.modelo})</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ color: '#22c55e', fontWeight: 'bold', fontSize: '0.8rem' }}>{prod.total_vendido} vendidos</span>
                    <button onClick={() => alSeleccionarProducto(prod.id)} style={{ background: '#1e293b', border: 'none', color: '#38bdf8', padding: '5px', borderRadius: '6px', cursor: 'pointer' }}>
                      <Eye size={15} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* MENOS VENDIDOS */}
        <div style={{ background: '#020617', border: '1px solid #1e293b', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <TrendingDown size={20} color="#ef4444" />
            <h4 style={{ color: '#fff', margin: 0 }}>❄️ Menos Vendidos</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {datos.menos_vendidos.map((prod) => (
              <div key={prod.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', padding: '10px 12px', borderRadius: '8px', border: '1px solid #1e293b' }}>
                <div>
                  <strong style={{ color: '#f8fafc', fontSize: '0.85rem' }}>{prod.nombre}</strong>
                  <p style={{ margin: 0, color: '#64748b', fontSize: '0.75rem' }}>{prod.moto} ({prod.modelo})</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: prod.total_vendido === 0 ? '#ef4444' : '#eab308', fontWeight: 'bold', fontSize: '0.8rem' }}>
                    {prod.total_vendido} vendidos
                  </span>
                  <button onClick={() => alSeleccionarProducto(prod.id)} style={{ background: '#1e293b', border: 'none', color: '#38bdf8', padding: '5px', borderRadius: '6px', cursor: 'pointer' }}>
                    <Eye size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
