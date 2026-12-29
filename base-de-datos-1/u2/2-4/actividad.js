/* Actividad 2.4 · El mínimo importa */
(({ actividad, clasificar, cuestionario, simular, barra }) => {
const pares=[['k01','(0,1)','Ninguno o uno'],['k11','(1,1)','Exactamente uno'],['k0N','(0,N)','Ninguno o muchos'],['k1N','(1,N)','Uno o muchos']];
const admite=(k,n)=>n>=+k[1]&&(k[2]=='N'||n<=+k[2]);
const regla=(t,nota,q1,q2,c1,c2,sol,e)=>({t,nota,e,sol:{a:sol[0],b:sol[1]},g:[['a',q1,pares],['b',q2,pares]],ver:s=>({filas:[...c1.map(([x,n,v])=>{const r=admite(s.a,n);return[x,r?'Se acepta':'Se rechaza',r==v,v?'El negocio necesita este caso y tu regla lo rechaza: '+x.toLowerCase()+'.':'Tu regla deja pasar un caso prohibido: '+x.toLowerCase()+'.']}),...c2.map(([x,n,v])=>{const r=admite(s.b,n);return[x,r?'Se acepta':'Se rechaza',r==v,v?'El negocio necesita este caso y tu regla lo rechaza: '+x.toLowerCase()+'.':'Tu regla deja pasar un caso prohibido: '+x.toLowerCase()+'.']})]})});
actividad({ id: "2.4", unidad: "Unidad II. Modelo Entidad-Relación", tema: "Cardinalidad y participación de las relaciones", titulo: "El mínimo importa",
  intro: "Un cero o un uno de más puede impedir que un negocio trabaje. Configura reglas y ponlas a prueba.",
  logro: "Conviertes reglas de negocio en pares y las pruebas con casos extremos.",
  niveles: [
['Configura las reglas','Reglas justas','Ajusta tres relaciones y prueba sus casos.','Elige un par para cada pregunta. La tabla muestra qué casos aceptaría tu modelo.',simular([
regla('Cita y paciente','«Toda cita es de un paciente. Hay pacientes registrados que aún no agendan».','¿Cuántos pacientes tiene una cita?','¿Cuántas citas tiene un paciente?',[['Cita sin paciente',0,false],['Cita con un paciente',1,true],['Cita con dos pacientes',2,false]],[['Paciente nuevo sin citas',0,true],['Paciente con cinco citas',5,true]],['k11','k0N'],'La cita exige uno exacto. El paciente puede tener cualquier cantidad, incluso ninguna.'),
regla('Paciente internado y médico','«En urgencias entran antes de tener médico. Después se les asigna uno solo».','¿Cuántos médicos tiene un paciente internado?','¿Cuántos pacientes atiende un médico?',[['Paciente recién llegado, sin médico',0,true],['Paciente con un médico',1,true],['Paciente con dos médicos titulares',2,false]],[['Médico que hoy no tiene pacientes',0,true],['Médico con doce pacientes',12,true]],['k01','k0N'],'Permitir cero evita que alguien invente un médico para poder registrar.'),
regla('Pedido y productos','«No existe un pedido vacío. Hay productos que nadie ha pedido todavía».','¿Cuántos productos tiene un pedido?','¿En cuántos pedidos está un producto?',[['Pedido sin productos',0,false],['Pedido con un producto',1,true],['Pedido con nueve productos',9,true]],[['Producto recién dado de alta',0,true],['Producto en cien pedidos',100,true]],['k1N','k0N'],'El mínimo 1 prohíbe el pedido vacío. El mínimo 0 permite el producto nuevo.')])],
['Lee el símbolo','Pata de gallo','Relaciona diez descripciones con su par.','El círculo es cero, la barra es uno y la pata es muchos.',clasificar(['(0,1)|Ninguno o uno','(1,1)|Exactamente uno','(0,N)|Ninguno o muchos','(1,N)|Uno o muchos'],[
['Círculo y barra',0,'Mínimo cero, máximo uno.'],
['Dos barras',1,'Mínimo uno, máximo uno.'],
['Círculo y pata',2,'Mínimo cero, máximo muchos.'],
['Barra y pata',3,'Mínimo uno, máximo muchos.'],
['«Cada recibo pertenece a un contrato»',1,'No hay recibo suelto ni compartido.'],
['«Un empleado puede tener auto asignado»',0,'La palabra puede revela el mínimo cero.'],
['«Todo grupo tiene al menos un alumno»',3,'Al menos uno marca el mínimo.'],
['«Hay aulas que este semestre no se usan»',2,'Algunas no tienen clases y otras tienen muchas.'],
['«Un curso puede tener o no requisitos»',2,'Ninguno o varios.'],
['«Cada examen lo revisa un solo profesor»',1,'Exactamente uno.']])],
['¿Pasa o no pasa?','Casos extremos','Decide nueve casos de un modelo.','Modelo: un grupo tiene (1,1) docentes, un docente tiene (0,N) grupos, un grupo tiene (0,30) alumnos y un alumno tiene (1,6) grupos.',clasificar(['Se acepta|El modelo lo permite','Se rechaza|Rompe un mínimo o un máximo'],[
['Un docente recién contratado sin grupos',0,'Su mínimo es cero.'],
['Un grupo sin docente',1,'El grupo exige exactamente uno.'],
['Un grupo con 31 alumnos',1,'El máximo es 30.'],
['Un grupo que abrió ayer y no tiene alumnos',0,'El mínimo de alumnos es cero.'],
['Un alumno inscrito en siete grupos',1,'Su máximo es seis.'],
['Un docente con ocho grupos',0,'No hay máximo para el docente.'],
['Un alumno sin ningún grupo',1,'El alumno exige al menos uno.'],
['Un grupo con 30 alumnos',0,'Llega justo al máximo, y el máximo está incluido.'],
['Un grupo con dos docentes titulares',1,'Solo admite uno.']])],
['Reto final','Regla de oro','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué define la participación?','La cardinalidad mínima','La cardinalidad máxima','El número de atributos','El nombre de la relación','Mínimo 1 es participación total. Mínimo 0 es parcial.'],
['¿De dónde salen los números de un par?','De las reglas del negocio','Del programador','Del SGBD','Del número de tablas','Quien modela pregunta. Quien conoce el negocio decide.'],
['Toda sucursal exige un gerente y todo gerente exige una sucursal. ¿Qué problema surge?','Ninguno de los dos puede registrarse primero','Sobran gerentes','La relación es N:M','No hay problema','Es un círculo. Se deja opcional el lado que nace primero.'],
['El personal escribe siempre «Sin asignar» para poder guardar. ¿Qué indica?','El mínimo exigido no refleja la realidad','El personal no sabe usar el sistema','Falta memoria','La clave está repetida','Cuando la gente inventa datos para avanzar, conviene revisar la regla.'],
['¿Cómo se lee (1,N) en «un ticket y sus renglones»?','Todo ticket tiene uno o más renglones','Todo ticket tiene un renglón','Hay tickets sin renglones','Un renglón tiene muchos tickets','El primer número es el mínimo y el segundo el máximo.'],
['¿Cuál es un buen caso extremo para probar un modelo de escuela?','El primer día, cuando no hay alumnos inscritos','Un alumno promedio','Un martes cualquiera','Un docente con su grupo','Los casos poco comunes son los que descubren mínimos mal puestos.']])]
] });
})(BD);
