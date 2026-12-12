import { LogOut, ShieldCheck, User } from 'lucide-react';
import type { UsuarioSesion } from '../datos/Tipos';

type Props = {
  sesion: UsuarioSesion | null;
  alAbrirLogin: () => void;
  alAbrirAdmin: () => void;
  alCerrarSesion: () => void;
};

export default function BarraSesion({
  sesion,
  alAbrirLogin,
  alAbrirAdmin,
  alCerrarSesion,
}: Props) {
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
      {sesion ? (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          backgroundColor: 'var(--superficie)',
          border: '1px solid var(--borde)',
          padding: '8px 16px',
          borderRadius: '50px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--texto)', fontSize: '0.85rem' }}>
            <User size={16} color="var(--principal, #f97316)" />
            <span>Hola, <strong>{sesion.nombre}</strong></span>
            <span style={{
              backgroundColor: sesion.rol === 'admin' ? '#fef2f2' : 'var(--superficie-2)',
              color: sesion.rol === 'admin' ? 'var(--principal)' : 'var(--texto-suave)',
              padding: '2px 8px',
              borderRadius: '12px',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase'
            }}>
              {sesion.rol}
            </span>
          </div>

          {sesion.rol === 'admin' && (
            <button
              onClick={alAbrirAdmin}
              title="Administrar Inventario y Pedidos"
              style={{
                backgroundColor: 'var(--principal, #f97316)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '20px',
                padding: '5px 12px',
                fontWeight: 900,
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer'
              }}
            >
              <ShieldCheck size={14} />
              <span>Panel Admin</span>
            </button>
          )}

          <button
            onClick={alCerrarSesion}
            title="Cerrar Sesión"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--texto-suave)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <LogOut size={16} />
          </button>
        </div>
      ) : (
        <button
          onClick={alAbrirLogin}
          style={{
            backgroundColor: 'var(--superficie)',
            border: '1px solid var(--borde)',
            color: 'var(--texto)',
            borderRadius: '30px',
            padding: '8px 18px',
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer'
          }}
        >
          <User size={16} color="var(--principal, #f97316)" />
          <span>Iniciar Sesión / Registro</span>
        </button>
      )}
    </div>
  );
}
