/* Actividad 4.1 · Tres caminos, una ruta */
(({ actividad, consulta, clasificar, cuestionario, dos, nodo }) => {
actividad({ id: "4.1", unidad: "Unidad IV. Desarrollo con frameworks back-end", tema: "Introducción a Frameworks Back-End (Laravel, Django, Express.js)", titulo: "Tres caminos, una ruta",
  intro: "Tres frameworks resuelven la misma tarea. Aprende a leerlos y recomienda el adecuado sin dejarte llevar por la moda.",
  logro: "Distingues biblioteca y framework, lees tres dialectos y eliges con criterios.",
  niveles: [
['Piezas de framework','Clasificadora de piezas','Ubica nueve piezas.','Cada una pertenece a un ecosistema.',clasificar(['Laravel|PHP','Django|Python','Express|JavaScript'],[
['php artisan migrate',0,'artisan es la herramienta de Laravel.'],['python manage.py migrate',1,'manage.py acompaña a cada proyecto de Django.'],["app.use(express.json())",2,'Un middleware que tú decides registrar.'],['Eloquent, clases que representan tablas',0,'Es su ORM.'],
['Panel de administración incluido',1,'Se genera a partir de los modelos.'],['Tú eliges la biblioteca para la base de datos',2,'Es la libertad de lo mínimo.'],["Route::get('/salud', ...)",0,'Los dos puntos dobles son de PHP.'],["path('salud/', salud)",1,'Django lista sus rutas en urls.py.'],['(req, res) => res.json(...)',2,'Función que atiende la ruta.']])],
['Lee tres dialectos','Traductora de código','Identifica partes equivalentes.','Aunque cambie el idioma, la idea es la misma.',cuestionario([
["$r->query('canal', 'redes') en Laravel equivale en Express a:","req.query.canal ?? 'redes'",'req.body.canal','res.json(canal)','req.params.redes','Parámetro de consulta con valor normal.'],
["Campana.objects.filter(canal='redes') en Django genera:","SELECT ... WHERE canal = 'redes'",'DELETE FROM campana','CREATE TABLE redes','UPDATE campana','filter se convierte en un WHERE con marcadores.'],
["Route::apiResource('campanas', ...) crea:",'Las cinco rutas del CRUD','Una tabla','Un usuario','Un formulario','Una convención ahorra escribirlas.'],
['return JsonResponse(datos) en Django equivale en Express a:','res.json(datos)','next()','app.listen(datos)','req.get(datos)','Enviar JSON como respuesta.'],
["$r->validate(['nombre' => 'required|min:3']) sirve para:",'Validar la entrada','Crear una columna','Iniciar sesión','Ordenar resultados','Laravel trae la validación incluida.'],
['En Express 5, si una función async falla:','El error llega al manejador final','El servidor se apaga siempre','Se ignora','Se repite la ruta','Antes había que atraparlo en cada ruta.']])],
['¿Cuál recomiendas?','Asesora de frameworks','Resuelve cuatro proyectos.','Lee quién lo mantendrá y qué necesita.',dos([['Framework',[['lar','Laravel'],['dja','Django'],['exp','Express']],'Fíjate en el lenguaje del equipo y en lo que debe venir incluido.'],['Razón principal',[['equ','El equipo ya conoce el lenguaje'],['pan','Trae panel administrativo'],['min','API pequeña, pocas piezas']],'¿Qué dato del caso pesa más?']],[
['Un museo necesita en dos semanas capturar 3 000 piezas con usuarios y permisos. El equipo sabe Python.','dja','pan','El panel de Django resuelve la captura casi sin programar.'],
['Una agencia con ocho sitios en PHP quiere un sistema de reservaciones.','lar','equ','Aprovecha lo que ya sabe y mantiene.'],
['Un formulario necesita una API de tres rutas. La hará una persona de front-end.','exp','min','Tres rutas no justifican un framework completo.'],
['Un equipo de JavaScript hará la API de su aplicación en tiempo real y rechaza aprender otro lenguaje.','exp','equ','El mismo lenguaje en los dos lados.']])],
['¿Quién llama a quién?','Creadora de frameworks','Programa un framework diminuto.','Entenderás la inversión de control al escribirla.',nodo([
{t:'Registrar y despachar',guia:'Completa atender: busca la función registrada para la ruta y llámala. Si no hay, devuelve "404".',muestra:"// Así lo usará quien programe la aplicación:\nruta('/hola', () => 'Hola');\nruta('/adios', () => 'Hasta luego');",antes:'',ini:"const rutas = {};\n\nfunction ruta(direccion, funcion) {\n  rutas[direccion] = funcion;\n}\nfunction atender(direccion) {\n\n}",sol:"const rutas = {};\n\nfunction ruta(direccion, funcion) {\n  rutas[direccion] = funcion;\n}\nfunction atender(direccion) {\n  const f = rutas[direccion];\n  return f ? f() : '404';\n}",pruebas:[["atender('/hola') responde Hola","(ruta('/hola', () => 'Hola'), atender('/hola') === 'Hola')"],["atender('/adios') responde Hasta luego","(ruta('/adios', () => 'Hasta luego'), atender('/adios') === 'Hasta luego')"],["Una ruta desconocida da 404","atender('/nada') === '404'"]],pista:'Guarda la función en una constante, comprueba que exista y ejecútala con paréntesis.',e:'Quien usa tu framework escribe funciones; tú decides cuándo ejecutarlas.'}])],
['Reto final','Elección con criterio','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['La inversión de control significa que:','El framework decide cuándo ejecutar tu código','El usuario controla el servidor','No se escriben funciones','La base manda','Tú registras; él llama.'],
['Usar un framework sin soporte implica que:','Las fallas nuevas ya no se corrigen','Es más seguro','No necesita servidor','Es gratuito','Cada vulnerabilidad queda abierta.'],
['Laravel 13 requiere:','PHP 8.3 o posterior','Python 2','Node.js 10','Windows','Revisa los requisitos antes de contratar un hospedaje.'],
['¿Qué se transfiere de un framework a otro?','Rutas, middlewares, modelos y migraciones','Los nombres exactos','Los colores','Las contraseñas','Los conceptos permanecen.'],
['Una convención sirve para:','Evitar configurar lo habitual','Prohibir cambios','Hacer lento el sistema','Cifrar datos','Sigues un acuerdo y avanzas más rápido.'],
['La mejor recomendación incluye:','Soporte, equipo y necesidad del negocio','El logotipo más bonito','La opinión de una persona','El nombre más largo','Son criterios que se pueden comprobar.']])]
] });
})(PR);
