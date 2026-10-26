import type { Repuesto } from './Tipos';
 
export const repuestos: Repuesto[] = [
  { id: 1, nombre: 'Pastillas de freno delanteras', moto: 'Honda', modelo: 'CB125', precio: 550, agotado: false },
  { id: 2, nombre: 'Kit de arrastre (cadena y piñón)', moto: 'Bajaj', modelo: 'Boxer 150', precio: 1650, agotado: false },
  { id: 3, nombre: 'Bujía de iridio', moto: 'Yamaha', modelo: 'FZ16', precio: 300, agotado: true },
  { id: 4, nombre: 'Filtro de aceite', moto: 'Yamaha', modelo: 'YBR125', precio: 240, agotado: false },
  { id: 5, nombre: 'Aceite 4T, 1 litro', moto: 'Todas', modelo: 'Universal', precio: 440, agotado: false },
  { id: 6, nombre: 'Amortiguador trasero', moto: 'Suzuki', modelo: 'GN125', precio: 2400, agotado: false },
];
 