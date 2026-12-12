import { useEffect, useState } from 'react';
import { repuestos as repuestosRespaldo } from '../datos/Repuestos';
import type { ItemCarro, Orden, Repuesto, UsuarioSesion } from '../datos/Tipos';
import { obtenerRepuestos } from '../services/repuestosService';

export function useTienda() {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [drawerAbierto, setDrawerAbierto] = useState(false);
  const [checkoutPendiente, setCheckoutPendiente] = useState(false);
  const [marcaFiltro, setMarcaFiltro] = useState('Todas');
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState<Orden>('normal');
  const [actualizacionVentas, setActualizacionVentas] = useState(0);
  const [productoSeleccionado, setProductoSeleccionado] = useState<Repuesto | null>(null);
  const [loginAbierto, setLoginAbierto] = useState(false);
  const [loginCargado, setLoginCargado] = useState(false);
  const [adminAbierto, setAdminAbierto] = useState(false);
  const [sesion, setSesion] = useState<UsuarioSesion | null>(() => {
    try {
      const guardada = localStorage.getItem('sesion_activa');
      return guardada ? JSON.parse(guardada) : null;
    } catch {
      return null;
    }
  });
  const [paginaActual, setPaginaActual] = useState<'inicio' | 'productos'>(
    sesion?.rol === 'admin' ? 'productos' : 'inicio'
  );
  const [productosCargados, setProductosCargados] = useState(sesion?.rol === 'admin');
  const [listaRepuestos, setListaRepuestos] = useState<Repuesto[]>(repuestosRespaldo);
  const [carro, setCarro] = useState<ItemCarro[]>(() => {
    try {
      const guardado = localStorage.getItem('carro');
      return guardado ? JSON.parse(guardado) : [];
    } catch {
      return [];
    }
  });

  const navegarA = (pagina: 'inicio' | 'productos') => {
    if (pagina === 'productos') setProductosCargados(true);
    setPaginaActual(pagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const verProductosDeMarca = (marca: string) => {
    setMarcaFiltro(marca);
    setBusqueda('');
    setOrden('normal');
    navegarA('productos');
  };

  const abrirLogin = () => {
    setLoginCargado(true);
    setLoginAbierto(true);
  };

  const cerrarSesion = () => {
    localStorage.removeItem('sesion_activa');
    setSesion(null);
    setAdminAbierto(false);
    navegarA('inicio');
  };

  const iniciarCheckout = () => {
    setDrawerAbierto(false);
    if (sesion?.rol !== 'usuario') {
      setCheckoutPendiente(true);
      abrirLogin();
      return;
    }
    setModalAbierto(true);
  };

  const cerrarLogin = () => {
    setLoginAbierto(false);
    setCheckoutPendiente(false);
  };

  const iniciarSesion = (datos: UsuarioSesion) => {
    setSesion(datos);
    navegarA(datos.rol === 'admin' ? 'productos' : 'inicio');
    if (checkoutPendiente && datos.rol === 'usuario') setModalAbierto(true);
    setCheckoutPendiente(false);
  };

  const cargarDesdeSQL = async () => {
    const repuestos = await obtenerRepuestos();
    if (repuestos) setListaRepuestos(repuestos);
  };

  useEffect(() => {
    void obtenerRepuestos().then((repuestos) => {
      if (repuestos) setListaRepuestos(repuestos);
    });
  }, []);

  useEffect(() => {
    localStorage.setItem('carro', JSON.stringify(carro));
  }, [carro]);

  const agregar = (rep: Repuesto) => {
    if (rep.agotado || rep.stock_actual <= 0) return;

    const yaEsta = carro.find((c) => c.id === rep.id);
    if (yaEsta) {
      if (yaEsta.cantidad < rep.stock_actual) {
        setCarro(carro.map((c) => (c.id === rep.id ? { ...c, cantidad: c.cantidad + 1 } : c)));
      } else {
        alert('No hay más unidades disponibles de este repuesto');
      }
    } else {
      setCarro([...carro, { ...rep, cantidad: 1 }]);
    }
  };

  const cambiarCantidad = (id: number, cambio: number) => {
    setCarro(
      carro
        .map((c) => {
          if (c.id === id) {
            const nuevaCantidad = c.cantidad + cambio;
            if (nuevaCantidad > c.stock_actual) {
              alert('Alcanzaste el límite de existencias de este repuesto');
              return c;
            }
            return { ...c, cantidad: nuevaCantidad };
          }
          return c;
        })
        .filter((c) => c.cantidad > 0)
    );
  };

  const quitar = (id: number) => setCarro(carro.filter((c) => c.id !== id));

  const vaciar = () => {
    if (carro.length === 0) return;
    if (window.confirm('¿Seguro que deseas vaciar todos los productos del carrito?')) {
      setCarro([]);
    }
  };

  const total = carro.reduce((suma, c) => suma + c.precio * c.cantidad, 0);
  const cantidadTotal = carro.reduce((suma, c) => suma + c.cantidad, 0);

  const abrirFichaPorId = (id: number) => {
    const producto = listaRepuestos.find((repuesto) => repuesto.id === id);
    if (producto) setProductoSeleccionado(producto);
  };

  const completarPedido = () => {
    setCarro([]);
    setActualizacionVentas((actualizacion) => actualizacion + 1);
    void cargarDesdeSQL();
  };

  return {
    modalAbierto,
    setModalAbierto,
    drawerAbierto,
    setDrawerAbierto,
    checkoutPendiente,
    marcaFiltro,
    setMarcaFiltro,
    busqueda,
    setBusqueda,
    orden,
    setOrden,
    actualizacionVentas,
    setActualizacionVentas,
    productoSeleccionado,
    setProductoSeleccionado,
    loginAbierto,
    loginCargado,
    adminAbierto,
    setAdminAbierto,
    sesion,
    paginaActual,
    productosCargados,
    listaRepuestos,
    carro,
    navegarA,
    verProductosDeMarca,
    abrirLogin,
    cerrarSesion,
    iniciarCheckout,
    cerrarLogin,
    iniciarSesion,
    cargarDesdeSQL,
    agregar,
    cambiarCantidad,
    quitar,
    vaciar,
    total,
    cantidadTotal,
    abrirFichaPorId,
    completarPedido,
  };
}
