/* Actividad 1.5 · Cuatro cristales */
(({ actividad, consulta, clasificar, cuestionario, simular, carrera, rejilla, esc }) => {
const nv=(t,a,b,e,x)=>({t,nota:'La Caja 1 lee 8. La Caja 2 cambia la existencia a 5 y todavía no confirma: la Caja 1 lee otra vez. La Caja 2 confirma y la Caja 1 lee por tercera vez.',e,sol:{a,b},g:[['a','Segunda lectura',[['8','8'],['5','5'],['x','La Caja 2 no logra escribir: espera']]],['b','Tercera lectura',[['8','8'],['5','5']]]],ver:s=>({html:rejilla(['Lectura','Caja 1 ve'],[['Primera','8'],['Segunda',s.a=='x'?'8 (la otra espera)':s.a],['Tercera',s.b]]),filas:[['¿Segunda lectura?',s.a==a?'Correcta':'No',s.a==a,x],['¿Tercera lectura?',s.b==b?'Correcta':'No',s.b==b,'Piensa si la foto se toma en cada consulta o una sola vez.']]})});
const op=(x,otra,yo)=>[{op:'lee',x:otra,v:'n',t:'¿Hay otra persona de guardia?'},{op:'esc',x:yo,f:()=>0,si:v=>v.n==1,t:'Si la hay, me doy de baja'},{op:'commit'}];
const T=[{op:'lee',x:'de guardia',v:'n',fu:1,t:'Cuenta con FOR UPDATE'},{op:'esc',x:'de guardia',f:v=>v.n-1,si:v=>v.n>1,t:'Si hay más de 1, me doy de baja'},{op:'commit'}];const NM={A:'Dra. Rosas',B:'Dra. Vega'};
actividad({ id: "1.5", unidad: "Unidad I. Transacciones y control de concurrencia", tema: "Niveles de aislamiento de transacciones en SQL", titulo: "Cuatro cristales",
  intro: "Mira la misma existencia a través de cuatro cristales y descubre cuál te protege de verdad.",
  logro: "Predices qué muestra cada nivel de aislamiento y eliges la protección adecuada.",
  niveles: [
['Predice la lectura','Mirada clara','Anticipa lo que verá cada nivel de MySQL.','Elige qué devuelve cada lectura antes de comprobar.',simular([
nv('READ UNCOMMITTED','5','5','Vio el 5 antes de tiempo: lectura sucia.','Este nivel permite ver lo que nadie ha confirmado.'),
nv('READ COMMITTED','8','5','Cada consulta toma una foto nueva de lo confirmado.','Este nivel solo muestra lo confirmado.'),
nv('REPEATABLE READ','8','8','La foto se tomó en la primera lectura y no cambia hasta terminar.','La primera lectura fijó la foto.'),
nv('SERIALIZABLE','x','8','En MySQL la lectura toma un bloqueo compartido: la escritura espera.','En este nivel leer también bloquea.')])],
['La guardia vacía','Regla blindada','Rompe la regla y después protégela.','Debe quedar al menos una médica de guardia. En la tabla, 1 significa de guardia y 0 que se dio de baja.',carrera([
{t:'Deja vacía la guardia',guia:'Con REPEATABLE READ, consigue que las dos se den de baja.',nivel:'RR',nom:NM,base:{'Dra. Rosas':1,'Dra. Vega':1},A:op(0,'Dra. Vega','Dra. Rosas'),B:op(0,'Dra. Rosas','Dra. Vega'),meta:s=>s.d['Dra. Rosas']+s.d['Dra. Vega']==0||'Quedó alguien de guardia: trabajaron por turnos.',sol:'ABABAB',pista:'Las dos deben contar antes de que alguna escriba.',e:'Sesgo de escritura: cada una cambió su propia fila y nadie detectó el conflicto.'},
{t:'Sube a SERIALIZABLE',guia:'Repite el mismo cruce. Observa quién es rechazada.',nivel:'SER',nom:NM,base:{'Dra. Rosas':1,'Dra. Vega':1},A:op(0,'Dra. Vega','Dra. Rosas'),B:op(0,'Dra. Rosas','Dra. Vega'),meta:s=>s.muerto||'No hubo conflicto porque una terminó antes. Cruza las lecturas.',sol:'ABABA',pista:'Haz que las dos cuenten y luego intenten escribir.',e:'Una fue cancelada por interbloqueo y debe reintentar. Al volver a contar verá que ya no puede salir.'},
{t:'Cuenta con candado',guia:'Con REPEATABLE READ y FOR UPDATE sobre el turno, haz que la segunda espere. Debe quedar 1 persona.',nivel:'RR',nom:NM,base:{'de guardia':2},A:T,B:T,meta:s=>s.d['de guardia']==1&&(s.A.espero||s.B.espero)?true:'La regla se cumplió, pero nadie esperó. Cruza las lecturas.',sol:'ABAABB',pista:'Deja que ambas intenten contar antes de que la primera confirme.',e:'La segunda contó 1 y su comprobación le impidió salir. No hizo falta cambiar de nivel.'}])],
['La protección justa','Dictamen certero','Elige la medida para seis operaciones.','Busca la medida más sencilla que evita el daño.',clasificar(['Nivel predeterminado|Sin medidas extra','REPEATABLE READ|Una foto para todo el reporte','Actualización relativa o FOR UPDATE|Protege una fila','SERIALIZABLE con reintento|Protege una regla de varias filas'],[
['Mostrar el catálogo en la página.',0,'Un dato atrasado un instante no causa daño.'],
['Reporte con tres consultas que deben cuadrar entre sí.',1,'Todas leen la misma foto.'],
['Descontar una pieza al vender.',2,'La base calcula con el valor vigente.'],
['Mantener siempre al menos una persona de guardia.',3,'La regla depende de varias filas.'],
['Respaldar con mysqldump sin cerrar la tienda.',1,'Eso hace la opción --single-transaction.'],
['Cobrar con el saldo de un monedero que otra caja puede usar.',2,'Se reserva la fila antes de decidir.']])],
['Reto final','Experto en aislamiento','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Cuál es el nivel predeterminado de MySQL?','REPEATABLE READ','READ UNCOMMITTED','READ COMMITTED','SERIALIZABLE','PostgreSQL, Oracle y SQL Server usan READ COMMITTED.'],
['En MySQL con REPEATABLE READ, la actualización perdida:','Puede ocurrir sin aviso','Es imposible','Apaga el servidor','Siempre da error 1213','PostgreSQL sí rechaza la segunda escritura en ese nivel.'],
['¿Por qué no usar SERIALIZABLE en todo?','Aumenta esperas y obliga a reintentar','No existe en MySQL','Borra los índices','Impide leer','Es correcto, pero tiene un costo.'],
['¿Qué consulta muestra tu nivel actual?','SELECT @@transaction_isolation','SHOW TABLES','SELECT NOW()','EXPLAIN SELECT 1','Compruébalo antes de suponer.'],
['Dos sistemas usan el nombre REPEATABLE READ. Entonces:','Hay que probar, porque pueden permitir cosas distintas','Se comportan igual','Uno está roto','Ninguno bloquea','El nombre no garantiza el mismo comportamiento.'],
['Una lectura con FOR UPDATE en REPEATABLE READ:','Lee lo más reciente y reserva la fila','Lee la foto antigua','No lee nada','Ve cambios sin confirmar','Por eso puede ver filas que el SELECT común no muestra.']])]
] });
})(BD);
