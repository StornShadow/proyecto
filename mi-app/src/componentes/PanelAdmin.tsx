import { useEffect, useState } from 'react';
import { Plus, Package, ShoppingBag, X, BarChart3 } from 'lucide-react';
import type { Repuesto } from '../datos/Tipos';
import CargadorImagen from './CargadorImagen';
import DashboardAdmin from './DashboardAdmin';
import GestionInventario from './GestionInventario';

interface PedidoDetalle {
  id: number;
  repuesto_nombre: string;
  cantidad: number;
  precio_unitario: number;
}

interface Pedido {
  id: number;
  nombre_cliente: string;
  telefono: string;
  direccion: string;
  total: number;
  fecha: string;
  detalles: PedidoDetalle[];
}

interface Props {
  repuestos: Repuesto[];
  alCerrar: () => void;
  alRecargar: () => void;
  alSeleccionarProducto: (id: number) => void;
}

export default function PanelAdmin({ repuestos, alCerrar, alRecargar, alSeleccionarProducto }: Props) {
  const [pestaña, setPestaña] = useState<'dashboard' | 'inventario' | 'nuevo' | 'pedidos'>('dashboard');
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  // Estados para nuevo repuesto
  const [nombre, setNombre] = useState('');
  const [moto, setMoto] = useState('');
  const [modelo, setModelo] = useState('');
  const [precio, setPrecio] = useState('');
  const [sku, setSku] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [stockActual, setStockActual] = useState(15);
  const [stockMinimo, setStockMinimo] = useState(4);
  const [imagenUrl, setImagenUrl] = useState('');
  const [repuestoEnEdicion, setRepuestoEnEdicion] = useState<Repuesto | null>(null);

  useEffect(() => {
    if (pestaña !== 'pedidos') return;

    let cancelado = false;
    fetch('http://localhost:8000/api/pedidos')
      .then((res) => {
        if (!res.ok) throw new Error('No se pudieron cargar los pedidos.');
        return res.json();
      })
      .then((data: Pedido[]) => {
        if (!cancelado) setPedidos(data);
      })
      .catch(() => {
        console.error('Error al cargar pedidos');
      });

    return () => {
      cancelado = true;
    };
  }, [pestaña]);

  const limpiarFormulario = () => {
    setNombre('');
    setMoto('');
    setModelo('');
    setPrecio('');
    setSku('');
    setDescripcion('');
    setStockActual(15);
    setStockMinimo(4);
    setImagenUrl('');
  };

  const editarRepuesto = (repuesto: Repuesto) => {
    setRepuestoEnEdicion(repuesto);
    setNombre(repuesto.nombre);
    setMoto(repuesto.moto);
    setModelo(repuesto.modelo);
    setPrecio(String(repuesto.precio));
    setSku(repuesto.sku ?? '');
    setDescripcion(repuesto.descripcion ?? '');
    setStockActual(repuesto.stock_actual);
    setStockMinimo(repuesto.stock_minimo);
    setImagenUrl(repuesto.imagen ?? '');
    setPestaña('nuevo');
  };

  const cancelarEdicion = () => {
    setRepuestoEnEdicion(null);
    limpiarFormulario();
    setPestaña('inventario');
  };

  const guardarRepuesto = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = repuestoEnEdicion
        ? `http://localhost:8000/api/repuestos/${repuestoEnEdicion.id}`
        : 'http://localhost:8000/api/repuestos';
      const res = await fetch(url, {
        method: repuestoEnEdicion ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          moto,
          modelo,
          precio: parseFloat(precio),
          sku,
          descripcion,
          stock_actual: Number(stockActual),
          stock_minimo: Number(stockMinimo),
          imagen: imagenUrl,
          agotado: Number(stockActual) <= 0
        })
      });
      if (!res.ok) {
        throw new Error(repuestoEnEdicion ? 'No se pudo actualizar el repuesto.' : 'No se pudo guardar el repuesto.');
      }

      alert(repuestoEnEdicion ? 'Repuesto actualizado exitosamente' : 'Repuesto guardado exitosamente');
      setRepuestoEnEdicion(null);
      limpiarFormulario();
      setPestaña('inventario');
      alRecargar();
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Error de conexión con el backend');
    }
  };

  const eliminar = async (id: number) => {
    if (!window.confirm('¿Deseas eliminar este repuesto de SQL Server?')) return;
    try {
      await fetch(`http://localhost:8000/api/repuestos/${id}`, { method: 'DELETE' });
      alRecargar();
    } catch {
      alert('Error al eliminar');
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(2, 6, 23, 0.85)', backdropFilter: 'blur(8px)', zIndex: 250, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '16px', width: '100%', maxWidth: '960px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* HEADER */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ margin: 0, color: '#f8fafc', fontSize: '1.25rem' }}>⚙️ Panel de Control & Administración</h2>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.75rem' }}>SQL Server + Inventario</p>
          </div>
          <button onClick={alCerrar} style={{ background: '#1e293b', border: '1px solid #475569', color: '#fff', borderRadius: '8px', padding: '6px 12px', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* PESTAÑAS */}
        <div style={{ display: 'flex', gap: '8px', padding: '10px 20px', background: '#020617', flexWrap: 'wrap' }}>
          <button onClick={() => setPestaña('dashboard')} style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: pestaña === 'dashboard' ? '#f97316' : '#1e293b', color: pestaña === 'dashboard' ? '#000' : '#fff' }}>
            <BarChart3 size={15} style={{ display: 'inline', marginRight: '6px' }} /> Dashboard
          </button>
          <button onClick={() => setPestaña('inventario')} style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: pestaña === 'inventario' ? '#f97316' : '#1e293b', color: pestaña === 'inventario' ? '#000' : '#fff' }}>
            <Package size={15} style={{ display: 'inline', marginRight: '6px' }} /> Inventario ({repuestos.length})
          </button>
          <button onClick={() => setPestaña('nuevo')} style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: pestaña === 'nuevo' ? '#f97316' : '#1e293b', color: pestaña === 'nuevo' ? '#000' : '#fff' }}>
            <Plus size={15} style={{ display: 'inline', marginRight: '6px' }} /> {repuestoEnEdicion ? 'Editar Repuesto' : 'Nuevo Repuesto'}
          </button>
          <button onClick={() => setPestaña('pedidos')} style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: pestaña === 'pedidos' ? '#f97316' : '#1e293b', color: pestaña === 'pedidos' ? '#000' : '#fff' }}>
            <ShoppingBag size={15} style={{ display: 'inline', marginRight: '6px' }} /> Pedidos Clientes
          </button>
        </div>

        {/* CONTENIDO SEGÚN PESTAÑA */}
        <div style={{ padding: '20px', overflowY: 'auto', flex: 1 }}>
          {pestaña === 'dashboard' && (
            <DashboardAdmin alSeleccionarProducto={alSeleccionarProducto} />
          )}

          {pestaña === 'inventario' && (
            <GestionInventario 
              repuestos={repuestos} 
              alRecargar={alRecargar} 
              alSeleccionarProducto={alSeleccionarProducto}
              alEditar={editarRepuesto}
              alEliminar={eliminar}
            />
          )}

          {pestaña === 'nuevo' && (
            <form onSubmit={guardarRepuesto} style={{ maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ margin: 0, color: '#f8fafc' }}>
                {repuestoEnEdicion ? `Editar ${repuestoEnEdicion.nombre}` : 'Crear nuevo repuesto'}
              </h3>
              <CargadorImagen
                key={repuestoEnEdicion?.id ?? 'nuevo'}
                imagenActual={repuestoEnEdicion?.imagen}
                alSubirImagen={(url) => setImagenUrl(url)}
              />

              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Nombre</label>
                <input required value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej: Bujía de iridio" style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Moto</label>
                  <input required value={moto} onChange={(e) => setMoto(e.target.value)} placeholder="Yamaha" style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff' }} />
                </div>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Modelo</label>
                  <input required value={modelo} onChange={(e) => setModelo(e.target.value)} placeholder="FZ16" style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Precio (C$)</label>
                  <input required type="number" step="0.01" value={precio} onChange={(e) => setPrecio(e.target.value)} placeholder="300" style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff' }} />
                </div>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Código SKU</label>
                  <input value={sku} onChange={(e) => setSku(e.target.value)} placeholder="BUJ-FZ16-01" style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Descripción Técnica</label>
                <textarea rows={3} value={descripcion} onChange={(e) => setDescripcion(e.target.value)} placeholder="Escribe detalles del material, rendimiento y compatibilidad..." style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff', resize: 'vertical' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Stock actual</label>
                  <input required type="number" min="0" value={stockActual} onChange={(e) => setStockActual(Number(e.target.value))} style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff' }} />
                </div>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Stock mínimo</label>
                  <input required type="number" min="0" value={stockMinimo} onChange={(e) => setStockMinimo(Number(e.target.value))} style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff' }} />
                </div>
              </div>

              <button type="submit" style={{ backgroundColor: '#f97316', color: '#020617', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '6px' }}>
                {repuestoEnEdicion ? 'Guardar cambios' : 'Guardar Repuesto'}
              </button>
              {repuestoEnEdicion && (
                <button type="button" onClick={cancelarEdicion} style={{ background: '#334155', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px', fontWeight: 'bold', cursor: 'pointer' }}>
                  Cancelar edición
                </button>
              )}
            </form>
          )}

          {pestaña === 'pedidos' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {pedidos.length === 0 ? <p style={{ color: '#94a3b8' }}>No hay pedidos registrados.</p> : (
                pedidos.map((p) => (
                  <div key={p.id} style={{ background: '#020617', border: '1px solid #1e293b', borderRadius: '8px', padding: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong style={{ color: '#fff' }}>Pedido #{p.id} - {p.nombre_cliente} ({p.telefono})</strong>
                      <span style={{ color: '#f97316', fontWeight: 'bold' }}>C${p.total}</span>
                    </div>
                    <p style={{ margin: '4px 0', color: '#94a3b8', fontSize: '0.8rem' }}>📍 {p.direccion}</p>
                    <ul style={{ margin: '6px 0 0', paddingLeft: '18px', color: '#cbd5e1', fontSize: '0.8rem' }}>
                      {p.detalles.map((d) => <li key={d.id}>{d.cantidad}x {d.repuesto_nombre} (C${d.precio_unitario})</li>)}
                    </ul>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
