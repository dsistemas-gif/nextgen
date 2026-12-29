-- Bases de Datos II, actividad 2.3. Seis cuentas ficticias con problemas a propósito.
-- SOLO para un servidor de práctica sin conexión a internet. Requiere la base faro. Al final están las instrucciones para borrarlas.
CREATE USER 'aud_caja'@'%' IDENTIFIED BY 'caja';
GRANT SELECT, INSERT, UPDATE, DELETE ON faro.* TO 'aud_caja'@'%';
CREATE USER 'aud_web'@'%' IDENTIFIED BY 'Tienda-Web-2026';
GRANT ALL PRIVILEGES ON *.* TO 'aud_web'@'%';
CREATE USER 'aud_reportes'@'10.0.0.%' IDENTIFIED BY 'Graficas-Mes-41';
GRANT SELECT ON faro.* TO 'aud_reportes'@'10.0.0.%';
CREATE USER 'aud_respaldo'@'localhost' IDENTIFIED BY 'Copia-Nocturna-73';
GRANT SELECT, SHOW VIEW, TRIGGER, EVENT, LOCK TABLES ON faro.* TO 'aud_respaldo'@'localhost';
CREATE USER 'aud_luis'@'%' IDENTIFIED BY 'Luis-Faro-19' COMMENT 'Dejo la empresa en marzo de 2026';
GRANT SELECT, INSERT ON faro.* TO 'aud_luis'@'%' WITH GRANT OPTION;
CREATE USER 'aud_almacen'@'10.0.0.%' IDENTIFIED BY 'Muelle-Sur-28';
GRANT SELECT, UPDATE ON faro.libro TO 'aud_almacen'@'10.0.0.%';
-- Revisa cada una con SHOW GRANTS FOR 'cuenta'@'origen';
-- Al terminar:
-- DROP USER 'aud_caja'@'%', 'aud_web'@'%', 'aud_reportes'@'10.0.0.%', 'aud_respaldo'@'localhost', 'aud_luis'@'%', 'aud_almacen'@'10.0.0.%';
