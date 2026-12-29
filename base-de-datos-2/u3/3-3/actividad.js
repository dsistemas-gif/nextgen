/* Actividad 3.3 · Detective de planes */
(({ actividad, calcular, consulta, cuestionario, ordenar, encontrar, lineas, sql }) => {
const G=`CREATE TABLE venta_g (id INTEGER PRIMARY KEY, fecha TEXT NOT NULL, id_cliente INT NOT NULL, sucursal INT NOT NULL, total INT NOT NULL);
INSERT INTO venta_g WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<3000) SELECT i, date('2026-01-01','+'||((i*7919)%360)||' days'), 1+(i*104729)%200, 1+(i%8), 100+(i*31)%900 FROM n;`;
const Q1='SELECT id FROM venta_g WHERE id_cliente = 50',Q2='SELECT fecha, total FROM venta_g WHERE id_cliente = 50 ORDER BY fecha DESC LIMIT 5';
actividad({ id: "3.3", unidad: "Unidad III. Optimización de consultas y rendimiento", tema: "Análisis del plan de ejecución de consultas", titulo: "Detective de planes",
  intro: "Lee la radiografía de una consulta, señala al culpable y receta el índice correcto.",
  logro: "Interpretas EXPLAIN, distingues estimado de real y compruebas que el plan cambió.",
  niveles: [
['Señala al culpable','Radiólogo de planes','Encuentra el paso que pesa en tres planes.','Los planes son de MySQL 8.4, simplificados. Se leen de la línea más indentada hacia afuera.',encontrar([
{t:'Cinco últimas ventas de un cliente: 187 ms',html:lineas(['-> Limit: 5 row(s)  (time=187..187 rows=5 loops=1)','   -> Sort: fecha DESC  (time=187..187 rows=5 loops=1)','      -> Filter: (id_cliente = 500)  (time=4..187 rows=50 loops=1)','a:         -> Table scan on venta_grande  (time=0.1..147 rows=1e+6 loops=1)']),fallas:{a:{n:'Recorrido completo',e:'Leyó un millón de filas para conservar 50. Un índice que empiece con id_cliente lo evita.'}},bien:'Este paso agrega poco tiempo. Compara el inicio y el fin.'},
{t:'Una reunión sospechosa: 6 segundos',html:lineas(['-> Nested loop inner join  (time=0.2..6020 rows=1500 loops=1)','   -> Index lookup on c using idx_ciudad  (time=0.1..0.9 rows=300 loops=1)','   -> Filter: (v.id_cliente = c.id_cliente)  (rows=5 loops=300)','a:      -> Table scan on v  (time=0.1..20 rows=60000 loops=300)']),fallas:{a:{n:'20 ms repetidos 300 veces',e:'El tiempo es por repetición: 20 × 300 = 6 000 ms. Falta un índice en venta(id_cliente).'}},bien:'Este paso agrega poco. Multiplica el tiempo por loops.'},
{t:'El optimizador se equivocó',html:lineas(['-> Nested loop  (cost=12 rows=3)  (actual time=1..9500 rows=410000 loops=1)','a:   -> Index lookup on poliza using idx_estado  (cost=1 rows=3)  (actual rows=410000 loops=1)','   -> Single-row lookup on persona using PRIMARY  (actual time=0.02..0.02 rows=1 loops=410000)']),fallas:{a:{n:'Esperaba 3 y llegaron 410 000',e:'Las estadísticas son viejas. ANALYZE TABLE las actualiza y el optimizador podrá elegir otro plan.'}},bien:'Aquí se nota el efecto. Busca dónde nació la mala estimación.'}])],
['Lee los números','Intérprete de planes','Resuelve cuatro cálculos.','Usa rows y loops.',calcular([
['Tiempo real','<p class="mono">actual time=0.4..0.5 rows=12 loops=2000</p>','¿Cuántos milisegundos tomó en total este paso?',1000,'Multiplica el tiempo final por las repeticiones.','0.5 × 2 000 = 1 000 ms.'],
['Filas totales','<p class="mono">rows=12 loops=2000</p>','¿Cuántas filas produjo en total?',24000,'También son por repetición.','12 × 2 000 = 24 000.'],
['Aprovechamiento','<p>El plan leyó 50 000 filas y entregó 25.</p>','¿Cuántas filas leyó por cada una entregada?',2000,'Divide.','Una proporción tan alta suele indicar un índice faltante.'],
['Error de estimación','<p>El optimizador esperaba 40 filas y encontró 8 000.</p>','¿Por cuántas veces se equivocó?',200,'Divide lo real entre lo estimado.','Con un error de 200 veces conviene revisar las estadísticas.']])],
['Receta y comprueba','Cirujana de índices','Crea índices hasta que el plan cambie.','Aquí usas SQLite, que muestra su plan con EXPLAIN QUERY PLAN. SCAN significa recorrer todo; SEARCH, ir directo.',sql([
{t:'De SCAN a SEARCH',guia:'La consulta «'+Q1+'» recorre 3 000 filas. Crea el índice idx_cliente sobre id_cliente. Se mostrará el plan nuevo.',base:G,ini:'EXPLAIN QUERY PLAN '+Q1+';',sol:'CREATE INDEX idx_cliente ON venta_g (id_cliente);',pista:'CREATE INDEX nombre ON tabla (columna);',e:'El plan dice SEARCH y nombra el índice: va directo al cliente 50.',ver:'EXPLAIN QUERY PLAN '+Q1},
{t:'Quita el ordenamiento',guia:'La consulta «'+Q2+'» muestra USE TEMP B-TREE FOR ORDER BY. Crea idx_cli_fecha_total con las columnas que permitan llegar, ordenar y cubrir.',base:G,ini:'CREATE INDEX idx_cli_fecha_total ON venta_g (id_cliente);',sol:'CREATE INDEX idx_cli_fecha_total ON venta_g (id_cliente, fecha, total);',pista:'Igualdad, orden y lo que falta mostrar: tres columnas.',e:'Desapareció el ordenamiento y dice COVERING INDEX: no visita la tabla.',ver:'EXPLAIN QUERY PLAN '+Q2}])],
['Reto final','Médica de consultas','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué hace EXPLAIN ANALYZE que no hace EXPLAIN?','Ejecuta la consulta y mide','Crea índices','Corrige la sintaxis','Borra estadísticas','Evítalo con una consulta que tarda horas.'],
['type: ALL en una tabla de 10 filas:','No preocupa','Es grave','Indica daño en disco','Exige particionar','Recorrer 10 filas es inmediato.'],
['¿Qué significa key: NULL?','No se usó ningún índice','La clave es nula','La tabla está vacía','La consulta es incorrecta','Puede ser normal o el origen del problema.'],
['Using filesort indica:','Un ordenamiento que el índice no resolvió','Un archivo dañado','Que se usó cobertura','Un respaldo','Importa cuando son muchas filas.'],
['Tras cargar millones de filas, ¿qué conviene ejecutar?','ANALYZE TABLE','DROP TABLE','ROLLBACK','SHOW GRANTS','Actualiza las estadísticas.'],
['¿Por dónde se empieza a leer el árbol?','Por la línea más indentada','Por la primera','Por la más larga','Por cualquiera','Ahí se leen los datos.']])]
] });
})(BD);
