/* Actividad 1.1 · Detrás del botón */
(({ actividad, calcular, clasificar, cuestionario, dos, encontrar, lineas, nodo, cliente }) => {
actividad({ id: "1.1", unidad: "Unidad I. Introducción al back-end", tema: "¿Qué es el Back-End?", titulo: "Detrás del botón",
  intro: "Asómate detrás de la pantalla: decide qué hace cada lado y programa las primeras reglas de Colibrí.",
  logro: "Distingues las tareas del navegador y del servidor, y no confías en lo que llega del cliente.",
  niveles: [
['¿De qué lado va?','Arquitecta de dos lados','Reparte nueve tareas.','Piensa quién debe garantizar el resultado, no solo mostrarlo.',clasificar(['Front-end|Muestra y ayuda','Back-end|Decide, guarda y protege'],[
['Animar el menú cuando se toca.',0,'Es presentación y ocurre en el dispositivo.'],
['Comprobar que un cupón no se haya usado antes.',1,'Solo el servidor conoce todos los usos.'],
['Avisar al instante que falta escribir el correo.',0,'Ayuda rápido. El servidor lo revisará otra vez.'],
['Guardar la contraseña de la base de datos.',1,'En el navegador cualquiera podría leerla.'],
['Decidir si una persona puede borrar una campaña.',1,'El permiso se comprueba en cada petición.'],
['Cambiar el tamaño de las tarjetas en un celular.',0,'Es diseño adaptable.'],
['Elegir a la persona ganadora de una rifa.',1,'Si el sorteo ocurre en el navegador, se puede alterar.'],
['Enviar el correo de bienvenida.',1,'Necesita una llave secreta y un registro.'],
['Mostrar una vista previa de la foto antes de subirla.',0,'El archivo todavía no sale del dispositivo.']])],
['Confianza rota','Guardia del servidor','Encuentra lo que el servidor no debió creer.','Cada petición trae datos que una persona pudo modificar. Toca las líneas que el servidor debe calcular o comprobar por su cuenta.',encontrar([
{t:'Compra enviada por la tienda',html:lineas(['POST /api/compras','{','  "producto": 103,','  "cantidad": 2,','a:  "precio": 1.00,','b:  "total": 2.00,','c:  "es_empleado": true','}']),fallas:{a:{n:'Precio elegido por el cliente',e:'El servidor debe leerlo de su base.'},b:{n:'Total enviado',e:'Se calcula con el precio real y la cantidad.'},c:{n:'Privilegio declarado',e:'El rol se obtiene de la sesión, nunca de lo que la persona afirma.'}},bien:'Esta parte sí la elige la persona. Basta validar que sea razonable.'},
{t:'Resultado de un juego con premio',html:lineas(['POST /api/juego','{','  "partida": "k81",','  "movimientos": ["A1", "B3"],','a:  "gano": true,','b:  "premio": "pantalla",','c:  "hora_servidor": "09:59"','}']),fallas:{a:{n:'El resultado',e:'El servidor revisa los movimientos y decide.'},b:{n:'El premio',e:'Lo asigna el servidor según sus reglas.'},c:{n:'La hora',e:'El reloj válido es el del servidor.'}},bien:'Es información que el servidor puede verificar.'}])],
['Escribe la regla','Primeras reglas','Programa dos reglas del negocio.','Escribe JavaScript de servidor. Se ejecuta aislado en tu navegador, sin instalar nada.',nodo([
{t:'Descuento seguro',guia:'Completa la función: debe devolver el descuento del cupón, o 0 si no existe o no llegó.',muestra:"const cupones = new Map([['CAFE10', 10], ['BUENFIN', 25]]);",antes:"const cupones = new Map([['CAFE10', 10], ['BUENFIN', 25]]);",ini:'function descuento(codigo) {\n  return cupones.get(codigo);\n}',sol:'function descuento(codigo) {\n  return cupones.get(codigo) ?? 0;\n}',pruebas:[['CAFE10 descuenta 10','descuento("CAFE10") === 10'],['GRATIS descuenta 0','descuento("GRATIS") === 0'],['Sin código descuenta 0','descuento() === 0']],pista:'El operador ?? entrega un valor alternativo cuando lo anterior es undefined o null.',e:'La lista vive en el servidor y siempre hay una respuesta definida.'},
{t:'Cobra con tus precios',guia:'La compra trae producto, cantidad y un precio que alguien pudo cambiar. Devuelve el total con el precio de tu catálogo.',muestra:'const catalogo = { 101: 220, 103: 450 };',antes:'const catalogo = { 101: 220, 103: 450 };',ini:'function total(compra) {\n  return compra.precio * compra.cantidad;\n}',sol:'function total(compra) {\n  return catalogo[compra.producto] * compra.cantidad;\n}',pruebas:[['Compra honesta de 2 piezas del 103: 900','total({ producto: 103, cantidad: 2, precio: 450 }) === 900'],['Compra alterada con precio 1: también 900','total({ producto: 103, cantidad: 2, precio: 1 }) === 900'],['Una pieza del 101: 220','total({ producto: 101, cantidad: 1 }) === 220']],pista:'catalogo[compra.producto] te da el precio verdadero.',e:'El precio enviado por el cliente se ignora por completo.'}])],
['Reto final','Mirada back-end','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Ocultas el botón Borrar a quien no tiene permiso. ¿Qué falta?','Comprobar el permiso en el servidor','Cambiar el color del botón','Un mensaje más claro','Nada, ya está protegido','Se puede enviar la petición sin usar la página.'],
['¿Qué distingue a una página dinámica?','El servidor construye la respuesta en el momento','Tiene animaciones','Usa muchas imágenes','Se ve en celular','La animación es del front-end.'],
['Validar en el navegador y también en el servidor es:','Necesario: uno ayuda y el otro garantiza','Una repetición inútil','Un error de diseño','Obligatorio solo en bancos','Cumplen propósitos distintos.'],
['¿Qué dato permite saber qué anuncio funciona?','La campaña de origen de cada prospecto','El color del anuncio','El modelo del servidor','El tamaño del logotipo','Con ella se calcula el costo por prospecto.'],
['¿Dónde se guarda la llave del servicio de correo?','En la configuración del servidor','En el HTML','En una cookie visible','En el nombre del archivo','El código que llega al navegador es público.'],
['Una persona envía "rol": "admin" en un formulario. El servidor debe:','Ignorarlo y usar el rol de su sesión','Creerle si escribió bien','Guardarlo de inmediato','Enviarle un correo','Los privilegios no se declaran, se comprueban.']])]
] });
})(PR);
