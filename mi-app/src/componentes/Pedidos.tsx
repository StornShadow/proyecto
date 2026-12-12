import { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, X, Store, Truck, Loader2, Receipt } from 'lucide-react';
import type { ItemCarro } from '../datos/Tipos';

type Props = {
  abierto: boolean;
  alCerrar: () => void;
  carro: ItemCarro[];
  total: number;
  alCompletarPedido: () => void;
};

export default function ModalPedido({
  abierto,
  alCerrar,
  carro,
  total,
  alCompletarPedido,
}: Props) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [tipoEntrega, setTipoEntrega] = useState<'tienda' | 'envio'>('tienda');
  const [direccion, setDireccion] = useState('');
  const [metodoPago, setMetodoPago] = useState('efectivo');

  // Estados de simulación y efectos
  const [procesando, setProcesando] = useState(false);
  const [completado, setCompletado] = useState(false);
  const [numeroOrden, setNumeroOrden] = useState('');

  const handleCerrar = useCallback(() => {
    if (completado) {
      setCompletado(false);
      setNombre('');
      setTelefono('');
      setDireccion('');
    }
    alCerrar();
  }, [alCerrar, completado]);

  // EFECTO REACT: Bloquea scroll de fondo y escucha tecla Escape
  useEffect(() => {
    if (!abierto) return;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCerrar();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [abierto, handleCerrar]);

  if (!abierto) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcesando(true);

    try {
      const res = await fetch('http://localhost:8000/api/pedidos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          telefono,
          direccion: tipoEntrega === 'tienda' ? 'Retiro en Tienda' : direccion,
          total,
          items: carro.map((item) => ({
            id: item.id,
            nombre: item.nombre,
            precio: item.precio,
            cantidad: item.cantidad
          }))
        })
      });

      if (res.ok) {
        const data = await res.json();
        setNumeroOrden(`PED-${data.pedido_id}`);
        setProcesando(false);
        setCompletado(true);
        alCompletarPedido();
      } else {
        alert('El servidor no pudo registrar el pedido. Verifica los datos e inténtalo de nuevo.');
        setProcesando(false);
      }
    } catch {
      setProcesando(false);
      alert('No se pudo conectar con el servidor y el pedido no fue registrado. Inténtalo de nuevo cuando el sistema esté disponible.');
    }
  };

  return (
    // Fondo oscuro difuminado
    <div
      onClick={handleCerrar}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(5px)',
        zIndex: 1050,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      {/* Tarjeta flotante centrada (Foto 2) */}
      <div
        onClick={(e) => e.stopPropagation()} // Evita cerrar al hacer clic dentro
        style={{
          background: 'linear-gradient(145deg, #24252a 0%, #35191e 100%)',
          border: '1px solid #594047',
          borderRadius: '16px',
          maxWidth: '460px',
          width: '100%',
          padding: '24px 26px',
          position: 'relative',
          boxShadow: '0 20px 45px rgba(0, 0, 0, 0.6)',
          boxSizing: 'border-box',
          color: '#f1f5f9',
        }}
      >
        {/* Botón X de cerrar en la esquina superior */}
        <button
          onClick={handleCerrar}
          title="Cerrar"
          type="button"
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            background: 'transparent',
            border: 'none',
            color: '#94a3b8',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={20} />
        </button>

        {procesando ? (
          // Pantalla de carga simulada
          <div style={{ textAlign: 'center', padding: '40px 10px' }}>
            <Loader2 size={48} color="var(--principal)" style={{ animation: 'spin 1s linear infinite' }} />
            <h3 style={{ margin: '16px 0 6px', fontSize: '1.2rem', color: '#f1f5f9' }}>
              Procesando tu pedido...
            </h3>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem' }}>
              Registrando tus repuestos en el sistema
            </p>
          </div>
        ) : completado ? (
          // Pantalla de éxito (Ticket digital)
          <div style={{ textAlign: 'center' }}>
            <CheckCircle2 size={56} color="#22c55e" style={{ margin: '0 auto' }} />
            <h2 style={{ margin: '14px 0 6px', fontSize: '1.35rem' }}>¡Pedido Confirmado!</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '18px' }}>
              Orden asignada: <strong style={{ color: 'var(--principal)' }}>#{numeroOrden}</strong>
            </p>

            <div
              style={{
                backgroundColor: 'var(--superficie-2)',
                border: '1px dashed var(--borde)',
                borderRadius: '10px',
                padding: '14px 16px',
                textAlign: 'left',
                fontSize: '0.85rem',
                marginBottom: '20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: 'var(--principal)' }}>
                <Receipt size={16} />
                <strong>Resumen del pedido:</strong>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 10px' }}>
                {carro.map((c) => (
                  <li key={c.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <span>{c.cantidad}x {c.nombre}</span>
                    <span>C${c.precio * c.cantidad}</span>
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '0.95rem', color: '#22c55e', paddingTop: '6px' }}>
                <span>Total:</span>
                <span>C${total}</span>
              </div>
              <p style={{ margin: '8px 0 0', color: '#94a3b8', fontSize: '0.8rem' }}>
                <strong>Entrega:</strong> {tipoEntrega === 'tienda' ? 'Retiro en sucursal' : `Envío a domicilio (${direccion})`}
              </p>
              <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '0.8rem' }}>
                <strong>Cliente:</strong> {nombre} ({telefono})
              </p>
            </div>

            <button
              onClick={handleCerrar}
              type="button"
              style={{
                width: '100%',
                backgroundColor: 'var(--superficie-2)',
                border: '1px solid var(--borde)',
                color: '#f1f5f9',
                borderRadius: '8px',
                padding: '12px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              Volver a la tienda
            </button>
          </div>
        ) : (
          // Formulario interactivo (Foto 2)
          <form onSubmit={handleSubmit}>
            <h2 style={{ margin: '0 0 4px', fontSize: '1.45rem', fontWeight: 900, color: 'var(--principal)' }}>
              Completar Pedido
            </h2>
            <p style={{ margin: '0 0 18px', color: '#94a3b8', fontSize: '0.9rem' }}>
              Total a pagar: <strong style={{ color: '#f1f5f9' }}>C${total}</strong>
            </p>

            {/* Nombre */}
            <div style={{ marginBottom: '14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Nombre y Apellido</label>
              <input
                type="text"
                required
                placeholder="Ej. Juan Pérez"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                style={{
                  width: '100%',
                  padding: '11px 13px',
                  borderRadius: '8px',
                  border: '1px solid #475569',
                  backgroundColor: 'var(--superficie-2)',
                  color: 'var(--texto)',
                  fontSize: '0.9rem',
                  boxSizing: 'border-box',
                  outline: 'none',
                }}
              />
            </div>

            {/* Teléfono */}
            <div style={{ marginBottom: '14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Teléfono de contacto</label>
              <input
                type="tel"
                inputMode="numeric"
                pattern="[0-9]+"
                required
                placeholder="Ej. 88888888"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value.replace(/\D/g, ''))}
                style={{
                  width: '100%',
                  padding: '11px 13px',
                  borderRadius: '8px',
                  border: '1px solid #475569',
                  backgroundColor: 'var(--superficie-2)',
                  color: 'var(--texto)',
                  fontSize: '0.9rem',
                  boxSizing: 'border-box',
                  outline: 'none',
                }}
              />
            </div>

            {/* Modalidad de entrega: Botones interactivos lado a lado */}
            <div style={{ marginBottom: '14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Modalidad de entrega</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setTipoEntrega('tienda')}
                  style={{
                    padding: '11px',
                    borderRadius: '8px',
                    border: tipoEntrega === 'tienda' ? '1px solid var(--principal)' : '1px solid var(--borde)',
                    backgroundColor: tipoEntrega === 'tienda' ? 'rgba(127, 29, 29, 0.3)' : 'var(--superficie-2)',
                    color: tipoEntrega === 'tienda' ? 'var(--principal)' : 'var(--texto)',
                    fontWeight: tipoEntrega === 'tienda' ? 'bold' : 'normal',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <Store size={18} /> Retiro en tienda
                </button>

                <button
                  type="button"
                  onClick={() => setTipoEntrega('envio')}
                  style={{
                    padding: '11px',
                    borderRadius: '8px',
                    border: tipoEntrega === 'envio' ? '1px solid var(--principal)' : '1px solid var(--borde)',
                    backgroundColor: tipoEntrega === 'envio' ? 'rgba(127, 29, 29, 0.3)' : 'var(--superficie-2)',
                    color: tipoEntrega === 'envio' ? 'var(--principal)' : 'var(--texto)',
                    fontWeight: tipoEntrega === 'envio' ? 'bold' : 'normal',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <Truck size={18} /> Envío a domicilio
                </button>
              </div>
            </div>

            {/* Dirección condicional si elige envío */}
            {tipoEntrega === 'envio' && (
              <div style={{ marginBottom: '14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Dirección de entrega</label>
                <input
                  type="text"
                  required
                  placeholder="Barrio, punto de referencia o dirección"
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '11px 13px',
                    borderRadius: '8px',
                    border: '1px solid #475569',
                    backgroundColor: 'var(--superficie-2)',
                    color: 'var(--texto)',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box',
                    outline: 'none',
                  }}
                />
              </div>
            )}

            {/* Método de pago */}
            <div style={{ marginBottom: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Método de pago (simulado)</label>
              <select
                value={metodoPago}
                onChange={(e) => setMetodoPago(e.target.value)}
                style={{
                  width: '100%',
                  padding: '11px 13px',
                  borderRadius: '8px',
                  border: '1px solid #475569',
                  backgroundColor: 'var(--superficie-2)',
                  color: 'var(--texto)',
                  fontSize: '0.9rem',
                  boxSizing: 'border-box',
                  outline: 'none',
                }}
              >
                <option value="efectivo">Efectivo contra entrega</option>
                <option value="transferencia">Transferencia bancaria</option>
                <option value="tarjeta">Tarjeta de débito/crédito</option>
              </select>
            </div>

            {/* Botón naranja principal de confirmación */}
            <button
              type="submit"
              style={{
                width: '100%',
                backgroundColor: 'var(--principal)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '9px',
                padding: '13px',
                fontWeight: 900,
                fontSize: '1rem',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.35)',
                transition: 'background 0.15s ease',
              }}
            >
              Confirmar pedido (C${total})
            </button>
          </form>
        )}
      </div>
    </div>
  );
}