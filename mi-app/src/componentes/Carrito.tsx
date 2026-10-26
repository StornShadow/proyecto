import { ShoppingCart, Trash2 } from 'lucide-react';
import type { ItemCarro } from '../datos/Tipos';

type Props = {
  carro: ItemCarro[];
  total: number;
  cambiarCantidad: (id: number, cambio: number) => void;
  quitar: (id: number) => void;
  mandarPedido: () => void;
};

export default function Carrito({ carro, total, cambiarCantidad, quitar, mandarPedido }: Props) {
  return (
    <div className="bg-white border-2 border-black p-4 sticky top-4">
      <div className="flex items-center gap-2 pb-2 mb-3 border-b-2 border-black">
        <ShoppingCart className="w-5 h-5" />
        <h2 className="font-black text-lg">Tu pedido</h2>
      </div>

      {carro.length === 0 ? (
        <p className="text-stone-500 text-sm py-4">Todavía no agregaste nada.</p>
      ) : (
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {carro.map((c) => (
            <div key={c.id} className="flex items-center justify-between border border-stone-300 p-2 text-sm">
              <div className="flex-1 pr-2">
                <p className="font-semibold leading-tight">{c.nombre}</p>
                <p className="text-xs text-stone-500">C${c.precio} x {c.cantidad}</p>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => cambiarCantidad(c.id, -1)} className="w-6 h-6 bg-stone-200 hover:bg-stone-300 font-bold">-</button>
                <span className="w-6 text-center font-bold text-xs">{c.cantidad}</span>
                <button onClick={() => cambiarCantidad(c.id, 1)} className="w-6 h-6 bg-stone-200 hover:bg-stone-300 font-bold">+</button>
                <button onClick={() => quitar(c.id)} className="text-red-600 p-1 ml-1" title="Quitar">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {carro.length > 0 && (
        <div className="mt-4 pt-3 border-t-2 border-black space-y-3">
          <div className="flex justify-between font-black text-lg">
            <span>Total</span>
            <span>C${total}</span>
          </div>
          <button
            onClick={mandarPedido}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 text-sm"
          >
            Mandar pedido por WhatsApp
          </button>
        </div>
      )}
    </div>
  );
}