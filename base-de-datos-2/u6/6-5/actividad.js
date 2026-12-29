/* Actividad 6.5 · Cambio sin cerrar */
(({ actividad, FARO, clasificar, cuestionario, ordenar, sql }) => {
const B1=FARO+'ALTER TABLE cliente ADD COLUMN municipio VARCHAR(60);';
actividad({ id: "6.5", unidad: "Unidad VI. Administración y tuning de bases de datos", tema: "Actualizaciones y migraciones de bases de datos", titulo: "Cambio sin cerrar",
  intro: "Cambia la estructura de la tienda mientras la gente sigue comprando.",
  logro: "Aplicas expandir y contraer, verificas una migración y defines cuándo regresar.",
  niveles: [
['Cambia sin cerrar','Coreógrafa de cambios','Ordena dos cambios por etapas.','Mientras dure el cambio, el programa viejo y el nuevo deben funcionar.',ordenar([
['Renombrar ciudad a municipio','Solo ciudad','Solo municipio','Primero se agrega, al final se quita.',[['Agregar la columna municipio','El programa viejo ni se entera.'],['Escribir en las dos columnas','Los datos nuevos quedan en ambas.'],['Copiar los datos antiguos por lotes','Sin bloquear la tabla completa.'],['Comparar: debe haber 0 diferencias','Se comprueba antes de confiar.'],['Cambiar las lecturas a municipio','Todavía se puede volver.'],['Esperar varios días y respaldar','La pausa descubre programas olvidados.'],['Eliminar la columna ciudad','El único paso sin regreso directo.']]],
['Actualizar de versión con una réplica','Versión anterior en uso','Versión nueva en uso','Se prueba primero donde no hay ventas.',[['Leer las notas y ejecutar el verificador','Descubre incompatibilidades.'],['Actualizar la réplica','La tienda sigue en la fuente.'],['Probar con lecturas reales y medir','Se compara con la línea base.'],['Hacer el relevo en la ventana anunciada','Con una hora límite para regresar.'],['Conservar el servidor anterior intacto','Es el plan de regreso.']]]])],
['Migra de verdad','Migrador cuidadoso','Ejecuta la migración en una base real.','Cada reto parte del estado que dejó el anterior.',sql([
{t:'1. Expandir',guia:'Agrega a cliente la columna municipio, de tipo VARCHAR(60), sin quitar ciudad.',ini:'',sol:'ALTER TABLE cliente ADD COLUMN municipio VARCHAR(60);',pista:'ALTER TABLE tabla ADD COLUMN nombre tipo;',e:'En MySQL, con ALGORITHM=INSTANT, tomó 0.03 s sobre un millón de filas.',ver:'SELECT id_cliente, ciudad, municipio FROM cliente'},
{t:'2. Copiar lo que falta',guia:'La clienta 3 ya se actualizó con el programa nuevo. Copia ciudad en municipio solo donde municipio sea nulo.',base:B1+"UPDATE cliente SET municipio = 'San Pedro' WHERE id_cliente = 3;",ini:'UPDATE cliente SET municipio = ciudad;',sol:'UPDATE cliente SET municipio = ciudad WHERE municipio IS NULL;',pista:'Agrega WHERE municipio IS NULL.',e:'Sin la condición se habría perdido el dato nuevo de Marta.',ver:'SELECT id_cliente, ciudad, municipio FROM cliente'},
{t:'3. Verificar',guia:'Muestra id_cliente de las filas en que ciudad y municipio difieren, también si una es nula. En SQLite se usa IS NOT; en MySQL, NOT (a <=> b).',base:B1+"UPDATE cliente SET municipio = ciudad; UPDATE cliente SET municipio = NULL WHERE id_cliente = 4; UPDATE cliente SET municipio = 'Saltilo' WHERE id_cliente = 2;",ini:'SELECT id_cliente\nFROM cliente\nWHERE municipio <> ciudad;',sol:'SELECT id_cliente\nFROM cliente\nWHERE municipio IS NOT ciudad;',pista:'Con <> los nulos no aparecen. Escribe municipio IS NOT ciudad.',e:'Aparecen dos: un error de captura y un nulo que <> escondía.'},
{t:'4. Contraer',guia:'Hay 0 diferencias, respaldo reciente y nadie usa ciudad. Elimínala.',base:B1+'UPDATE cliente SET municipio = ciudad;',ini:'',sol:'ALTER TABLE cliente DROP COLUMN ciudad;',pista:'ALTER TABLE … DROP COLUMN …',e:'Cambio terminado sin cerrar la tienda.',ver:'SELECT * FROM cliente'}])],
['¿Seguir o regresar?','Jueza del regreso','Decide en ocho momentos.','La ventana es de 1:00 a 3:00 y el límite para decidir el regreso es 2:15.',clasificar(['Continuar|Todo dentro del plan','Regresar|Se cumplió una condición de regreso','Posponer|Falta algo antes de empezar'],[
['1:20. La copia va al 40% y se esperaba 38%.',0,'Va conforme al plan.'],
['2:20. La copia va al 55% y falta más de una hora.',1,'Se pasó el límite de decisión.'],
['0:50. El respaldo de hoy no se ha comprobado.',2,'Sin respaldo probado no se empieza.'],
['1:40. Los totales coinciden y las pruebas pasan.',0,'Hay evidencia para seguir.'],
['1:55. Faltan 4 000 clientes y nadie sabe por qué.',1,'No se abre con datos incompletos sin explicación.'],
['0:45. La persona que conoce el sistema de pagos no contesta.',2,'Falta alguien indispensable.'],
['1:30. Una advertencia prevista en el ensayo.',0,'Ya se conocía su efecto.'],
['2:10. Las compras tardan 20 veces más que la línea base.',1,'El negocio no podría operar por la mañana.']])],
['Reto final','Arquitecta del cambio','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Mientras se despliega el cambio, ¿qué nombre de columna debe existir?','Los dos','Solo el nuevo','Solo el viejo','Ninguno','Conviven dos versiones del programa.'],
['¿Para qué se pide ALGORITHM=INSTANT?','Para que falle en lugar de bloquear, si no es posible','Para comprimir','Para hacer un respaldo','Para borrar más rápido','Evita una sorpresa de varios segundos o minutos.'],
['Una versión LTS:','Recibe correcciones durante años','Caduca en un mes','No se puede instalar','Solo funciona en la nube','Las de innovación duran hasta la siguiente.'],
['¿Dónde se guardan los cambios de esquema?','En scripts numerados dentro del repositorio','En la memoria del equipo','En un chat','Solo en producción','Se revisan y se repiten igual en todos los servidores.'],
['Con 0 diferencias, ¿por qué esperar antes de contraer?','Puede quedar un programa olvidado que use la columna','Porque MySQL lo exige','Para gastar menos','Para que crezca la tabla','Eliminar es el paso sin regreso directo.'],
['Ampliar un DECIMAL en un millón de filas tardó 12.3 s porque:','Se reescribió la tabla completa','La red era lenta','Había un respaldo','Es un cambio instantáneo','Agregar una columna, en cambio, tomó 0.03 s.']])]
] });
})(BD);
