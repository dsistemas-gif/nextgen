-- Bases de Datos II. Base inicial de la Librería El Faro (datos ficticios). MySQL 8.4.
-- Vuelve a crear las cinco tablas: borra lo que hayas hecho en la base faro. Úsala solo en tu servidor de práctica.
CREATE DATABASE IF NOT EXISTS faro CHARACTER SET utf8mb4;
USE faro;
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS monedero, detalle_venta, venta, cliente, libro, categoria;
SET FOREIGN_KEY_CHECKS = 1;
CREATE TABLE categoria (
  id_categoria INT PRIMARY KEY,
  nombre VARCHAR(40) NOT NULL UNIQUE
);
CREATE TABLE libro (
  id_libro INT PRIMARY KEY,
  titulo VARCHAR(120) NOT NULL,
  precio DECIMAL(8,2) NOT NULL CHECK (precio > 0),
  existencia INT NOT NULL DEFAULT 0 CHECK (existencia >= 0),
  id_categoria INT NOT NULL,
  FOREIGN KEY (id_categoria) REFERENCES categoria(id_categoria)
);
CREATE TABLE cliente (
  id_cliente INT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL,
  correo VARCHAR(120) UNIQUE,
  ciudad VARCHAR(60) NOT NULL
);
CREATE TABLE venta (
  id_venta INT PRIMARY KEY,
  fecha DATE NOT NULL,
  id_cliente INT NOT NULL,
  FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente)
);
CREATE TABLE detalle_venta (
  id_venta INT NOT NULL,
  id_libro INT NOT NULL,
  cantidad INT NOT NULL CHECK (cantidad > 0),
  precio_unitario DECIMAL(8,2) NOT NULL,
  PRIMARY KEY (id_venta, id_libro),
  FOREIGN KEY (id_venta) REFERENCES venta(id_venta) ON DELETE CASCADE,
  FOREIGN KEY (id_libro) REFERENCES libro(id_libro)
);
INSERT INTO categoria VALUES (1,'Novela'),(2,'Ciencia'),(3,'Tecnología'),(4,'Poesía');
INSERT INTO libro VALUES
 (101,'Mareas de sal',220.00,12,1),(102,'Átomos en casa',310.00,5,2),
 (103,'SQL sin miedo',450.00,8,3),(104,'La última estación',180.00,0,1),
 (105,'Redes para todos',390.00,3,3),(106,'Cielo profundo',275.00,7,2);
INSERT INTO cliente VALUES
 (1,'Ana Ruiz','ana@faro.example','Monterrey'),(2,'Luis Soto','luis@faro.example','Saltillo'),
 (3,'Marta Gil','marta@faro.example','Monterrey'),(4,'Iván Cruz',NULL,'Puebla'),
 (5,'Sofía Lara','sofia@faro.example','Saltillo');
INSERT INTO venta VALUES (1001,'2026-10-03',1),(1002,'2026-10-05',2),(1003,'2026-10-05',1),(1004,'2026-10-12',3),(1005,'2026-10-20',5);
INSERT INTO detalle_venta VALUES (1001,101,1,220.00),(1001,103,1,450.00),(1002,102,2,310.00),(1003,105,1,390.00),(1004,103,1,450.00),(1004,106,2,275.00),(1004,101,1,220.00),(1005,104,3,180.00);
-- Comprobación: debe mostrar 6, 5, 5, 8 y 3440.00
SELECT (SELECT COUNT(*) FROM libro) AS libros, (SELECT COUNT(*) FROM cliente) AS clientes, (SELECT COUNT(*) FROM venta) AS ventas, (SELECT COUNT(*) FROM detalle_venta) AS renglones, (SELECT SUM(cantidad*precio_unitario) FROM detalle_venta) AS total;
