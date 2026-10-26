import { NOMBRE_TIENDA, WHATSAPP } from '../datos/Config';
 
export default function Encabezado() {
  return (
    <header className="bg-black text-white border-b-4 border-red-600">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        <h1 className="text-2xl font-black tracking-tight">{NOMBRE_TIENDA}</h1>
        <span className="text-sm text-stone-300">WhatsApp: {WHATSAPP.slice(3, 7)}-{WHATSAPP.slice(7)}</span>
      </div>
    </header>
  );
}
 