import { useEffect } from 'react';
import { Minus, Plus, Trash2, ShoppingBag, CheckCircle, ArrowRight } from 'lucide-react';
import type { ItemCarro } from '../datos/Tipos';

type Props = {
  abierto: boolean;
  alCerrar: () => void;
  carro: ItemCarro[];
  total: number;
  cambiarCantidad: (id: number, cambio: number) => void;
  quitar: (id: number) => void;
  iniciarCheckout: () => void;
  vaciar: () => void;
};

export default function Carrito({
  abierto,
  alCerrar,
  carro,
  total,
  cambiarCantidad,
  quitar,
  iniciarCheckout,
  vaciar,
}: Props) {
  // EFECTO REACT: Bloquea scroll y escucha Escape
  useEffect(() => {
    if (!abierto) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') alCerrar();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [abierto, alCerrar]);

  const totalArticulos = carro.reduce((acc, c) => acc + c.cantidad, 0);

  return (
    <>
      {/* Fondo difuminado interactivo */}
      <div
        onClick={alCerrar}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.65)',
          backdropFilter: 'blur(3px)',
          zIndex: 998,
          opacity: abierto ? 1 : 0,
          pointerEvents: abierto ? 'auto' : 'none',
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Ventana lateral deslizante */}
      <aside
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '100%',
          maxWidth: '420px',
          height: '100vh',
          background: 'linear-gradient(155deg, #25262b 0%, #202126 54%, #4a1720 100%)',
          borderLeft: '1px solid var(--borde)',
          boxShadow: abierto ? '-10px 0 35px rgba(0, 0, 0, 0.6)' : 'none',
          zIndex: 999,
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          transform: abierto ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Cabecera */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', backgroundColor: 'transparent', borderBottom: '2px solid var(--principal)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={22} color="var(--principal)" />
            <h2 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 900 }}>Tu pedido</h2>
            <span style={{ backgroundColor: 'var(--principal)', color: '#ffffff', fontWeight: 900, fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px' }}>
              {totalArticulos}
            </span>
          </div>

          <button
            onClick={alCerrar}
            title="Cerrar pedido"
            type="button"
            style={{ background: 'transparent', border: '1px solid var(--borde)', color: 'var(--texto-suave)', borderRadius: '8px', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 'bold' }}
          >
            <span>Cerrar</span>
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Lista */}
        {carro.length === 0 ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', color: 'var(--texto-suave)', padding: '30px', textAlign: 'center' }}>
            <ShoppingBag size={48} color="var(--texto-suave)" strokeWidth={1.5} />
            <p>Todavía no agregaste ningún repuesto.</p>
          </div>
        ) : (
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {carro.map((c) => (
              <div key={c.id} className="carrito-item">
                <div className="carrito-info">
                  <p className="carrito-nombre">{c.nombre}</p>
                  <p className="carrito-detalle">
                    {c.moto} {c.modelo} • C${c.precio} x {c.cantidad}
                  </p>
                </div>

                <div className="carrito-controles">
                  <button className="boton-cantidad" onClick={() => cambiarCantidad(c.id, -1)} aria-label="Disminuir">
                    <Minus size={14} />
                  </button>
                  <span className="cantidad">{c.cantidad}</span>
                  <button className="boton-cantidad" onClick={() => cambiarCantidad(c.id, 1)} aria-label="Aumentar">
                    <Plus size={14} />
                  </button>
                  <button className="boton-quitar" onClick={() => quitar(c.id)} title="Quitar">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pie */}
        {carro.length > 0 && (
          <div style={{ padding: '16px 20px', backgroundColor: 'transparent', borderTop: '1px solid var(--borde)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '1.1rem', fontWeight: 'bold' }}>
              <span>Total a pagar:</span>
              <span style={{ color: 'var(--principal)', fontSize: '1.3rem', fontWeight: 900 }}>C${total}</span>
            </div>

            <button
              onClick={iniciarCheckout}
              style={{ backgroundColor: 'var(--principal)', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: 'bold', fontSize: '1rem', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            >
              <CheckCircle size={18} /> Finalizar Pedido
            </button>

            <button
              onClick={vaciar}
              style={{ background: 'transparent', color: 'var(--texto)', border: '1px solid var(--borde)', borderRadius: '8px', padding: '8px', fontWeight: 'bold', fontSize: '0.85rem', width: '100%' }}
            >
              <Trash2 size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} /> Vaciar carrito
            </button>
          </div>
        )}
      </aside>
    </>
  );
}