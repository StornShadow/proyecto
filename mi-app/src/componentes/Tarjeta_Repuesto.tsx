import type { Repuesto } from '../datos/Tipos';
 
type Props = {
  repuesto: Repuesto;
  alAgregar: (repuesto: Repuesto) => void;
};
 
export default function TarjetaRepuesto({ repuesto: r, alAgregar }: Props) {
  return (
    <div className="bg-white border-2 border-black flex flex-col">
      <div className="bg-stone-900 text-red-500 h-28 flex items-center justify-center text-5xl font-black">
        {r.moto === 'Todas' ? '4T' : r.moto[0]}
      </div>
      <div className="p-3 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs text-stone-500">{r.moto} {r.modelo}</p>
          <h3 className="font-bold leading-snug">{r.nombre}</h3>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-black">C${r.precio}</span>
          {r.agotado ? (
            <span className="text-sm font-bold text-stone-500 border border-stone-400 px-2 py-1">Agotado</span>
          ) : (
            <button
              onClick={() => alAgregar(r)}
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-bold px-3 py-1.5"
            >
              Agregar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}