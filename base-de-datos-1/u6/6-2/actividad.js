/* Actividad 6.2 · ¿Quién determina a quién? */
(({ actividad, clasificar, cuestionario, simular, rejilla }) => {
const refuta=(t,nota,cols,filas,x,y,e)=>{const ix=x.map(c=>cols.indexOf(c)),iy=cols.indexOf(y),vale=(a,b)=>ix.every(i=>filas[a][i]===filas[b][i])&&filas[a][iy]!==filas[b][iy];let par=null;filas.forEach((_,a)=>filas.forEach((_,b)=>{if(a<b&&vale(a,b))par=par||[a,b]}));const ops=filas.map((f,i)=>['f'+i,'Fila '+(i+1)]);return{t,nota,e,sol:par?{a:'f'+par[0],b:'f'+par[1]}:{a:'ninguna',b:'ninguna'},g:[['a','Primera fila',[...ops,['ninguna','No hay prueba en contra']]],['b','Segunda fila',[...ops,['ninguna','No hay prueba en contra']]]],ver:s=>{const n=s.a=='ninguna'&&s.b=='ninguna',a=+s.a[1],b=+s.b[1],alguna=s.a=='ninguna'||s.b=='ninguna';const ok=par?!alguna&&a!=b&&vale(a,b):n;const num=filas.map((f,i)=>[i+1,...f]);let msg='';if(!ok){if(!par)msg='Revisa cada pareja con el mismo '+x.join(' y ')+': siempre coincide '+y+'.';else if(alguna)msg='Sí hay dos filas que la desmienten.';else if(a==b)msg='Elige dos filas distintas.';else msg=ix.every(i=>filas[a][i]===filas[b][i])?'Esas filas también coinciden en '+y+', así que no desmienten nada.':'Esas filas no comparten '+x.join(' y ')+'.'}return{html:rejilla(['fila',...cols],num,i=>!alguna&&(i==a||i==b)),filas:[['Afirmación',x.join(', ')+' → '+y],['¿Está demostrado?',ok?(par?'Es falsa':'Los datos no la contradicen'):'Todavía no',ok,msg]]}}}};
const D={g:['Dependencias',[]]};
const cierre=(t,nota,deps,ini,todos,e)=>{let c=[...ini],ch=1;while(ch){ch=0;for(const [a,b] of deps)if(a.every(x=>c.includes(x)))for(const y of b)if(!c.includes(y)){c.push(y);ch=1}}const s=c.filter(x=>!ini.includes(x));return{t,nota:nota,e,sol:{c:s},g:[['c','Atributos que se agregan',todos.filter(x=>!ini.includes(x)).map(x=>[x,x]),'opcional']],ver:q=>{const m=q.c.find(x=>!s.includes(x)),f=s.find(x=>!q.c.includes(x));return{html:'<p>'+deps.map(([a,b])=>a.join(', ')+' → '+b.join(', ')).join('<br>')+'</p><p><b>('+ini.join(', ')+')⁺ = {'+[...ini,...q.c].join(', ')+'}</b></p>',filas:[['Atributos en el cierre',ini.length+q.c.length+' de '+todos.length],['¿Todo se deduce?',m?'No':'Sí',!m,m?'No hay flechas que lleven hasta '+m+'.':''],['¿Está completo?',f?'No':'Sí',!f,'Todavía hay una flecha que puedes seguir.'],['¿Es superclave?',s.length+ini.length==todos.length&&!f?'Sí':'No']]}}}};
actividad({ id: "6.2", unidad: "Unidad VI. Introducción a la normalización", tema: "Dependencias funcionales", titulo: "¿Quién determina a quién?",
  intro: "Una flecha afirma que un dato determina a otro. Tu trabajo es demostrar cuándo es mentira.",
  logro: "Refutas dependencias, calculas cierres y encuentras claves.",
  niveles: [
['Refuta la flecha','Abogado del diablo','Examina cuatro afirmaciones.','X → Y es falsa si dos filas tienen el mismo X y distinto Y. Señala esas filas o indica que no hay prueba.',simular([
refuta('¿La ciudad determina al vendedor?','Tabla de visitas de una distribuidora.',['cliente','ciudad','vendedor'],[['C1','Monterrey','Eva'],['C2','Saltillo','Raúl'],['C3','Monterrey','Nora'],['C4','Puebla','Eva']],['ciudad'],'vendedor','Dos clientes de Monterrey tienen vendedoras distintas.'),
refuta('¿El vuelo determina el avión?','Registro de tres días.',['vuelo','fecha','avion'],[['210','1 oct','A7'],['315','1 oct','B2'],['210','2 oct','A7'],['210','3 oct','C4']],['vuelo'],'avion','El vuelo 210 usó A7 y C4. Lo correcto es (vuelo, fecha) → avion.'),
refuta('¿El código determina el nombre?','Catálogo de una papelería.',['codigo','nombre','color'],[['P1','Pluma','azul'],['P2','Goma','blanca'],['P1','Pluma','negra'],['P3','Regla','clara']],['codigo'],'nombre','Los datos no la contradicen, pero eso no la demuestra. Falta preguntar al negocio.'),
refuta('¿La materia y el grupo determinan el aula?','Horario de una escuela.',['materia','grupo','dia','aula'],[['BD1','A','lunes','12'],['BD1','B','lunes','14'],['MAT','A','martes','12'],['BD1','A','jueves','20']],['materia','grupo'],'aula','El mismo grupo usa el aula 12 el lunes y la 20 el jueves. También hace falta el día.')])],
['Calcula el cierre','Cierre perfecto','Completa tres cierres.','Parte del conjunto inicial y sigue las flechas. Marca todo lo que se deduce.',simular([
cierre('Hospital: cierre de cita','La tabla tiene siete atributos.',[[['cita'],['fecha','paciente','medico']],[['medico'],['especialidad']],[['paciente'],['nombre_paciente']]],['cita'],['cita','fecha','paciente','medico','especialidad','nombre_paciente','receta'],'Se deduce casi todo, pero ninguna flecha llega a receta. Una cita puede tener varias recetas.'),
cierre('Torneo: cierre de jugador y partido','La tabla tiene seis atributos.',[[['jugador'],['nombre']],[['partido'],['estadio','fecha']],[['jugador','partido'],['goles']]],['jugador','partido'],['jugador','partido','nombre','estadio','fecha','goles'],'Contiene los seis atributos: es superclave, y ninguna parte basta por sí sola.'),
cierre('Renta: cierre de auto','La tabla tiene seis atributos.',[[['auto'],['modelo']],[['modelo'],['marca','tarifa']],[['auto','dia'],['cliente']]],['auto'],['auto','dia','modelo','marca','tarifa','cliente'],'El auto lleva al modelo, y el modelo a marca y tarifa. Para saber el cliente hace falta el día.')])],
['¿Qué clase de dependencia es?','Clasificador de flechas','Clasifica nueve dependencias.','Tabla con clave (matricula, materia): matricula, alumno, id_carrera, carrera, materia, nombre_materia, creditos, calificacion.',clasificar(['Completa|Necesita toda la clave','Parcial|Le basta una parte','Transitiva|Pasa por un atributo no clave','Falsa|No se cumple'],[
['(matricula, materia) → calificacion',0,'Hacen falta ambas para saber la nota.'],
['matricula → alumno',1,'Basta la matrícula.'],
['materia → creditos',1,'Basta la materia.'],
['matricula → id_carrera → carrera',2,'Pasa por id_carrera, que no es clave.'],
['carrera → alumno',3,'Una carrera tiene muchos alumnos.'],
['materia → nombre_materia',1,'Basta la materia.'],
['calificacion → materia',3,'La misma nota aparece en muchas materias.'],
['matricula → id_carrera',1,'Con la regla de una carrera por alumno, basta la matrícula.'],
['matricula → calificacion',3,'Un alumno tiene varias calificaciones.']])],
['Reto final','Lógica impecable','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Cómo se lee A → B?','A determina a B','A es mayor que B','B determina a A','A se borra con B','A cada valor de A le corresponde un solo valor de B.'],
['¿Qué demuestran 10 000 filas en las que siempre se cumple X → Y?','Que no se ha encontrado una excepción','Que siempre será cierta','Que X es clave','Que Y sobra','La regla debe confirmarla el negocio.'],
['Un atributo nunca aparece a la derecha de una flecha. ¿Qué implica?','Debe formar parte de cualquier clave','Sobra','Es derivado','Es nulo','Nada lo determina, así que la clave debe incluirlo.'],
['Si A → B y B → C, entonces:','A → C','C → A','B → A','A y C son claves','Es la regla transitiva de Armstrong.'],
['El cierre de X contiene todos los atributos. ¿Qué es X?','Una superclave','Una clave foránea','Un dominio','Una vista','Si además es mínimo, es clave candidata.'],
['¿A quién se pregunta si una dependencia es cierta?','A quien conoce las reglas del negocio','Al SGBD','A la persona que imprime reportes','A nadie, basta ver los datos','Las dependencias son reglas, no coincidencias.']])]
] });
})(BD);
