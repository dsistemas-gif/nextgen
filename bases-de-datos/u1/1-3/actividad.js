(() => {
const { actividad, clasificar, cuestionario, ordenar } = BD;
actividad({ id: '1.3', unidad: 'Unidad I. Introducción a las bases de datos', tema: 'Evolución', titulo: 'Viaje en el tiempo',
  intro: 'Seis décadas de ideas en unos minutos. Ordena la historia y elige el modelo adecuado para cada problema.',
  logro: 'Entiendes por qué surgió cada modelo y cuándo conviene usarlo.',
  niveles: [
    ['Línea del tiempo', 'Cronista', 'Ordena dos historias.', 'Elige siempre lo que ocurrió después.', ordenar([
      ['De los archivos a la nube', 'Antes de 1960', 'Hoy', 'Piensa qué problema dejó pendiente la etapa anterior.', [['Archivos ligados a cada programa', 'Cambiar el formato obligaba a cambiar el programa.'], ['Modelo jerárquico y de red', 'Surgieron en los años sesenta.'], ['Codd propone el modelo relacional', 'Fue en 1970.'], ['SQL se vuelve estándar ANSI', 'Ocurrió en 1986.'], ['Auge de las bases NoSQL', 'Se extendieron en la década de 2000.'], ['SGBD relacionales con búsqueda de vectores', 'Es una función reciente, impulsada por la inteligencia artificial.']]],
      ['La vida de una consulta que cambió la historia', 'Quieres saber quién cursa el quinto tetramestre', 'Tienes la lista', 'En el modelo relacional tú dices qué quieres.', [['Escribes qué datos quieres', 'SQL es declarativo.'], ['El sistema decide el camino', 'Aquí está la aportación de Codd.'], ['El sistema lee los datos', 'Tú no indicas en qué archivo están.'], ['Recibes una tabla', 'El resultado también es una relación.']]]])],
    ['El modelo correcto', 'Arquitecto', 'Relaciona ocho necesidades con un modelo.', 'Elige el modelo que mejor resuelve cada caso.', clasificar(['Relacional|Tablas y reglas', 'Documentos|Estructura flexible', 'Clave-valor|Acceso inmediato', 'Grafos|Conexiones', 'Vectorial|Semejanza'], [
      ['Nómina de una empresa', 0, 'Pide reglas estrictas y transacciones.'], ['Amigos de mis amigos', 3, 'Lo importante son las conexiones.'], ['Sesión activa de cada usuario', 2, 'Se busca por una sola clave.'], ['Productos con atributos muy distintos', 1, 'Cada documento puede tener campos propios.'],
      ['Fotos parecidas a esta foto', 4, 'Compara vectores que representan imágenes.'], ['Control de calificaciones', 0, 'Alumnos, materias e inscripciones están relacionados.'], ['Red de cuentas para detectar fraude', 3, 'Se siguen caminos entre cuentas.'], ['Contador de visitas en memoria', 2, 'Una clave y un número.']])],
    ['Reto final', 'Memoria histórica', 'Seis preguntas del subtema.', 'Recuerda causas y consecuencias.', cuestionario([
      ['¿Quién propuso el modelo relacional?', 'Edgar F. Codd', 'Peter Chen', 'Bill Gates', 'Ada Lovelace', 'Lo publicó en 1970, cuando trabajaba en IBM.'],
      ['¿Qué limitación tenía el modelo jerárquico?', 'Había que conocer el camino hasta cada dato', 'No guardaba texto', 'Solo admitía diez registros', 'Necesitaba internet', 'El programador recorría el árbol paso a paso.'],
      ['¿Qué es la independencia de los datos?', 'Cambiar el almacenamiento sin cambiar los programas', 'No usar claves', 'Tener datos sin dueño', 'Trabajar sin conexión', 'Permite mejorar la base sin romper las aplicaciones.'],
      ['¿Por qué crecieron las bases NoSQL?', 'Por servicios web con millones de usuarios', 'Porque SQL dejó de existir', 'Porque eran obligatorias', 'Porque no usan discos', 'Buscaban repartir datos entre muchos servidores.'],
      ['¿NoSQL reemplazó al modelo relacional?', 'No, conviven', 'Sí, por completo', 'Sí, desde 1990', 'Solo en los bancos', 'Cada modelo resuelve problemas distintos.'],
      ['Una consulta tarda 0.4 segundos y hay 3 000 envíos al día. ¿Conviene migrar a NoSQL?', 'No, no hay un problema que lo pida', 'Sí, porque es moderno', 'Sí, porque son muchos datos', 'Sí, para no usar claves', 'El cambio de tecnología se justifica con un problema medido.']])]] });
})();
