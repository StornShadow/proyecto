-- =========================================================================
-- 1. CREACIÓN Y USO DE LA BASE DE DATOS
-- =========================================================================
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'TiendaRepuestos')
BEGIN
    CREATE DATABASE TiendaRepuestos;
END;
GO

USE TiendaRepuestos;
GO

-- =========================================================================
-- 2. LIMPIEZA DE TABLAS PREVIAS (Para evitar conflictos de claves foráneas)
-- =========================================================================
IF OBJECT_ID('Detalles_Pedido', 'U') IS NOT NULL DROP TABLE Detalles_Pedido;
IF OBJECT_ID('Movimientos_Inventario', 'U') IS NOT NULL DROP TABLE Movimientos_Inventario;
IF OBJECT_ID('Pedidos', 'U') IS NOT NULL DROP TABLE Pedidos;
IF OBJECT_ID('Repuestos', 'U') IS NOT NULL DROP TABLE Repuestos;
IF OBJECT_ID('Usuarios', 'U') IS NOT NULL DROP TABLE Usuarios;
GO

-- =========================================================================
-- 3. TABLA: Usuarios (Login, Registro y Roles)
-- =========================================================================
CREATE TABLE Usuarios (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    usuario NVARCHAR(50) NOT NULL UNIQUE,
    password NVARCHAR(100) NOT NULL,
    rol VARCHAR(20) NOT NULL DEFAULT 'usuario', -- 'admin' o 'usuario'
    creado_en DATETIME DEFAULT GETDATE()
);

-- =========================================================================
-- 4. TABLA: Repuestos (Inventario real, SKU y Descripción técnica)
-- =========================================================================
CREATE TABLE Repuestos (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(150) NOT NULL,
    moto NVARCHAR(50) NOT NULL,
    modelo NVARCHAR(50) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    agotado BIT DEFAULT 0,                       -- 0 = Disponible, 1 = Agotado
    imagen NVARCHAR(500) NULL,
    sku VARCHAR(50) NULL,
    descripcion NVARCHAR(MAX) NULL,
    stock_actual INT DEFAULT 15,
    stock_minimo INT DEFAULT 4,
    creado_en DATETIME DEFAULT GETDATE()
);

-- =========================================================================
-- 5. TABLA: Pedidos
-- =========================================================================
CREATE TABLE Pedidos (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre_cliente NVARCHAR(100) NOT NULL,
    telefono NVARCHAR(30) NOT NULL,
    direccion NVARCHAR(250) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    estado VARCHAR(30) DEFAULT 'COMPLETADO',
    fecha DATETIME DEFAULT GETDATE()
);

-- =========================================================================
-- 6. TABLA: Detalles_Pedido
-- =========================================================================
CREATE TABLE Detalles_Pedido (
    id INT IDENTITY(1,1) PRIMARY KEY,
    pedido_id INT NOT NULL FOREIGN KEY REFERENCES Pedidos(id) ON DELETE CASCADE,
    repuesto_id INT NOT NULL FOREIGN KEY REFERENCES Repuestos(id),
    repuesto_nombre NVARCHAR(150) NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL
);

-- =========================================================================
-- 7. TABLA: Movimientos_Inventario (Kardex de entradas y salidas)
-- =========================================================================
CREATE TABLE Movimientos_Inventario (
    id INT IDENTITY(1,1) PRIMARY KEY,
    repuesto_id INT NOT NULL FOREIGN KEY REFERENCES Repuestos(id) ON DELETE CASCADE,
    tipo VARCHAR(20) NOT NULL,                  -- 'ENTRADA', 'VENTA', 'AJUSTE'
    cantidad INT NOT NULL,
    motivo NVARCHAR(200) NULL,
    fecha DATETIME DEFAULT GETDATE()
);
GO

-- =========================================================================
-- 8. ⚡ TRIGGER DE RESTRICCIÓN AUTOMÁTICA DE STOCK (LA REGLA CLAVE)
-- Se activa cada vez que se inserta o modifica el stock de un repuesto:
-- Si stock_actual <= 0  -->  pasa a agotado = 1 (Agotado)
-- Si stock_actual > 0   -->  pasa a agotado = 0 (Disponible)
-- =========================================================================
CREATE TRIGGER TR_ControlEstadoAgotado
ON Repuestos
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    -- Caso 1: Se agota el producto al llegar a 0 o menos
    UPDATE Repuestos
    SET agotado = 1
    FROM Repuestos r
    INNER JOIN inserted i ON r.id = i.id
    WHERE r.stock_actual <= 0 AND r.agotado = 0;

    -- Caso 2: Se agrega mercancía y vuelve a tener existencias
    UPDATE Repuestos
    SET agotado = 0
    FROM Repuestos r
    INNER JOIN inserted i ON r.id = i.id
    WHERE r.stock_actual > 0 AND r.agotado = 1;
END;
GO

-- =========================================================================
-- 9. DATOS DE PRUEBA LISTOS PARA FUNCIONAR
-- =========================================================================

-- A. Usuarios (Contraseña: admin123 y cliente123)
INSERT INTO Usuarios (nombre, usuario, password, rol) VALUES
('Administrador', 'admin', 'admin123', 'admin'),
('Cliente Demostración', 'cliente', 'cliente123', 'usuario');

-- B. Repuestos con descripciones y stock inicial
-- Nota: La bujía arranca en stock 0 para que compruebes que el Trigger la pone 'Agotado' al instante.
INSERT INTO Repuestos (nombre, moto, modelo, precio, imagen, sku, descripcion, stock_actual, stock_minimo) VALUES
('Pastillas de freno delanteras', 'Honda', 'CB125', 550.00, 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=500', 'BRK-HON-01', 'Compuesto cerámico sinterizado de alta disipación térmica para frenado óptimo en seco y mojado.', 18, 4),
('Kit de arrastre (cadena y piñón)', 'Bajaj', 'Boxer 150', 1650.00, 'https://images.unsplash.com/photo-1486496146582-9ffcd0b2b2b7?w=500', 'ARR-BAJ-02', 'Acero 1045 templado de alta resistencia al desgaste en trabajo pesado urbano y carretera.', 10, 3),
('Bujía de iridio', 'Yamaha', 'FZ16', 300.00, 'https://images.unsplash.com/photo-1589148938909-4d241c91ee52?w=500', 'BUJ-NGK-03', 'Electrodo fino de iridio para encendido instantáneo, mayor chispa y menor consumo de gasolina.', 0, 4),
('Filtro de aceite', 'Yamaha', 'YBR125', 240.00, 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=500', 'FLT-YAM-04', 'Microfiltración de partículas que alarga la vida útil y garantiza lubricación limpia al motor.', 3, 5),
('Aceite 4T 20W50, 1 litro', 'Todas', 'Universal', 440.00, 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=500', 'LUB-4T-05', 'Lubricante multigrado mineral con aditivos antidesgaste para embragues húmedos JASO MA2.', 30, 6),
('Amortiguador trasero', 'Suzuki', 'GN125', 2400.00, 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=500', 'SUS-SUZ-06', 'Doble amortiguación hidráulica con precarga de resorte regulable en 5 posiciones.', 2, 2);

-- C. Pedidos de prueba para que el Dashboard muestre estadísticas de inmediato
INSERT INTO Pedidos (nombre_cliente, telefono, direccion, total, estado, fecha) VALUES
('Carlos Mendoza', '8888-1122', 'Barrio San Judas', 1650.00, 'COMPLETADO', DATEADD(DAY, -2, GETDATE())),
('María Ruiz', '8765-4321', 'Colonia Centroamérica', 1100.00, 'COMPLETADO', DATEADD(DAY, -1, GETDATE()));

INSERT INTO Detalles_Pedido (pedido_id, repuesto_id, repuesto_nombre, cantidad, precio_unitario) VALUES
(1, 2, 'Kit de arrastre (cadena y piñón)', 1, 1650.00),
(2, 1, 'Pastillas de freno delanteras', 2, 550.00);

-- D. Movimientos iniciales en el Kardex
INSERT INTO Movimientos_Inventario (repuesto_id, tipo, cantidad, motivo) VALUES
(1, 'ENTRADA', 20, 'Inventario inicial de bodega'),
(1, 'VENTA', 2, 'Venta en Pedido #2'),
(2, 'ENTRADA', 11, 'Inventario inicial de bodega'),
(2, 'VENTA', 1, 'Venta en Pedido #1');
GO

PRINT '¡Base de datos TiendaRepuestos y Trigger de Stock configurados con éxito!';
