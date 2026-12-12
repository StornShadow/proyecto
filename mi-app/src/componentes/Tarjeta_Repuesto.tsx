import type { Repuesto } from '../datos/Tipos';

type Props = {
  repuesto: Repuesto;
  alAgregar: (repuesto: Repuesto) => void;
  soloVisualizacion?: boolean;
};

export default function TarjetaRepuesto({ repuesto: r, alAgregar, soloVisualizacion = false }: Props) {
  const estaAgotado = r.agotado || r.stock_actual <= 0;

  return (
    <div className="tarjeta">
      <div className="tarjeta-imagen">
        {r.moto === 'Todas' ? '4T' : r.moto[0]}
        {r.imagen && (
          <img
            src={r.imagen}
            alt={r.nombre}
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        )}
      </div>
      <div className="tarjeta-cuerpo">
        <div>
          <p className="tarjeta-moto">{r.moto} {r.modelo}</p>
          <h3 className="tarjeta-nombre">{r.nombre}</h3>
        </div>
        <div className="tarjeta-pie">
          <span className="precio">C${r.precio}</span>
          {soloVisualizacion ? (
            <span className="agotado">{estaAgotado ? 'Agotado' : 'Disponible'}</span>
          ) : estaAgotado ? (
            <span className="agotado">Agotado</span>
          ) : (
            <button 
              className="boton-agregar" 
              onClick={(e) => {
                e.stopPropagation();
                alAgregar(r);
              }}
            >
              Agregar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
