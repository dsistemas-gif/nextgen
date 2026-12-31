/* Actividad 1.3 · Tres idiomas, una tarea */
(({ actividad, consulta, clasificar, cuestionario, simular, dos, sql, nodo }) => {
actividad({ id: "1.3", unidad: "Unidad I. Introducción al back-end", tema: "Lenguajes de programación Back-End (PHP, Python, Node.js)", titulo: "Tres idiomas, una tarea",
  intro: "Compara PHP, Python y Node.js con la misma tarea, y descubre qué congela a un servidor.",
  logro: "Eliges un lenguaje con criterios y escribes código asíncrono que no bloquea.",
  niveles: [
['¿Qué idioma es?','Políglota','Reconoce nueve fragmentos.','Fíjate en los signos: el símbolo $, los dos puntos y las flechas dan pistas.',clasificar(['PHP|Variables con $','Python|Sangría y dos puntos','JavaScript|const, llaves y =>'],[
["$canal = $_GET['canal'] ?? 'redes';",0,'El signo $ y $_GET son de PHP.'],
['def campanas(request):',1,'def y los dos puntos son de Python.'],
["app.get('/salud', (req, res) => res.json({ ok: true }));",2,'Función flecha en Express.'],
['echo json_encode($filas);',0,'echo imprime la respuesta en PHP.'],
["from django.http import JsonResponse",1,'Así importa Python.'],
['const [filas] = await bd.query(sql);',2,'await espera sin bloquear el ciclo de eventos.'],
['if canal is None:',1,'None es el valor vacío de Python.'],
["import { createServer } from 'node:http';",2,'Módulos de JavaScript en Node.js.'],
["$c->execute([$canal]);",0,'La flecha -> llama métodos en PHP.']])],
['El hilo ocupado','Guardiana del hilo','Decide qué congela a un servidor de Node.js.','Esperar no bloquea. Calcular, sí.',clasificar(['Bloquea|Ocupa el único hilo','No bloquea|El hilo queda libre mientras espera'],[
['await bd.query(...) que tarda 300 ms',1,'El hilo atiende a otras personas mientras la base trabaja.'],
['Un ciclo que calcula durante 3 segundos',0,'En nuestra prueba, otra ruta pasó de 4 ms a 2.8 s.'],
['await fetch a un servicio de correo',1,'Es espera de red.'],
['readFileSync de un archivo enorme en cada petición',0,'La versión Sync detiene todo hasta terminar.'],
['Generar un PDF de 200 páginas en la misma ruta',0,'Es cálculo. Conviene enviarlo a otro proceso.'],
['await readFile de una plantilla',1,'La lectura ocurre fuera del hilo principal.'],
['JSON.parse de un texto de 300 MB',0,'Analizar un texto gigante también es cálculo.'],
['setTimeout de 10 segundos',1,'El hilo solo anota el aviso y sigue.']])],
['Elige para el negocio','Consultora de lenguajes','Dictamina cuatro casos.','No hay un ganador universal. Lee qué pesa más en cada caso.',simular([
['Una cafetería quiere un blog con reservaciones sencillas en un hospedaje económico. Lo mantendrá alguien que sabe WordPress.','php','equ','WordPress está hecho en PHP y el equipo ya lo conoce.'],
['Una aseguradora quiere clasificar reclamos con un modelo entrenado por su equipo de datos.','pyt','bib','El modelo y las bibliotecas ya están en Python.'],
['Un chat de soporte mantiene 5 000 conexiones abiertas, casi siempre en silencio. El equipo es de front-end.','nod','esp','Muchas conexiones en espera: el ciclo de eventos brilla.'],
['Una agencia tiene doce sitios en Laravel y contratará a una persona para mantenerlos.','php','equ','Cambiar de lenguaje obligaría a reescribir doce sitios.']].map(([t,a,b,e])=>({t,e,sol:{a,b},g:[['a','Lenguaje',[['php','PHP'],['pyt','Python'],['nod','Node.js']]],['b','Razón principal',[['equ','Lo que ya existe y sabe el equipo'],['bib','Bibliotecas para datos'],['esp','Muchas conexiones en espera'],['mod','Es el que está de moda']]]],ver:s=>({filas:[['¿Encaja el lenguaje?',s.a==a?'Sí':'Mejor otro',s.a==a,'Relee qué tiene y qué sabe el equipo.'],['¿Razón sólida?',s.b==b?'Sí':'No',s.b==b,s.b=='mod'?'La moda no paga el mantenimiento.':'Busca la razón que aparece en el caso.']]})})))],
['Escribe sin bloquear','Maestría asíncrona','Corrige dos programas.','leer(canal) simula una consulta: devuelve una promesa que tarda un momento.',nodo([
{t:'Falta esperar',guia:'La función debe devolver cuántas campañas tiene un canal. Hoy devuelve undefined.',muestra:"// leer('redes') devuelve una promesa con un arreglo\nconst datos = { redes: ['Feria', 'Posada'], correo: ['Regreso'] };",antes:"const datos = { redes: ['Feria', 'Posada'], correo: ['Regreso'] }; const leer = c => new Promise(r => setTimeout(() => r(datos[c] ?? []), 40));",ini:"function contar(canal) {\n  const filas = leer(canal);\n  return filas.length;\n}",sol:"async function contar(canal) {\n  const filas = await leer(canal);\n  return filas.length;\n}",pruebas:[['redes tiene 2','await contar("redes") === 2'],['correo tiene 1','await contar("correo") === 1'],['radio tiene 0','await contar("radio") === 0']],pista:'Una promesa no tiene length. Usa async en la función y await al leer.',e:'await entrega el resultado y deja libre el hilo mientras llega.'},
{t:'A la vez, no en fila',guia:'Lee los tres canales al mismo tiempo y devuelve el total de campañas. Cada lectura tarda 100 ms; el total debe tardar menos de 200.',muestra:"// leer(canal) tarda 100 ms",antes:"const datos = { redes: ['Feria', 'Posada'], correo: ['Regreso'], buscador: ['Buen Fin'] }; const leer = c => new Promise(r => setTimeout(() => r(datos[c]), 100));",ini:"async function total() {\n  const a = await leer('redes');\n  const b = await leer('correo');\n  const c = await leer('buscador');\n  return a.length + b.length + c.length;\n}",sol:"async function total() {\n  const [a, b, c] = await Promise.all([leer('redes'), leer('correo'), leer('buscador')]);\n  return a.length + b.length + c.length;\n}",pruebas:[['Son 4 campañas','await total() === 4'],['Tarda menos de 200 ms','($ = Date.now(), await total(), $2 = Date.now() - $, $2 < 200)']],pista:'Promise.all recibe un arreglo de promesas y espera a todas juntas.',e:'De 300 a 100 milisegundos sin cambiar de equipo.'}])],
['Reto final','Criterio propio','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué ocurre con la memoria de PHP al terminar una petición?','Se libera y la siguiente empieza de cero','Se conserva para todos','Se guarda en el navegador','Se envía por correo','Ese modelo evita muchas fugas entre peticiones.'],
['Una rama LTS de Node.js conviene en producción porque:','Recibe parches durante años','Es más colorida','No necesita base de datos','Impide los errores','Node.js 26 tiene soporte hasta abril de 2029.'],
['PHP devolvió el presupuesto como "12000.00". ¿Por qué?','El decimal se entrega como texto para no perder precisión','Es un error de red','El navegador lo cambió','JSON no admite números','Compara tipos al cambiar de lenguaje o de controlador.'],
['Una tarea de cálculo pesado en Node.js se debe:','Enviar a otro proceso o cola','Poner dentro de la ruta','Repetir varias veces','Escribir en HTML','Así el hilo sigue atendiendo.'],
['¿Qué herramienta instala paquetes en Python?','pip','Composer','npm','curl','Cada ecosistema tiene su gestor.'],
['El mejor argumento para elegir un lenguaje es:','El equipo, el problema y el soporte','Un video popular','El logotipo','El número de versión más alto','La popularidad ayuda, pero no decide.']])]
] });
})(PR);
