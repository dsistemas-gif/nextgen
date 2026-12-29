-- Bases de Datos I. Tabla de práctica con un millón de ventas ficticias. Requiere MySQL 8.4 y una base de práctica.
SET SESSION cte_max_recursion_depth=1000001;
CREATE TABLE venta_grande (id INT PRIMARY KEY, fecha DATE NOT NULL, id_cliente INT NOT NULL, total DECIMAL(8,2) NOT NULL);
INSERT INTO venta_grande WITH RECURSIVE n AS (SELECT 1 i UNION ALL SELECT i+1 FROM n WHERE i<1000000) SELECT i, DATE_ADD('2024-01-01', INTERVAL (i*7919) MOD 1000 DAY), 1+(i*104729) MOD 20000, 100+(i*31) MOD 900 FROM n;
ANALYZE TABLE venta_grande;
-- Mide y anota el tiempo de cada paso.
SELECT COUNT(*), SUM(total) FROM venta_grande WHERE id_cliente = 500;
EXPLAIN SELECT COUNT(*), SUM(total) FROM venta_grande WHERE id_cliente = 500;
CREATE INDEX idx_vg_cliente ON venta_grande (id_cliente);
SELECT COUNT(*), SUM(total) FROM venta_grande WHERE id_cliente = 500;
EXPLAIN SELECT COUNT(*), SUM(total) FROM venta_grande WHERE id_cliente = 500;
CREATE INDEX idx_vg_fecha ON venta_grande (fecha);
EXPLAIN SELECT SUM(total) FROM venta_grande WHERE YEAR(fecha) = 2026 AND MONTH(fecha) = 5;
EXPLAIN SELECT SUM(total) FROM venta_grande WHERE fecha >= '2026-05-01' AND fecha < '2026-06-01';
-- Al terminar: DROP TABLE venta_grande;
