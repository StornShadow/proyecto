import { ShoppingBag } from 'lucide-react';
import type { ItemCarro } from '../datos/Tipos';
import Carrito from './Carrito';
import ModalPedido from './Pedidos';

type Props = {
  visible: boolean;
  cantidadTotal: number;
  carro: ItemCarro[];
  total: number;
  drawerAbierto: boolean;
  modalAbierto: boolean;
  alAbrirCarrito: () => void;
  alCerrarCarrito: () => void;
  alCerrarPedido: () => void;
  cambiarCantidad: (id: number, cambio: number) => void;
  quitar: (id: number) => void;
  alIniciarCheckout: () => void;
  vaciar: () => void;
  alCompletarPedido: () => void;
};

export default function FlujoCompra({
  visible,
  cantidadTotal,
  carro,
  total,
  drawerAbierto,
  modalAbierto,
  alAbrirCarrito,
  alCerrarCarrito,
  alCerrarPedido,
  cambiarCantidad,
  quitar,
  alIniciarCheckout,
  vaciar,
  alCompletarPedido,
}: Props) {
  if (!visible) return null;

  return (
    <>
      {cantidadTotal > 0 && (
        <button
          onClick={alAbrirCarrito}
          title="Ver mi pedido"
          type="button"
          style={{
            position: 'fixed',
            right: '24px',
            bottom: '24px',
            backgroundColor: 'var(--principal)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '50px',
            padding: '14px 22px',
            fontWeight: 900,
            fontSize: '0.95rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 10px 30px rgba(249, 115, 22, 0.45)',
            zIndex: 100,
          }}
        >
          <ShoppingBag size={20} />
          <span>Ver Pedido ({cantidadTotal})</span>
          <span style={{ backgroundColor: 'var(--fondo)', color: '#ffffff', padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem' }}>
            C${total}
          </span>
        </button>
      )}

      <Carrito
        abierto={drawerAbierto}
        alCerrar={alCerrarCarrito}
        carro={carro}
        total={total}
        cambiarCantidad={cambiarCantidad}
        quitar={quitar}
        iniciarCheckout={alIniciarCheckout}
        vaciar={vaciar}
      />

      <ModalPedido
        abierto={modalAbierto}
        alCerrar={alCerrarPedido}
        carro={carro}
        total={total}
        alCompletarPedido={alCompletarPedido}
      />
    </>
  );
}
