import type { Repuesto } from '../datos/Tipos';

export async function obtenerRepuestos(): Promise<Repuesto[] | null> {
  try {
    const respuesta = await fetch('http://localhost:8000/api/repuestos');
    if (!respuesta.ok) return null;

    return (await respuesta.json()) as Repuesto[];
  } catch {
    console.warn('Backend desconectado: usando catálogo de respaldo local.');
    return null;
  }
}
