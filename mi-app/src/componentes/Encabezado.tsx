import { useState, useEffect } from 'react';
import { Bike, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { NOMBRE_TIENDA, SLOGAN_TIENDA, WHATSAPP } from '../datos/Config';

type Props = {
  paginaActual: 'inicio' | 'productos';
  alNavegar: (pagina: 'inicio' | 'productos') => void;
  esAdmin: boolean;
  cuenta: ReactNode;
};

export default function Encabezado({ paginaActual, alNavegar, esAdmin, cuenta }: Props) {
  const [visible, setVisible] = useState(true);
  const [ultimoScrollY, setUltimoScrollY] = useState(0);

  // EFECTO REACT: Esconde el encabezado al bajar y lo muestra al subir
  useEffect(() => {
    const controlarScroll = () => {
      const scrollActual = window.scrollY;

      if (scrollActual < 20) {
        // En el tope de la página siempre visible
        setVisible(true);
      } else if (scrollActual > ultimoScrollY) {
        // Si el usuario baja, se esconde hacia arriba
        setVisible(false);
      } else {
        // Si el usuario sube, vuelve a aparecer
        setVisible(true);
      }

      setUltimoScrollY(scrollActual);
    };

    window.addEventListener('scroll', controlarScroll);
    return () => window.removeEventListener('scroll', controlarScroll);
  }, [ultimoScrollY]);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'var(--encabezado)',
        borderBottom: '3px solid var(--principal)',
        boxShadow: '0 4px 20px rgba(15, 23, 42, 0.08)',
        // Animación suave de ocultado/aparición con React:
        transform: visible ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div className="encabezado-interior">
        <div className="marca-tienda" aria-label={`${NOMBRE_TIENDA}. ${SLOGAN_TIENDA}`}>
          <span className="marca-tienda-icono" aria-hidden="true">
            <Bike size={27} strokeWidth={2.2} />
          </span>
          <span className="marca-tienda-texto">
            <span className="marca-tienda-nombre">{NOMBRE_TIENDA}</span>
            <span className="marca-tienda-slogan">{SLOGAN_TIENDA}</span>
          </span>
        </div>

        <nav className="navegacion-principal" aria-label="Navegación principal">
          {!esAdmin && (
            <button
              className={`navegacion-enlace${paginaActual === 'inicio' ? ' activo' : ''}`}
              type="button"
              aria-current={paginaActual === 'inicio' ? 'page' : undefined}
              onClick={() => alNavegar('inicio')}
            >
              Inicio
            </button>
          )}
          <button
            className={`navegacion-enlace${paginaActual === 'productos' ? ' activo' : ''}`}
            type="button"
            aria-current={paginaActual === 'productos' ? 'page' : undefined}
            onClick={() => alNavegar('productos')}
          >
            Productos
          </button>
        </nav>

        <div style={{ textAlign: 'right', fontSize: '0.85rem', color: 'var(--texto-suave)', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
          <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Phone size={14} color="var(--verde)" />
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              WhatsApp: +{WHATSAPP}
            </a>
          </p>
          {cuenta}
        </div>
      </div>
    </header>
  );
}