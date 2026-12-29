/* Actividad 4.4 · Plan de rescate */
(({ actividad, consulta, clasificar, cuestionario, simular, encontrar, lineas }) => {
const V={104:['La última estación',180,0],103:['SQL sin miedo',450,8]};const run=(c,l,n)=>{if(!V[l])return['1644: El libro no existe','No'];if(V[l][2]<n)return['1644: Existencia insuficiente','No'];if(c==99)return['1452: falla la clave foránea del cliente','Sí, y se deshace'];return['Total '+(V[l][1]*n).toFixed(2),'Sí, y se confirma']};
actividad({ id: "4.4", unidad: "Unidad IV. Procedimientos almacenados, triggers y funciones", tema: "Manejo de excepciones en procedimientos y funciones", titulo: "Plan de rescate",
  intro: "Todo puede fallar. Diseña una venta que nunca quede a medias ni finja que salió bien.",
  logro: "Sigues la ruta de un error, eliges el manejador correcto y evitas éxitos falsos.",
  niveles: [
['Provoca cada error','Probadora de rutas','Consigue cuatro resultados distintos.','Llama al procedimiento vender del libro. Elige los datos que producen el resultado pedido.',simular([
['Una venta correcta de 900 pesos',{c:'2',l:'103',n:'2'},r=>r=='Total 900.00','Dos ejemplares de 450.'],
['El mensaje «Existencia insuficiente»',{c:'2',l:'104',n:'1'},r=>/insuficiente/.test(r),'El libro 104 tiene 0 ejemplares.'],
['El error 1452 de clave foránea',{c:'99',l:'103',n:'2'},r=>/1452/.test(r),'El cliente 99 no existe, pero el libro sí y alcanza.'],
['El mensaje «El libro no existe»',{c:'2',l:'999',n:'1'},r=>/no existe/.test(r),'Sin la comprobación, SELECT INTO solo dejaría nulos.']].map(([t,sol,ok,e])=>({t:'Consigue: '+t,e,sol,g:[['c','Cliente',[['2','2: Luis Soto'],['99','99: no existe']]],['l','Libro',[['103','103: tiene 8'],['104','104: tiene 0'],['999','999: no existe']]],['n','Cantidad',[['1','1'],['2','2'],['20','20']]]],ver:s=>{const [r,h]=run(+s.c,s.l,+s.n);return{html:consulta(`CALL vender(1007, ${s.c}, ${s.l}, ${s.n}, @total);`),filas:[['Respuesta',r],['¿Llegó a insertar la venta?',h],['¿Es el resultado pedido?',ok(r)?'Sí':'No',ok(r),'Sigue el orden: primero se revisa el libro, después la existencia y al final se inserta.']]}}})))],
['Elige la reacción','Estratega de fallas','Decide qué hacer con nueve errores.','Pregunta si repetir cambiaría algo.',clasificar(['Reintentar completa|El conflicto es pasajero','Avisar sin reintentar|Repetir dará lo mismo','Registrar y continuar|Error previsto en un lote'],[
['1213: interbloqueo.',0,'La otra transacción ya terminó.'],
['1452: el cliente no existe.',1,'Hay que corregir el dato.'],
['1205: se agotó la espera.',0,'Primero ROLLBACK y después se repite.'],
['1644: existencia insuficiente.',1,'No aparecerán ejemplares por insistir.'],
['En una carga de 10 000 filas, tres claves ya existen y se esperaba.',2,'Se anotan y el resto sigue.'],
['1062: el folio ya existe en una venta individual.',1,'Se genera otro folio o se avisa.'],
['Un renglón de un lote nocturno trae una fecha imposible.',2,'Se aparta para revisión y se reporta al final.'],
['3819: el precio negativo viola un CHECK.',1,'El dato está mal.'],
['Dos ventas se cruzaron en SERIALIZABLE y la tuya fue rechazada.',0,'El programa debe repetirla desde el inicio.']])],
['Éxitos falsos','Detector de silencios','Encuentra defectos en tres manejadores.','Toca las líneas que ocultan o empeoran una falla.',encontrar([
{t:'El proceso que nunca se queja',html:lineas(['BEGIN','a:  DECLARE CONTINUE HANDLER FOR SQLEXCEPTION BEGIN END;','  START TRANSACTION;','  INSERT INTO envio VALUES (p_folio, p_cliente);','  UPDATE paquete SET enviado = 1 WHERE folio = p_folio;','  COMMIT;','b:  SELECT \'Todo correcto\' AS mensaje;','END//']),fallas:{a:{n:'Manejador vacío',e:'Atrapa todo y sigue. Nadie sabrá que falló.'},b:{n:'Mensaje de éxito incondicional',e:'Se muestra aunque el INSERT haya fallado: es el éxito falso.'}},bien:'Esta línea es normal; el problema está en quien atrapa el error.'},
{t:'Limpia, pero no avisa',html:lineas(['  DECLARE EXIT HANDLER FOR SQLEXCEPTION','  BEGIN','a:    ROLLBACK;  -- fin del manejador','  END;','  START TRANSACTION;']),fallas:{a:{n:'Falta RESIGNAL',e:'La base quedó limpia, pero quien llamó cree que todo salió bien.'}},bien:'Esta parte es correcta.'},
{t:'Orden equivocado',html:lineas(['BEGIN','a:  DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; RESIGNAL; END;','  DECLARE v_precio DECIMAL(8,2);','  START TRANSACTION;','b:  SELECT precio INTO v_precio FROM libro WHERE id_libro = p_libro;  -- sin comprobar si fue nulo','  COMMIT;']),fallas:{a:{n:'El manejador va después de las variables',e:'El orden obligatorio es variables, cursores y manejadores.'},b:{n:'NOT FOUND no es SQLEXCEPTION',e:'Si el libro no existe, v_precio queda nulo y nadie se entera. Hay que comprobarlo.'}},bien:'Esta línea es correcta.'}])],
['Reto final','Comandante de rescate','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['El patrón seguro ante un error es:','Capturar, ROLLBACK y RESIGNAL','Capturar y callar','COMMIT y seguir','Reiniciar el servidor','La base queda intacta y quien llamó se entera.'],
['EXIT HANDLER se distingue de CONTINUE porque:','Sale del bloque después de ejecutarse','Apaga el servidor','No ejecuta nada','Solo sirve para SELECT','CONTINUE sigue en la instrucción siguiente.'],
["SIGNAL SQLSTATE '45000' sirve para:",'Lanzar un error propio','Confirmar','Crear una tabla','Medir tiempo','MySQL lo reporta como error 1644.'],
['¿Qué debe ver el cliente en la pantalla?','Un mensaje claro y sin detalles internos','El código y la consulta completa','Nada','La contraseña del servidor','El detalle técnico va a una bitácora.'],
['¿Qué guarda la bitácora de errores?','Código, hora y operación, sin contraseñas','La contraseña de quien falló','Solo «hubo un error»','El número de tarjeta','Sirve para dar soporte sin exponer datos.'],
['¿Cuándo es correcto CONTINUE?','Con un error previsto que se registra dentro de un lote','Siempre','Para no ver errores','En pagos','Y al final se informa cuántos fallaron.']])]
] });
})(BD);
