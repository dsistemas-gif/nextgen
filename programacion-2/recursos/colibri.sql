-- Base de práctica de Colibrí, agencia ficticia de marketing digital. Personas y correos inventados.
DROP DATABASE IF EXISTS colibri;
CREATE DATABASE colibri CHARACTER SET utf8mb4;
USE colibri;
CREATE TABLE campana (
  id_campana INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(80) NOT NULL UNIQUE,
  canal ENUM('correo','redes','buscador') NOT NULL,
  presupuesto DECIMAL(10,2) NOT NULL CHECK (presupuesto >= 0),
  activa BOOLEAN NOT NULL DEFAULT TRUE );
CREATE TABLE prospecto (
  id_prospecto INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(80) NOT NULL,
  correo VARCHAR(120) NOT NULL,
  id_campana INT NOT NULL,
  creado DATE NOT NULL DEFAULT (CURRENT_DATE),
  UNIQUE (correo, id_campana),
  FOREIGN KEY (id_campana) REFERENCES campana(id_campana) );
CREATE TABLE etiqueta (
  id_etiqueta INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(40) NOT NULL UNIQUE );
CREATE TABLE prospecto_etiqueta (
  id_prospecto INT NOT NULL,
  id_etiqueta INT NOT NULL,
  PRIMARY KEY (id_prospecto, id_etiqueta),
  FOREIGN KEY (id_prospecto) REFERENCES prospecto(id_prospecto) ON DELETE CASCADE,
  FOREIGN KEY (id_etiqueta) REFERENCES etiqueta(id_etiqueta) );
CREATE TABLE usuario (
  id_usuario INT PRIMARY KEY AUTO_INCREMENT,
  correo VARCHAR(120) NOT NULL UNIQUE,
  hash VARCHAR(255) NOT NULL,
  rol ENUM('admin','editor','lector') NOT NULL DEFAULT 'lector' );
INSERT INTO campana VALUES (1,'Regreso a clases','correo',8000,FALSE),(2,'Feria del café','redes',12000,TRUE),(3,'Buen Fin','buscador',25000,TRUE),(4,'Posada','redes',6000,TRUE);
INSERT INTO prospecto VALUES
 (1,'Ana Ruiz','ana@correo.example',1,'2026-08-10'),(2,'Luis Soto','luis@correo.example',1,'2026-08-12'),
 (3,'Marta Gil','marta@correo.example',2,'2026-10-02'),(4,'Ana Ruiz','ana@correo.example',2,'2026-10-03'),
 (5,'Iván Cruz','ivan@correo.example',2,'2026-10-05'),(6,'Sofía Lara','sofia@correo.example',3,'2026-11-13'),
 (7,'Luis Soto','luis@correo.example',3,'2026-11-14'),(8,'Nora Paz','nora@correo.example',3,'2026-11-14');
INSERT INTO etiqueta VALUES (1,'cliente'),(2,'estudiante'),(3,'mayoreo');
INSERT INTO prospecto_etiqueta VALUES (1,2),(3,1),(3,3),(6,1),(8,3);
