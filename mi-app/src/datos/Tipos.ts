export type Repuesto = {
  id: number;
  nombre: string;
  moto: string;
  modelo: string;
  precio: number;
  agotado: boolean;
};
 
export type ItemCarro = Repuesto & { cantidad: number };
 
export type Orden = 'normal' | 'barato' | 'caro';