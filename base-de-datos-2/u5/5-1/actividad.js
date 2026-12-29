/* Actividad 5.1 · ¿Cabe en una tabla? */
(({ actividad, svg, clasificar, cuestionario, simular }) => {
const cap=(t,nota,sol,a,b,e)=>({t,nota,e,sol:{d:sol},g:[['d','Mientras dura el corte',[['c','Negarse a responder'],['a','Responder con el dato que se tenga']]]],ver:s=>({html:svg(360,86,`<rect x="6" y="20" width="110" height="46" rx="10" fill="#2b2b2e"/><text x="61" y="49" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">Monterrey</text><rect x="244" y="20" width="110" height="46" rx="10" fill="#2b2b2e"/><text x="299" y="49" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">Puebla</text><path d="M122 43H164M196 43H238" stroke="#e30613" stroke-width="4" stroke-dasharray="8 6"/><text x="180" y="50" text-anchor="middle" font-size="22" font-weight="800" fill="#e30613">✕</text>`),filas:[['La gente ve',s.d=='c'?a[0]:b[0]],['Riesgo',s.d=='c'?a[1]:b[1]],['¿Es la mejor elección aquí?',s.d==sol?'Sí':'No',s.d==sol,'Compara el riesgo con lo que está en juego.']]})});
actividad({ id: "5.1", unidad: "Unidad V. Bases de datos NoSQL", tema: "Introducción a NoSQL: características y ventajas", titulo: "¿Cabe en una tabla?",
  intro: "Corta la red entre dos ciudades y decide qué prefieres perder: la respuesta o la exactitud.",
  logro: "Relacionas necesidades con propiedades y eliges consistencia o disponibilidad por operación.",
  niveles: [
['¿Hace falta NoSQL?','Consejera de datos','Clasifica diez necesidades.','Busca la razón concreta, no la moda.',clasificar(['Relacional basta|Reglas, relaciones y volumen moderado','Vale la pena evaluar NoSQL|Hay un motivo medible'],[
['Una papelería con 200 ventas al día y facturas relacionadas con clientes.',0,'Volumen pequeño y muchas relaciones.'],
['50 000 sensores que envían una lectura por minuto, sin pausa.',1,'Escritura continua y masiva.'],
['Un catálogo donde cada tipo de producto tiene atributos muy distintos.',1,'Los documentos o una columna JSON ayudan.'],
['Nómina de 300 empleados con reglas estrictas.',0,'Reglas y transacciones: terreno relacional.'],
['Un carrito que se busca por una sola clave y caduca en 30 minutos.',1,'Clave-valor con vencimiento.'],
['Calificaciones con reportes nuevos cada semestre.',0,'SQL contesta preguntas no previstas.'],
['«Lo usan las grandes empresas.»',0,'Eso no es un requisito.'],
['Buscar personas a tres contactos de distancia en una red de millones.',1,'Es un recorrido de grafos.'],
['Control de préstamos de una biblioteca escolar.',0,'Pocas tablas, bien relacionadas.'],
['Un sistema mundial que debe aceptar escrituras aunque se caiga una región.',1,'La disponibilidad ante particiones es prioritaria.']])],
['Corta la red','Estratega CAP','Decide en cuatro operaciones.','Las dos ciudades no pueden comunicarse. Elige qué hará el sistema con cada solicitud.',simular([
cap('Vender el último boleto','Queda un asiento y ambas taquillas lo ven libre.','c',['«Intenta en unos minutos»','Alguna venta se pospone'],['La venta se acepta','Dos personas con el mismo asiento'],'Un minuto de espera cuesta menos que dos clientes en la misma butaca.'),
cap('Contar «me gusta»','Cada ciudad recibe reacciones a la misma foto.','a',['Un error en la pantalla','La red social parece caída'],['El número de su ciudad','El contador se atrasa un rato'],'Un número atrasado no daña a nadie.'),
cap('Retirar dinero','La cuenta tiene 500 pesos y hay un cajero en cada ciudad.','c',['«Servicio no disponible»','Molestia temporal'],['Se entrega el dinero','Podrían salir 1 000 pesos de una cuenta de 500'],'Con dinero se prefiere la consistencia, o un límite pequeño que el banco acepte arriesgar.'),
cap('Agregar un artículo al carrito','La clienta está eligiendo, todavía no paga.','a',['«No se pudo agregar»','La clienta se va'],['El artículo queda en el carrito','Quizá haya que unir dos carritos después'],'Fue la decisión que popularizó Dynamo: el carrito siempre acepta.')])],
['Lo que se cede','Balanza justa','Relaciona ocho situaciones con su concepto.','Nada es gratis: identifica qué ocurre en cada caso.',clasificar(['Escalar verticalmente|Un equipo más potente','Escalar horizontalmente|Más equipos','Consistencia eventual|Coinciden después','Esquema flexible|Campos variables'],[
['Cambiar el servidor de 16 GB por uno de 64.',0,'Es el mismo servidor, más grande.'],
['Repartir a los clientes entre seis servidores.',1,'Cada equipo atiende una parte.'],
['La reseña aparece en otro país tres segundos después.',2,'Las copias se ponen de acuerdo.'],
['Un producto tiene talla y otro tiene megabytes.',3,'Cada registro usa sus campos.'],
['Hay un límite físico y de precio: ya no existe un equipo mayor.',0,'Es el techo de crecer hacia arriba.'],
['El programa debe comprobar que no falte el precio.',3,'La validación se mudó a la aplicación.'],
['Se agregan equipos en temporada alta y se retiran después.',1,'Se suma o resta capacidad.'],
['Bloqueé a alguien y siguió viendo mis fotos 40 segundos.',2,'Aquí ese atraso no es aceptable.']])],
['Reto final','Analista NoSQL','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['El teorema CAP obliga a elegir cuando:','La red separa a los servidores','Hay muchos usuarios','El disco se llena','Se crea una tabla','Sin partición se pueden tener ambas.'],
['Consistencia eventual significa que:','Las copias coinciden si dejan de llegar cambios','Nunca coinciden','Siempre están al día','Se pierde un dato al azar','El atraso puede ser de segundos.'],
['«Elige dos de tres» confunde porque:','Las particiones son raras y se decide por operación','Son cuatro letras','Solo aplica a SQL','Nadie usa redes','Lo aclaró Brewer en 2012.'],
['Con esquema flexible, ¿quién valida los datos?','Sobre todo el programa','Nadie, por definición','El usuario','La red','El esquema no desaparece: se muda.'],
['Una tienda recibe 40 pedidos por hora. ¿Qué conviene?','Conservar la base relacional','Cien servidores','Migrar todo a grafos','No guardar pedidos','Es una operación cada 90 segundos.'],
['¿Qué dato de una red social exige consistencia fuerte?','A quién bloqueaste','Los «me gusta»','El número de visitas','Las sugerencias','La privacidad no admite atraso.']])]
] });
})(BD);
