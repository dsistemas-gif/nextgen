-- Un millón de visitas ficticias para medir consultas (2.4). MySQL 8.4. Tarda menos de un minuto.
USE colibri;
SET SESSION cte_max_recursion_depth = 1000001;
DROP TABLE IF EXISTS visita;
CREATE TABLE visita (
  id_visita INT PRIMARY KEY AUTO_INCREMENT,
  id_campana INT NOT NULL,          -- de 1 a 200; sin clave foránea porque son datos de prueba
  momento DATETIME NOT NULL,
  dispositivo VARCHAR(10) NOT NULL,
  segundos INT NOT NULL );
INSERT INTO visita (id_campana, momento, dispositivo, segundos)
WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 1000000)
SELECT 1 + (i * 7919) % 200, '2026-01-01' + INTERVAL (i * 31) SECOND, ELT(1 + i % 3, 'celular', 'equipo', 'tableta'), (i * 37) % 300 FROM n;
ANALYZE TABLE visita;
SELECT COUNT(*) AS visitas FROM visita;
