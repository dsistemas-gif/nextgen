/* Actividad 1.1 · Detective de datos */
(({ actividad, clasificar, cuestionario, simular, sql }) => {
actividad({ id: "1.1", unidad: "Unidad I. Introducción a los sistemas de bases de datos", tema: "Conceptos básicos de bases de datos", titulo: "Detective de datos",
  intro: "Una clienta reclama un cobro. Reúne hechos, descubre la regla que faltaba y responde con evidencia.",
  logro: "Distingues hechos de opiniones, conviertes una queja en reglas y consultas la base para comprobarla.",
  niveles: [
['¿Es un dato?','Ojo de detective','Clasifica nueve frases del expediente.','Un dato registra un hecho concreto. La información lo resume o interpreta. Una opinión no se puede comprobar.',clasificar(['Dato|Un hecho registrado','Información|Responde una pregunta','Opinión|No se comprueba'],[
['Bicicleta 205, taller, 4 de octubre.',0,'Tiene objeto, valor y fecha.'],
['Las eléctricas dejan más dinero por viaje que las urbanas.',1,'Resume muchos viajes para comparar.'],
['Las bicicletas rojas son más bonitas.',2,'Depende del gusto.'],
['Viaje 5001, fin a las 07:32.',0,'Es el registro de un suceso.'],
['El 63% del ingreso viene del Centro.',1,'Se calculó a partir de datos.'],
['El servicio siempre está mal.',2,'No dice cuándo ni qué falló.'],
['Capacidad de Plaza Central: 40 lugares.',0,'Es un atributo concreto.'],
['Hoy faltan dos bicicletas eléctricas en el Centro.',1,'Interpreta existencias para tomar una decisión.'],
['Reporte 2: frenos de la bicicleta 205.',0,'Registra una falla identificable.']])],
['De la queja a la regla','Redactora de reglas','Arma tres reglas para que el problema no vuelva.','Elige qué hecho se necesita y qué regla lo protege.',simular([
{t:'«Me cobraron dos horas y la dejé a los veinte minutos»',nota:'¿Qué hecho faltaba registrar y qué debe exigir la base?',e:'Con la hora de fin del candado, la duración deja de discutirse.',sol:{h:'fin',r:'des'},g:[['h','Hecho necesario',[['fin','Hora de fin que registra el candado'],['cli','Color de la bicicleta'],['opi','Opinión de la clienta']]],['r','Regla',[['des','El fin es posterior al inicio'],['sum','El costo siempre es de 20 pesos'],['nad','Ninguna: se revisa a mano']]]],ver:s=>({filas:[['¿El hecho resuelve la queja?',s.h=='fin'?'Sí':'No',s.h=='fin','Necesitas saber cuándo terminó el viaje.'],['¿La base puede comprobar la regla?',s.r=='des'?'Sí':'No',s.r=='des','Busca una condición que siempre deba cumplirse.']]})},
{t:'«La 204 aparece en dos viajes a la vez»',nota:'Piensa en qué situación es imposible.',e:'Una bicicleta admite muchos viajes terminados, pero solo uno abierto.',sol:{h:'abi',r:'uno'},g:[['h','Hecho necesario',[['abi','Qué viajes siguen sin hora de fin'],['mar','Marca de la bicicleta'],['cli','Clima del día']]],['r','Regla',[['uno','Un solo viaje abierto por bicicleta'],['cero','Ninguna bicicleta puede repetirse en viajes'],['diez','Máximo diez viajes al mes']]]],ver:s=>({filas:[['¿Sabes cuáles están abiertos?',s.h=='abi'?'Sí':'No',s.h=='abi','Un viaje abierto es el que no tiene fin.'],['¿La regla permite trabajar mañana?',s.r=='uno'?'Sí':'No',s.r=='uno',s.r=='cero'?'Así cada bicicleta serviría para un solo viaje en su vida.':'Esa regla no evita dos viajes al mismo tiempo.']]})},
{t:'«Entregamos un producto vencido» (banco de alimentos)',nota:'Solo capturan los kilos totales de la semana.',e:'El total borra el lote, que es justo lo que se necesitaba.',sol:{h:'lot',r:'cad'},g:[['h','Hecho necesario',[['tot','Kilos de la semana'],['lot','Cada lote con su caducidad'],['nom','Nombre del chofer']]],['r','Regla',[['cad','No se asigna un lote vencido'],['max','No se reciben más de 100 kilos'],['fir','Todos firman la libreta']]]],ver:s=>({filas:[['¿Se conoce la caducidad?',s.h=='lot'?'Sí':'No',s.h=='lot','Un total no se puede separar después.'],['¿Evita el problema?',s.r=='cad'?'Sí':'No',s.r=='cad','Relaciona la caducidad con la entrega.']]})}])],
['Primera evidencia','Consultora de datos','Responde a la clienta con tres consultas.','La base es la de Rueda Libre. Abre las tablas si necesitas ver los nombres.',sql([
{t:'El viaje reclamado',guia:'Muestra inicio, fin y costo del viaje 5001.',ini:'SELECT \nFROM viaje;',sol:'SELECT inicio, fin, costo FROM viaje WHERE id_viaje = 5001;',pista:'Pide las tres columnas en ese orden y filtra con WHERE id_viaje = 5001.',e:'De 07:10 a 07:32: fueron 22 minutos y 12 pesos.'},
{t:'¿Qué sigue abierto?',guia:'Muestra id_viaje e id_bici de los viajes sin hora de fin.',ini:'SELECT id_viaje, id_bici FROM viaje\nWHERE fin = NULL;',sol:'SELECT id_viaje, id_bici FROM viaje WHERE fin IS NULL;',pista:'Un nulo no se compara con =. Usa IS NULL.',e:'La bicicleta 204 está en la calle.'},
{t:'Fallas pendientes',guia:'Muestra id_bici, fecha y falla de los reportes sin resolver, del más antiguo al más reciente.',ini:'',sol:'SELECT id_bici, fecha, falla FROM reporte WHERE resuelto = FALSE ORDER BY fecha;',pista:'Filtra resuelto = FALSE y ordena por fecha.',e:'La 205 tiene dos fallas: frenos y batería.',orden:true}])],
['Reto final','Detective de datos','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué diferencia hay entre un SGBD y una base de datos?','El SGBD es el programa; la base es el contenido organizado','Son lo mismo','La base es el equipo físico','El SGBD es un lenguaje','PostgreSQL administra muchas bases distintas.'],
['¿Qué guarda el catálogo?','Nombres, tipos, reglas y permisos','Las contraseñas del correo','Fotos de productos','Respaldos antiguos','Son datos sobre los datos.'],
['«Ningún viaje termina antes de empezar» es:','Una restricción de integridad','Una vista','Un indicador','Una opinión','Todo dato debe cumplirla para ser aceptado.'],
['¿Qué debe incluir la carta de un proyecto?','Problema, alcance, límites y responsables','Solo el nombre del programa','Todo el código','La lista de precios','También dice cómo se sabrá que funcionó.'],
['¿Por qué dos hojas de cálculo terminan en contradicción?','Porque cada persona edita una copia distinta','Porque tienen colores','Porque usan fórmulas','Porque son pequeñas','La redundancia sin control produce versiones.'],
['El proyecto no necesita la fecha de nacimiento. ¿Qué conviene?','No pedirla','Pedirla por si acaso','Pedirla y ocultarla','Inventarla','El dato que no guardas no puede filtrarse.']])]
] });
})(BD);
