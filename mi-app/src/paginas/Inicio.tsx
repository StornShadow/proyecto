import { useEffect, useState } from 'react';
import { ArrowDown, Sparkles, TrendingDown, TrendingUp } from 'lucide-react';
import type { ProductoRanking, Repuesto, ResumenDashboard } from '../datos/Tipos';

type Props = {
  alVerProductos: () => void;
  alVerProductosMarca: (marca: string) => void;
  alSeleccionarProducto: (id: number) => void;
  repuestos: Repuesto[];
  actualizacionVentas: number;
};

const INTERVALO_ACTUALIZACION_MS = 30_000;

export default function Inicio({
  alVerProductos,
  alVerProductosMarca,
  alSeleccionarProducto,
  repuestos,
  actualizacionVentas,
}: Props) {
  const [datos, setDatos] = useState<ResumenDashboard | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);
  const [marcaAbierta, setMarcaAbierta] = useState<string | null>(null);
  const [actualizado, setActualizado] = useState<Date | null>(null);

  const masVendido = datos?.mas_vendidos[0];
  const menosVendido = datos?.menos_vendidos[0];
  const maxVentas = Math.max(masVendido?.total_vendido ?? 0, menosVendido?.total_vendido ?? 0);

  const renderBarraVenta = (titulo: string, producto: ProductoRanking) => {
    const ventas = Math.max(0, producto.total_vendido);
    const ancho = maxVentas > 0 ? (ventas / maxVentas) * 100 : 0;

    return (
      <div className="dashboard-cliente-grafica-fila" key={titulo}>
        <div className="dashboard-cliente-grafica-etiqueta">
          <span>{titulo}: {producto.nombre}</span>
          <strong>{ventas} vendidos</strong>
        </div>
        <div
          className="dashboard-cliente-grafica-pista"
          role="img"
          aria-label={`${titulo}: ${producto.nombre}, ${ventas} vendidos`}
        >
          <span style={{ width: `${ancho}%` }} />
        </div>
      </div>
    );
  };

  useEffect(() => {
    let cancelado = false;
    let solicitudEnCurso = false;

    const cargarMetricas = async () => {
      if (solicitudEnCurso) return;
      solicitudEnCurso = true;

      try {
        const respuesta = await fetch('http://localhost:8000/api/dashboard/metricas');
        if (!respuesta.ok) throw new Error('No se pudieron cargar las métricas.');
        const resumen: ResumenDashboard = await respuesta.json();
        if (!cancelado) {
          setDatos(resumen);
          setError(false);
          setActualizado(new Date());
        }
      } catch {
        if (!cancelado) setError(true);
      } finally {
        solicitudEnCurso = false;
        if (!cancelado) setCargando(false);
      }
    };

    void cargarMetricas();
    const intervalo = window.setInterval(() => {
      if (!document.hidden) void cargarMetricas();
    }, INTERVALO_ACTUALIZACION_MS);

    return () => {
      cancelado = true;
      window.clearInterval(intervalo);
    };
  }, [actualizacionVentas]);

  const renderProductos = (productos: ProductoRanking[], tipo: 'mas' | 'menos') => {
    const Icono = tipo === 'mas' ? TrendingUp : TrendingDown;
    const titulo = tipo === 'mas' ? 'Más vendido' : 'Menos vendido';

    if (productos.length === 0) {
      return (
        <p className="dashboard-cliente-sin-producto">
          {tipo === 'mas' ? 'Aún no hay ventas registradas.' : 'No hay productos disponibles.'}
        </p>
      );
    }

    return productos.map((producto, index) => {
      const productosDeLaMarca = repuestos.filter((repuesto) =>
        repuesto.id !== producto.id &&
        (producto.moto === 'Todas'
          ? repuesto.moto === 'Todas'
          : repuesto.moto === producto.moto || repuesto.moto === 'Todas')
      );
      const clave = `${tipo}-${producto.id}`;
      const estaAbierta = marcaAbierta === clave;
      const idLista = `productos-marca-${tipo}-${producto.id}`;

      return (
        <article className="dashboard-cliente-producto" key={clave}>
          <div className="dashboard-cliente-producto-titulo">
            <span className={`dashboard-cliente-producto-icono ${tipo}`}>
              <Icono size={18} />
            </span>
            <span>{index === 0 ? titulo : `Puesto #${index + 1}`}</span>
          </div>
          <h3>{producto.nombre}</h3>
          <p>{producto.moto} · {producto.modelo}</p>
          <div className="dashboard-cliente-producto-pie">
            <strong>{producto.total_vendido} vendidos</strong>
            <button
              type="button"
              aria-expanded={estaAbierta}
              aria-controls={idLista}
              onClick={() => setMarcaAbierta(estaAbierta ? null : clave)}
            >
              {estaAbierta ? 'Ocultar vista rápida' : 'Vista rápida de productos'}
            </button>
          </div>
          {estaAbierta && (
            <div className="dashboard-cliente-productos-marca" id={idLista}>
              <h4>Otros repuestos {producto.moto === 'Todas' ? 'universales' : `de ${producto.moto}`}</h4>
              {productosDeLaMarca.length === 0 ? (
                <p className="dashboard-cliente-sin-producto">No hay otros repuestos de esta marca.</p>
              ) : (
                <div className="dashboard-cliente-productos-marca-lista">
                  {productosDeLaMarca.map((repuesto) => (
                    <div className="dashboard-cliente-producto-rapido" key={repuesto.id}>
                      <div className="dashboard-cliente-producto-rapido-imagen">
                        {repuesto.imagen ? (
                          <img src={repuesto.imagen} alt="" />
                        ) : (
                          <span>{repuesto.moto === 'Todas' ? '4T' : repuesto.moto[0]}</span>
                        )}
                      </div>
                      <div className="dashboard-cliente-producto-rapido-info">
                        <strong>{repuesto.nombre}</strong>
                        <span>{repuesto.moto} · {repuesto.modelo}</span>
                        <b>C${repuesto.precio}</b>
                      </div>
                      <button
                        type="button"
                        onClick={() => alSeleccionarProducto(repuesto.id)}
                      >
                        Detalles
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <button
                className="dashboard-cliente-marca-cta"
                type="button"
                onClick={() => alVerProductosMarca(producto.moto)}
              >
                {producto.moto === 'Todas'
                  ? 'Ver todos los productos'
                  : `Ver productos de ${producto.moto}`}
              </button>
            </div>
          )}
        </article>
      );
    });
  };

  return (
    <section className="dashboard-cliente" aria-labelledby="dashboard-cliente-titulo">
      <div className="dashboard-cliente-contenido">
        <span className="dashboard-cliente-etiqueta">
          <Sparkles size={15} />
          REPUESTOS PARA SEGUIR TU RUTA
        </span>
        <h1 id="dashboard-cliente-titulo">
          Tu moto lista para <span>lo que viene.</span>
        </h1>
        <p className="dashboard-cliente-descripcion">
          Descubre los repuestos más elegidos y encuentra lo que necesitas para tu próximo viaje.
        </p>
        <button className="dashboard-cliente-cta" type="button" onClick={alVerProductos}>
          Explorar productos
          <ArrowDown size={17} />
        </button>
        <p className="dashboard-cliente-nota">
          Atención sencilla · Catálogo organizado · Compra en pocos pasos
        </p>
      </div>

      <div className="dashboard-cliente-destacados">
        <div className="dashboard-cliente-destacados-encabezado">
          <span className="dashboard-cliente-resumen-kicker">POPULAR EN LA TIENDA</span>
          <h2>Productos destacados</h2>
        </div>
        {cargando && !datos ? (
          <p className="dashboard-cliente-estado" role="status">Cargando productos destacados...</p>
        ) : error && !datos ? (
          <p className="dashboard-cliente-error" role="alert">
            No se pudieron cargar los datos de ventas. Intenta de nuevo más tarde.
          </p>
        ) : (
          <>
            {error && (
              <p className="dashboard-cliente-estado" role="status">
                No se pudo actualizar la información; se muestran los últimos datos recibidos.
              </p>
            )}
            <div className="dashboard-cliente-lista">
              {renderProductos((datos?.mas_vendidos ?? []).slice(0, 1), 'mas')}
              {renderProductos((datos?.menos_vendidos ?? []).slice(0, 1), 'menos')}
            </div>
            <section className="dashboard-cliente-grafica" aria-labelledby="grafica-ventas-titulo">
              <h3 id="grafica-ventas-titulo">Comparativa de ventas</h3>
              <p>Unidades vendidas. Se actualiza automáticamente cada 30 segundos.</p>
              {actualizado && (
                <p className="dashboard-cliente-grafica-actualizado">
                  Actualizado a las {actualizado.toLocaleTimeString()}
                </p>
              )}
              {masVendido || menosVendido ? (
                <div className="dashboard-cliente-grafica-lista">
                  {masVendido && renderBarraVenta('Más vendido', masVendido)}
                  {menosVendido && renderBarraVenta('Menos vendido', menosVendido)}
                </div>
              ) : (
                <p className="dashboard-cliente-sin-producto">Aún no hay ventas para mostrar.</p>
              )}
            </section>
          </>
        )}
      </div>
    </section>
  );
}
