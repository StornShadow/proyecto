import { Search } from 'lucide-react';
import type { Orden } from '../datos/Tipos';
 
type Props = {
  busqueda: string;
  setBusqueda: (texto: string) => void;
  marca: string;
  setMarca: (marca: string) => void;
  orden: Orden;
  setOrden: (orden: Orden) => void;
};
 
export default function Filtros({ busqueda, setBusqueda, marca, setMarca, orden, setOrden }: Props) {
  return (
    <div className="bg-white border-2 border-black p-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div className="relative">
        <Search className="w-4 h-4 text-stone-500 absolute left-2 top-3" />
        <input
          type="text"
          placeholder="¿Qué repuesto buscás?"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="w-full pl-8 pr-2 py-2 border border-stone-400 text-sm focus:outline-none focus:border-red-600"
        />
      </div>
      <select
        value={marca}
        onChange={(e) => setMarca(e.target.value)}
        className="py-2 px-2 border border-stone-400 text-sm bg-white"
      >
        <option value="Todas">Todas las marcas</option>
        <option value="Yamaha">Yamaha</option>
        <option value="Honda">Honda</option>
        <option value="Bajaj">Bajaj</option>
        <option value="Suzuki">Suzuki</option>
      </select>
      <select
        value={orden}
        onChange={(e) => setOrden(e.target.value as Orden)}
        className="py-2 px-2 border border-stone-400 text-sm bg-white"
      >
        <option value="normal">Sin ordenar</option>
        <option value="barato">Más barato primero</option>
        <option value="caro">Más caro primero</option>
      </select>
    </div>
  );
}