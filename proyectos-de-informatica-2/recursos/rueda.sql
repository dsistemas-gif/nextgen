-- Rueda Libre: base de práctica de Proyectos de Informática II (datos ficticios). PostgreSQL 19
-- Uso: createdb rueda && psql -d rueda -f rueda.sql
CREATE TABLE estacion (
  id_estacion INT PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL UNIQUE,
  zona VARCHAR(20) NOT NULL,
  capacidad INT NOT NULL CHECK (capacidad > 0)
);
CREATE TABLE usuario (
  id_usuario INT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL,
  correo VARCHAR(120) UNIQUE,
  plan VARCHAR(12) NOT NULL CHECK (plan IN ('Anual', 'Mensual', 'Por viaje'))
);
CREATE TABLE bicicleta (
  id_bici INT PRIMARY KEY,
  modelo VARCHAR(20) NOT NULL,
  estado VARCHAR(12) NOT NULL CHECK (estado IN ('disponible', 'en viaje', 'taller')),
  id_estacion INT REFERENCES estacion(id_estacion)
);
CREATE TABLE viaje (
  id_viaje INT PRIMARY KEY,
  id_usuario INT NOT NULL REFERENCES usuario(id_usuario),
  id_bici INT NOT NULL REFERENCES bicicleta(id_bici),
  id_origen INT NOT NULL REFERENCES estacion(id_estacion),
  id_destino INT REFERENCES estacion(id_estacion),
  inicio TIMESTAMP NOT NULL,
  fin TIMESTAMP,
  costo DECIMAL(8,2) CHECK (costo >= 0),
  CHECK (fin IS NULL OR fin > inicio)
);
CREATE TABLE reporte (
  id_reporte INT PRIMARY KEY,
  id_bici INT NOT NULL REFERENCES bicicleta(id_bici),
  fecha DATE NOT NULL,
  falla VARCHAR(40) NOT NULL,
  resuelto BOOLEAN NOT NULL DEFAULT FALSE
);
INSERT INTO estacion VALUES (1,'Parque Norte','Norte',20),(2,'Universidad','Norte',30),(3,'Mercado Viejo','Centro',15),(4,'Plaza Central','Centro',40),(5,'Estadio','Sur',25);
INSERT INTO usuario VALUES (1,'Dana Ríos','dana@rueda.example','Anual'),(2,'Omar Peña','omar@rueda.example','Mensual'),(3,'Lucía Vera','lucia@rueda.example','Anual'),(4,'Teo Mena',NULL,'Por viaje'),(5,'Nora Paz','nora@rueda.example','Mensual');
INSERT INTO bicicleta VALUES (201,'Urbana','disponible',4),(202,'Urbana','disponible',3),(203,'Eléctrica','disponible',5),(204,'Urbana','en viaje',NULL),(205,'Eléctrica','taller',NULL),(206,'Eléctrica','disponible',2);
INSERT INTO viaje VALUES
 (5001,1,201,1,3,'2026-10-05 07:10','2026-10-05 07:32',12.00),
 (5002,2,203,2,4,'2026-10-05 08:05','2026-10-05 08:50',35.00),
 (5003,1,202,3,1,'2026-10-05 18:20','2026-10-05 18:45',12.00),
 (5004,4,206,4,2,'2026-10-06 09:00','2026-10-06 09:18',28.00),
 (5005,3,201,3,4,'2026-10-06 13:15','2026-10-06 13:50',18.00),
 (5006,5,203,4,5,'2026-10-07 07:40','2026-10-07 08:40',42.00),
 (5007,2,202,1,3,'2026-10-07 19:05','2026-10-07 19:20',12.00),
 (5008,3,204,5,NULL,'2026-10-08 08:00',NULL,NULL);
INSERT INTO reporte VALUES (1,203,'2026-10-02','Llanta',TRUE),(2,205,'2026-10-04','Frenos',FALSE),(3,201,'2026-09-28','Cadena',TRUE),(4,205,'2026-10-09','Batería',FALSE);

-- Tabla adicional para el subtema 4.2 (red de rutas)
CREATE TABLE ruta (
  id INT PRIMARY KEY,
  desde INT NOT NULL REFERENCES estacion(id_estacion),
  hasta INT NOT NULL REFERENCES estacion(id_estacion),
  km NUMERIC(4,1) NOT NULL CHECK (km > 0)
);
INSERT INTO ruta VALUES (1,1,3,2.5),(2,3,4,1.2),(3,4,5,4.0),(4,2,4,3.1),(5,4,2,3.1),(6,3,1,2.5);
