import type { Orden } from '../datos/Tipos';

type Props = {
  busqueda: string;
  setBusqueda: (texto: string) => void;
  marca: string;
  setMarca: (marca: string) => void;
  orden: Orden;
  setOrden: (orden: Orden) => void;
  marcasDisponibles: string[];
};

export default function Filtros({
  busqueda,
  setBusqueda,
  marca,
  setMarca,
  orden,
  setOrden,
  marcasDisponibles,
}: Props) {
  return (
    <div className="filtros-en-fila">
      {/* Recuadro 1: Buscador */}
      <input
        type="text"
        placeholder="🔍 ¿Qué repuesto o modelo buscas?"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="campo"
        aria-label="Buscar repuesto"
      />

      {/* Recuadro 2: Marcas */}
      <select
        value={marca}
        onChange={(e) => setMarca(e.target.value)}
        className="campo"
        aria-label="Filtrar por marca"
      >
        {marcasDisponibles.map((m) => (
          <option key={m} value={m}>
            {m === 'Todas' ? 'Todas las marcas' : m}
          </option>
        ))}
      </select>

      {/* Recuadro 3: Orden */}
      <select
        value={orden}
        onChange={(e) => setOrden(e.target.value as Orden)}
        className="campo"
        aria-label="Ordenar productos"
      >
        <option value="normal">Sin ordenar</option>
        <option value="barato">Más barato primero</option>
        <option value="caro">Más caro primero</option>
      </select>
    </div>
  );
}