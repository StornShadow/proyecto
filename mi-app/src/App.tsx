import { lazy, Suspense } from 'react';
import './styles/index.css';
import Encabezado from './componentes/Encabezado';
import BarraSesion from './componentes/BarraSesion';
import FlujoCompra from './componentes/FlujoCompra';
import { useTienda } from './hooks/useTienda';

const Inicio = lazy(() => import('./paginas/Inicio'));
const Productos = lazy(() => import('./paginas/Productos'));
const ModalLogin = lazy(() => import('./componentes/Login'));
const PanelAdmin = lazy(() => import('./componentes/PanelAdmin'));
const FichaProducto = lazy(() => import('./componentes/FichaProducto'));

export default function App() {
  const tienda = useTienda();

  return (
    <div className="pagina min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-800 to-red-950 text-zinc-100">
      <Encabezado
        paginaActual={tienda.paginaActual}
        alNavegar={tienda.navegarA}
        esAdmin={tienda.sesion?.rol === 'admin'}
        cuenta={
          <BarraSesion
            sesion={tienda.sesion}
            alAbrirLogin={tienda.abrirLogin}
            alAbrirAdmin={() => tienda.setAdminAbierto(true)}
            alCerrarSesion={tienda.cerrarSesion}
          />
        }
      />

      <main style={{ maxWidth: '1320px', margin: '0 auto', padding: '16px 16px 90px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Suspense fallback={<p role="status">Cargando página...</p>}>
          {tienda.paginaActual === 'inicio' && tienda.sesion?.rol !== 'admin' && (
            <Inicio
              alVerProductos={() => tienda.navegarA('productos')}
              alSeleccionarProducto={tienda.abrirFichaPorId}
              alVerProductosMarca={tienda.verProductosDeMarca}
              repuestos={tienda.listaRepuestos}
              actualizacionVentas={tienda.actualizacionVentas}
            />
          )}

          {tienda.productosCargados && (
            <div style={{ display: tienda.paginaActual === 'productos' ? 'contents' : 'none' }}>
              <Productos
                repuestos={tienda.listaRepuestos}
                esAdmin={tienda.sesion?.rol === 'admin'}
                marca={tienda.marcaFiltro}
                setMarca={tienda.setMarcaFiltro}
                busqueda={tienda.busqueda}
                setBusqueda={tienda.setBusqueda}
                orden={tienda.orden}
                setOrden={tienda.setOrden}
                alAgregar={tienda.agregar}
                alSeleccionarProducto={tienda.abrirFichaPorId}
              />
            </div>
          )}
        </Suspense>
      </main>

      <FlujoCompra
        visible={tienda.sesion?.rol !== 'admin'}
        cantidadTotal={tienda.cantidadTotal}
        carro={tienda.carro}
        total={tienda.total}
        drawerAbierto={tienda.drawerAbierto}
        modalAbierto={tienda.modalAbierto}
        alAbrirCarrito={() => tienda.setDrawerAbierto(true)}
        alCerrarCarrito={() => tienda.setDrawerAbierto(false)}
        alCerrarPedido={() => tienda.setModalAbierto(false)}
        cambiarCantidad={tienda.cambiarCantidad}
        quitar={tienda.quitar}
        alIniciarCheckout={tienda.iniciarCheckout}
        vaciar={tienda.vaciar}
        alCompletarPedido={tienda.completarPedido}
      />

      {tienda.loginCargado && (
        <Suspense fallback={null}>
          <ModalLogin
            abierto={tienda.loginAbierto}
            esCompraPendiente={tienda.checkoutPendiente}
            alCerrar={tienda.cerrarLogin}
            alIniciarSesion={tienda.iniciarSesion}
          />
        </Suspense>
      )}

      {tienda.adminAbierto && (
        <Suspense fallback={<p role="status">Cargando panel de administración...</p>}>
          <PanelAdmin
            repuestos={tienda.listaRepuestos}
            alCerrar={() => tienda.setAdminAbierto(false)}
            alRecargar={tienda.cargarDesdeSQL}
            alSeleccionarProducto={tienda.abrirFichaPorId}
          />
        </Suspense>
      )}

      {tienda.productoSeleccionado && (
        <Suspense fallback={<p role="status">Cargando producto...</p>}>
          <FichaProducto
            producto={tienda.productoSeleccionado}
            alCerrar={() => tienda.setProductoSeleccionado(null)}
            soloVisualizacion={tienda.sesion?.rol === 'admin'}
            alAgregarAlCarro={(producto, cantidad) => {
              for (let i = 0; i < cantidad; i++) tienda.agregar(producto);
              tienda.setProductoSeleccionado(null);
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
