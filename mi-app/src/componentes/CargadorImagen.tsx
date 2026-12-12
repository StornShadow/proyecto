import { useState, useRef } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';

interface Props {
  imagenActual?: string;
  alSubirImagen: (url: string) => void;
}

export default function CargadorImagen({ imagenActual, alSubirImagen }: Props) {
  const [vistaPrevia, setVistaPrevia] = useState<string>(imagenActual || '');
  const [cargando, setCargando] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const manejarArchivo = async (archivo: File) => {
    setVistaPrevia(URL.createObjectURL(archivo));
    setCargando(true);

    const formData = new FormData();
    formData.append('archivo', archivo);

    try {
      const res = await fetch('http://localhost:8000/api/subir-imagen', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        alSubirImagen(data.url);
      } else {
        alert('Error al subir la imagen al servidor');
      }
    } catch {
      alert('Error de conexión con el backend al subir imagen');
    } finally {
      setCargando(false);
    }
  };

  const quitarImagen = (e: React.MouseEvent) => {
    e.stopPropagation();
    setVistaPrevia('');
    alSubirImagen('');
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Foto del Repuesto</label>
      <input 
        ref={inputRef}
        type="file" 
        accept="image/png, image/jpeg, image/webp" 
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            manejarArchivo(e.target.files[0]);
          }
        }}
      />
      <div 
        onClick={() => inputRef.current?.click()}
        style={{
          border: '2px dashed #334155',
          borderRadius: '10px',
          padding: '16px',
          backgroundColor: '#020617',
          cursor: 'pointer',
          textAlign: 'center',
          position: 'relative',
          minHeight: '130px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}
      >
        {cargando ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: '#f97316' }}>
            <Loader2 size={24} className="animate-spin" />
            <span style={{ fontSize: '0.8rem' }}>Subiendo foto...</span>
          </div>
        ) : vistaPrevia ? (
          <div style={{ position: 'relative', width: '100%', height: '120px' }}>
            <img src={vistaPrevia} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            <button
              type="button"
              onClick={quitarImagen}
              style={{
                position: 'absolute', top: '2px', right: '2px',
                background: '#ef4444', color: '#fff', border: 'none',
                borderRadius: '50%', width: '24px', height: '24px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
              }}
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <Upload size={22} color="#f97316" />
            <span style={{ color: '#f8fafc', fontSize: '0.85rem', fontWeight: 600 }}>Seleccionar imagen de tu equipo</span>
            <span style={{ color: '#64748b', fontSize: '0.75rem' }}>PNG, JPG o WEBP</span>
          </div>
        )}
      </div>
    </div>
  );
}
