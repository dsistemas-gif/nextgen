-- Bases de Datos II. Consultas para el taller 3.2 (1 a 5) y el cierre de la Unidad III (1 a 8).
-- Requiere venta-grande.sql. Empieza sin índices secundarios. Antepón EXPLAIN ANALYZE para medir.
USE faro;
-- 1. Ventas de diciembre de 2025. Se ejecuta 40 veces al día.
SELECT SUM(total) FROM venta_grande WHERE YEAR(fecha) = 2025 AND MONTH(fecha) = 12;
-- 2. Ventas que con IVA rebasan 1 150 pesos. 20 veces al día.
SELECT COUNT(*) FROM venta_grande WHERE total * 1.16 > 1150;
-- 3. Últimas cinco compras de un cliente, en su portal. 20 000 veces al día.
SELECT * FROM venta_grande WHERE id_cliente = 500 ORDER BY fecha DESC, id DESC LIMIT 5;
-- 4. Ventas del día en una sucursal, en la pantalla del mostrador. 4 800 veces al día.
SELECT COUNT(*) FROM venta_grande WHERE DATE_FORMAT(fecha, '%Y-%m-%d') = '2026-05-10' AND sucursal = 1;
-- 5. Página 45 001 del listado de ventas. 300 veces al día.
SELECT id, total FROM venta_grande ORDER BY id LIMIT 20 OFFSET 900000;
-- 6. Totales por mes para el tablero de gerencia. 1 200 veces al día.
SELECT YEAR(fecha), MONTH(fecha), SUM(total) FROM venta_grande GROUP BY YEAR(fecha), MONTH(fecha);
-- 7. Clientes con alguna cancelación. 2 veces al día.
SELECT COUNT(DISTINCT id_cliente) FROM venta_grande WHERE estado = 'C';
-- 8. Total de una venta por su número. 200 000 veces al día.
SELECT total FROM venta_grande WHERE id = 500000;
