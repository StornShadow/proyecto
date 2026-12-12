import { useMemo } from 'react';
import type { Orden, Repuesto } from '../datos/Tipos';
import Filtros from '../componentes/Filtros';
import TarjetaRepuesto from '../componentes/Tarjeta_Repuesto';

type Props = {
  repuestos: Repuesto[];
  esAdmin: boolean;
  marca: string;
  setMarca: (marca: string) => void;
  busqueda: string;
  setBusqueda: (busqueda: string) => void;
  orden: Orden;
  setOrden: (orden: Orden) => void;
  alAgregar: (repuesto: Repuesto) => void;
  alSeleccionarProducto: (id: number) => void;
};

export default function Productos({
  repuestos,
  esAdmin,
  marca,
  setMarca,
  busqueda,
  setBusqueda,
  orden,
  setOrden,
  alAgregar,
  alSeleccionarProducto,
}: Props) {
  const marcasDisponibles = useMemo(() => {
    const marcasUnicas = Array.from(
      new Set(repuestos.map((repuesto) => repuesto.moto).filter((moto) => moto !== 'Todas'))
    );
    return ['Todas', ...marcasUnicas];
  }, [repuestos]);

  const visibles = repuestos
    .filter((repuesto) => {
      const marcaOk = marca === 'Todas' || repuesto.moto === marca || repuesto.moto === 'Todas';
      const query = busqueda.toLowerCase().trim();
      const textoCompleto = `${repuesto.nombre} ${repuesto.moto} ${repuesto.modelo}`.toLowerCase();
      return marcaOk && (!query || textoCompleto.includes(query));
    })
    .sort((a, b) => {
      if (orden === 'barato') return a.precio - b.precio;
      if (orden === 'caro') return b.precio - a.precio;
      return 0;
    });

  return (
    <section id="catalogo" className="catalogo-seccion">
      <Filtros
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        marca={marca}
        setMarca={setMarca}
        orden={orden}
        setOrden={setOrden}
        marcasDisponibles={marcasDisponibles}
      />

      {visibles.length === 0 ? (
        <p style={{ background: 'var(--superficie)', border: '1px solid var(--borde)', borderRadius: 'var(--radio)', padding: '30px', textAlign: 'center', color: 'var(--texto-suave)', margin: 0 }}>
          No encontramos ningún repuesto con esa búsqueda.
        </p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '18px',
          }}
        >
          {visibles.map((repuesto) => (
            <div
              key={repuesto.id}
              onClick={() => alSeleccionarProducto(repuesto.id)}
              style={{ cursor: 'pointer' }}
              title="Haz clic para ver la descripción y ficha técnica"
            >
              <TarjetaRepuesto
                repuesto={repuesto}
                alAgregar={alAgregar}
                soloVisualizacion={esAdmin}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
