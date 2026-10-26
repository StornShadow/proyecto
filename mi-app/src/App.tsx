import { useState } from 'react';
import type { ItemCarro, Orden, Repuesto } from './datos/Tipos';
import { WHATSAPP } from './datos/Config';
import { repuestos } from './datos/Repuestos';
import Encabezado from './componentes/Encabezado';
import Filtros from './componentes/Filtros';
import TarjetaRepuesto from './componentes/Tarjeta_Repuesto';
import Carrito from './componentes/Carrito';

export default function App() {
  const [marca, setMarca] = useState<string>('Todas');
  const [busqueda, setBusqueda] = useState<string>('');
  const [orden, setOrden] = useState<Orden>('normal');
  const [carro, setCarro] = useState<ItemCarro[]>([]);

  const agregar = (rep: Repuesto) => {
    const yaEsta = carro.find((c) => c.id === rep.id);
    if (yaEsta) {
      setCarro(carro.map((c) => (c.id === rep.id ? { ...c, cantidad: c.cantidad + 1 } : c)));
    } else {
      setCarro([...carro, { ...rep, cantidad: 1 }]);
    }
  };

  // si baja de 1 se quita del carro
  const cambiarCantidad = (id: number, cambio: number) => {
    setCarro(
      carro
        .map((c) => (c.id === id ? { ...c, cantidad: c.cantidad + cambio } : c))
        .filter((c) => c.cantidad > 0)
    );
  };

  const quitar = (id: number) => setCarro(carro.filter((c) => c.id !== id));

  const total = carro.reduce((suma, c) => suma + c.precio * c.cantidad, 0);

  const mandarPedido = () => {
    if (carro.length === 0) return;
    const lineas = carro.map((c) => `- ${c.cantidad} x ${c.nombre} (${c.moto} ${c.modelo}) = C$${c.precio * c.cantidad}`);
    const mensaje = `Hola, quiero hacer este pedido:\n${lineas.join('\n')}\n\nTotal: C$${total}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`, '_blank');
  };

  let visibles = repuestos.filter((r) => {
    const marcaOk = marca === 'Todas' || r.moto === marca || r.moto === 'Todas';
    const textoOk = r.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return marcaOk && textoOk;
  });

  if (orden === 'barato') visibles = [...visibles].sort((a, b) => a.precio - b.precio);
  if (orden === 'caro') visibles = [...visibles].sort((a, b) => b.precio - a.precio);

  return (
    <div className="min-h-screen bg-stone-200 text-stone-900">
      <Encabezado />

      <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-4">
          <Filtros
            busqueda={busqueda}
            setBusqueda={setBusqueda}
            marca={marca}
            setMarca={setMarca}
            orden={orden}
            setOrden={setOrden}
          />

          {visibles.length === 0 ? (
            <p className="bg-white border-2 border-black p-6 text-center text-stone-600">
              No hay nada con eso. Probá con otra marca o palabra.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {visibles.map((r) => (
                <TarjetaRepuesto key={r.id} repuesto={r} alAgregar={agregar} />
              ))}
            </div>
          )}
        </div>

        <div>
          <Carrito
            carro={carro}
            total={total}
            cambiarCantidad={cambiarCantidad}
            quitar={quitar}
            mandarPedido={mandarPedido}
          />
        </div>
      </div>
    </div>
  );
}