-- Un millón de viajes ficticios para el subtema 3.2. PostgreSQL 13 o posterior
-- Uso: psql -d rueda -f viaje-grande.sql   (ocupa unos 95 MB)
DROP TABLE IF EXISTS viaje_grande;
CREATE TABLE viaje_grande (
  id_viaje BIGINT PRIMARY KEY,
  id_usuario INT NOT NULL,
  id_bici INT NOT NULL,
  id_origen INT NOT NULL,
  inicio TIMESTAMP NOT NULL,
  minutos INT NOT NULL,
  costo NUMERIC(8,2) NOT NULL
);
INSERT INTO viaje_grande
SELECT g, (g * 7919::BIGINT) % 20000 + 1, (g * 104729::BIGINT) % 800 + 1, (g * 31::BIGINT) % 60 + 1,
       TIMESTAMP '2026-01-01' + (g * 26) * INTERVAL '1 second', (g * 13) % 55 + 5, (g * 17) % 40 + 8
FROM generate_series(1, 1000000) g;
VACUUM ANALYZE viaje_grande;
SELECT COUNT(*) AS viajes, SUM(costo) AS ingreso FROM viaje_grande;   -- 1000000 y 27500000.00
