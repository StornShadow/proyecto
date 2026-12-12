import { useState } from 'react';
import { Lock, User, UserPlus, X } from 'lucide-react';
import type { UsuarioSesion } from '../datos/Tipos';

interface Props {
  abierto: boolean;
  esCompraPendiente?: boolean;
  alCerrar: () => void;
  alIniciarSesion: (sesion: UsuarioSesion) => void;
}

export default function ModalLogin({
  abierto,
  esCompraPendiente = false,
  alCerrar,
  alIniciarSesion,
}: Props) {
  const [esRegistro, setEsRegistro] = useState(false);
  const [nombre, setNombre] = useState('');
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  if (!abierto) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setCargando(true);

    const url = esRegistro 
      ? 'http://localhost:8000/api/auth/registro'
      : 'http://localhost:8000/api/auth/login';

    const payload = esRegistro 
      ? { nombre, usuario, password }
      : { usuario, password };

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        if (esRegistro) {
          alert('¡Cuenta creada! Ya puedes iniciar sesión.');
          setEsRegistro(false);
        } else {
          localStorage.setItem('sesion_activa', JSON.stringify(data));
          alIniciarSesion(data);
          alCerrar();
        }
      } else {
        setError(data.detail || 'Error en las credenciales');
      }
    } catch {
      setError('No hay conexión con el servidor SQL');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(2, 6, 23, 0.85)', backdropFilter: 'blur(6px)',
      zIndex: 300, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px'
    }}>
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '16px', width: '100%', maxWidth: '380px', padding: '24px', position: 'relative' }}>
        <button onClick={alCerrar} style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '18px' }}>
          <div style={{ display: 'inline-flex', padding: '12px', borderRadius: '50%', background: 'rgba(249, 115, 22, 0.1)', color: 'var(--principal, #f97316)', marginBottom: '8px' }}>
            {esRegistro ? <UserPlus size={26} /> : <Lock size={26} />}
          </div>
          <h3 style={{ margin: 0, color: '#f8fafc', fontSize: '1.25rem' }}>{esRegistro ? 'Crear Cuenta' : 'Iniciar Sesión'}</h3>
          {esCompraPendiente && (
            <p style={{ margin: '8px 0 0', color: '#cbd5e1', fontSize: '0.82rem' }}>
              Inicia sesión o crea una cuenta para completar tu compra.
            </p>
          )}
        </div>

        {error && (
          <div style={{ backgroundColor: '#ef444422', border: '1px solid #ef4444', color: '#f87171', padding: '8px', borderRadius: '8px', fontSize: '0.8rem', marginBottom: '14px', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {esRegistro && (
            <div>
              <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Nombre Completo</label>
              <input required value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Juan Pérez" style={{ width: '100%', padding: '10px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff', boxSizing: 'border-box' }} />
            </div>
          )}

          <div>
            <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Usuario</label>
            <div style={{ position: 'relative' }}>
              <User size={16} style={{ position: 'absolute', top: '12px', left: '12px', color: '#64748b' }} />
              <input required value={usuario} onChange={(e) => setUsuario(e.target.value)} placeholder="admin o cliente" style={{ width: '100%', padding: '10px 10px 10px 38px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff', boxSizing: 'border-box' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Contraseña</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', top: '12px', left: '12px', color: '#64748b' }} />
              <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" style={{ width: '100%', padding: '10px 10px 10px 38px', borderRadius: '8px', background: '#020617', border: '1px solid #334155', color: '#fff', boxSizing: 'border-box' }} />
            </div>
          </div>

          <button type="submit" disabled={cargando} style={{ marginTop: '6px', backgroundColor: 'var(--principal, #f97316)', color: '#020617', border: 'none', borderRadius: '8px', padding: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
            {cargando ? 'Verificando...' : (esRegistro ? 'Registrarme' : 'Entrar')}
          </button>
        </form>

        <div style={{ marginTop: '14px', textAlign: 'center' }}>
          <button type="button" onClick={() => setEsRegistro(!esRegistro)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline' }}>
            {esRegistro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
          </button>
        </div>
      </div>
    </div>
  );
}