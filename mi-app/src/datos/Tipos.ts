export type Repuesto = {
  id: number;
  nombre: string;
  moto: string;
  modelo: string;
  precio: number;
  agotado: boolean;
  imagen?: string;
  sku?: string;
  descripcion?: string;
  stock_actual: number;
  stock_minimo: number;
};

export type ItemCarro = Repuesto & { cantidad: number };

export type Orden = 'normal' | 'barato' | 'caro';

export interface UsuarioSesion {
  id: number;
  nombre: string;
  usuario: string;
  rol: 'admin' | 'usuario';
  token: string;
}

export interface ProductoRanking {
  id: number;
  nombre: string;
  moto: string;
  modelo: string;
  precio: number;
  stock_actual: number;
  total_vendido: number;
}

export interface ResumenDashboard {
  total_ventas_dinero: number;
  total_pedidos: number;
  productos_stock_bajo: number;
  mas_vendidos: ProductoRanking[];
  menos_vendidos: ProductoRanking[];
}
