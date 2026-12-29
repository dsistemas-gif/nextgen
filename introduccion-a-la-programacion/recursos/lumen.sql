-- Base de práctica de la Papelería Lumen (negocio ficticio). Libro Introducción a la Programación.
PRAGMA foreign_keys = ON;
CREATE TABLE producto (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL UNIQUE,
  precio NUMERIC NOT NULL CHECK (precio > 0),
  existencia INTEGER NOT NULL DEFAULT 0 CHECK (existencia >= 0)
);
CREATE TABLE venta (
  id INTEGER PRIMARY KEY,
  id_producto INTEGER NOT NULL REFERENCES producto(id),
  cantidad INTEGER NOT NULL CHECK (cantidad > 0)
);
INSERT INTO producto VALUES (1,'Cuaderno',38.5,24),(2,'Pluma',9,90),(3,'Mochila',420,5),(4,'Marcador',22,0),(5,'Calculadora',310,8);
INSERT INTO venta VALUES (1,1,4),(2,2,10),(3,3,1),(4,2,5);
