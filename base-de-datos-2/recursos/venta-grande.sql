-- Bases de Datos II. Un millón de ventas ficticias para la Unidad III. Requiere MySQL 8.4 y una base de práctica (ejemplo: USE faro;).
SET SESSION cte_max_recursion_depth = 1000001;
DROP TABLE IF EXISTS venta_grande;
CREATE TABLE venta_grande (
  id INT PRIMARY KEY, fecha DATE NOT NULL, id_cliente INT NOT NULL,
  sucursal TINYINT NOT NULL, estado CHAR(1) NOT NULL, -- P pagada, C cancelada
  total DECIMAL(8,2) NOT NULL );
INSERT INTO venta_grande
WITH RECURSIVE n AS (SELECT 1 i UNION ALL SELECT i+1 FROM n WHERE i < 1000000)
SELECT i, DATE_ADD('2024-01-01', INTERVAL (i*7919) MOD 1000 DAY), 1+(i*104729) MOD 20000,
       1+(i*13) MOD 4, IF(i MOD 100 = 0, 'C', 'P'), 100+(i*31) MOD 900 FROM n;
ANALYZE TABLE venta_grande;
SELECT COUNT(*) AS filas FROM venta_grande;  -- 1000000
-- Al terminar la unidad: DROP TABLE venta_grande;
