import type { Repuesto } from './Tipos';

export const repuestos: Repuesto[] = [
  { 
    id: 1, 
    nombre: 'Pastillas de freno delanteras', 
    moto: 'Honda', 
    modelo: 'CB125', 
    precio: 550, 
    agotado: false,
    stock_actual: 18,
    stock_minimo: 4,
    sku: 'BRK-HON-01',
    descripcion: 'Compuesto cerámico sinterizado de alta disipación térmica para frenado óptimo.'
  },
  { 
    id: 2, 
    nombre: 'Kit de arrastre (cadena y piñón)', 
    moto: 'Bajaj', 
    modelo: 'Boxer 150', 
    precio: 1650, 
    agotado: false,
    stock_actual: 10,
    stock_minimo: 3,
    sku: 'ARR-BAJ-02',
    descripcion: 'Acero templado 1045 para máxima resistencia al desgaste en trabajo pesado.'
  },
  { 
    id: 3, 
    nombre: 'Bujía de iridio', 
    moto: 'Yamaha', 
    modelo: 'FZ16', 
    precio: 300, 
    agotado: true,
    stock_actual: 0,
    stock_minimo: 4,
    sku: 'BUJ-NGK-03',
    descripcion: 'Electrodo fino de iridio para encendido instantáneo y ahorro de combustible.'
  },
  { 
    id: 4, 
    nombre: 'Filtro de aceite', 
    moto: 'Yamaha', 
    modelo: 'YBR125', 
    precio: 240, 
    agotado: false,
    stock_actual: 3,
    stock_minimo: 5,
    sku: 'FLT-YAM-04',
    descripcion: 'Microfiltración de partículas que alarga la vida útil y lubricación del motor.'
  },
  { 
    id: 5, 
    nombre: 'Aceite 4T, 1 litro', 
    moto: 'Todas', 
    modelo: 'Universal', 
    precio: 440, 
    agotado: false,
    stock_actual: 30,
    stock_minimo: 6,
    sku: 'LUB-4T-05',
    descripcion: 'Lubricante multigrado mineral con aditivos antidesgaste para embragues húmedos.'
  },
  { 
    id: 6, 
    nombre: 'Amortiguador trasero', 
    moto: 'Suzuki', 
    modelo: 'GN125', 
    precio: 2400, 
    agotado: false,
    stock_actual: 2,
    stock_minimo: 2,
    sku: 'SUS-SUZ-06',
    descripcion: 'Doble amortiguación hidráulica con precarga de resorte regulable.'
  },
];
