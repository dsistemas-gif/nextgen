(() => {
const { actividad, clasificar, cuestionario, encontrar, lineas } = BD;
actividad({ id: '2.1', unidad: 'Unidad II. Modelo Entidad-Relación', tema: 'Entidades, atributos y relaciones', titulo: 'Cazador de entidades',
  intro: 'Los clientes hablan en oraciones y tú debes escuchar entidades. Lee, clasifica y corrige un modelo ajeno.',
  logro: 'Conviertes una descripción en entidades, atributos y relaciones.',
  niveles: [
    ['Escucha al cliente', 'Oído fino', 'Clasifica diez palabras de dos textos.', 'Decide qué es lo que aparece entre asteriscos.', clasificar(['Entidad|Tiene datos propios', 'Atributo|Describe a otra cosa', 'Relación|Conecta entidades', 'Ejemplar|Un caso concreto'], [
      ['Cada *cliente* tiene nombre y teléfono', 0, 'Es una cosa con datos propios.'], ['El cliente *renta* películas', 2, 'Es el verbo entre dos entidades.'], ['De la película se guarda el *año*', 1, 'Describe a la película.'], ['*Rosa Mena* rentó dos películas', 3, 'Es una clienta concreta.'], ['La *película* tiene título y género', 0, 'Tiene características propias.'],
      ['El docente *imparte* la materia', 2, 'Conecta docente y materia.'], ['Se anota la *calificación*', 1, 'Describe el encuentro entre alumno y materia.'], ['El salón *B-204* está ocupado', 3, 'Es un salón específico. La entidad es salón.'], ['Cada *proveedor* tiene domicilio y contacto', 0, 'Interesa guardar varios datos suyos.'], ['El producto tiene *precio*', 1, 'Es una característica del producto.']])],
    ['Modelo en revisión', 'Revisor experto', 'Encuentra seis errores.', 'Toca las líneas que tienen un error de modelado.', encontrar([
      { t: 'Veterinaria: lista de entidades', bien: 'Esa línea está bien modelada.', html: lineas(['Entidad: mascota (id_mascota, nombre, especie)', 'a:Entidad: Firulais (perro, 4 años)', 'Entidad: dueño (id_dueño, nombre, teléfono)', 'b:Entidad: peso (kilogramos)', 'Relación: dueño tiene mascota', 'c:Relación: consulta veterinario']),
        fallas: { a: { n: 'Es un ejemplar', e: 'Firulais es una fila de mascota y no un tipo de entidad.' }, b: { n: 'Es un atributo', e: 'El peso describe a la mascota en cada consulta.' }, c: { n: 'Falta un verbo claro', e: 'Se necesita decir quién hace qué: el veterinario atiende la consulta.' } } },
      { t: 'Renta de películas', bien: 'Esa línea está bien modelada.', html: lineas(['Entidad: cliente (id_cliente, nombre)', 'a:Entidad: película (título, año)', 'Relación: cliente renta película', 'b:Atributo de cliente: fecha de la renta', 'c:Entidad: videoclub (solo existe uno)', 'Atributo de película: duración']),
        fallas: { a: { n: 'Falta el identificador', e: 'Dos películas pueden tener el mismo título. Agrega id_pelicula.' }, b: { n: 'Atributo en el lugar equivocado', e: 'La fecha describe a la renta, porque depende del cliente y de la película.' }, c: { n: 'Entidad con un solo ejemplar', e: 'Si solo hay un videoclub, no hace falta guardarlo.' } } }])],
    ['Reto final', 'Modelador inicial', 'Seis preguntas del subtema.', 'Imagina el diagrama antes de contestar.', cuestionario([
      ['En la notación de Chen, ¿cómo se dibuja una relación?', 'Con un rombo', 'Con un óvalo', 'Con un rectángulo', 'Con un círculo', 'El rectángulo es para entidades y el óvalo para atributos.'],
      ['¿Qué distingue al identificador?', 'Su valor no se repite entre ejemplares', 'Es el primero de la lista', 'Siempre es texto', 'Puede quedar vacío', 'Se dibuja subrayado.'],
      ['Una fábrica guarda clave, fórmula y precio de cada color. ¿Qué es color?', 'Una entidad', 'Un atributo', 'Una relación', 'Un ejemplar', 'Tiene datos propios que interesan al negocio.'],
      ['¿Dónde va la calificación?', 'En la relación entre alumno y materia', 'En alumno', 'En materia', 'En docente', 'Depende de los dos a la vez.'],
      ['¿Quién propuso el modelo Entidad-Relación?', 'Peter Chen', 'Edgar F. Codd', 'Alan Turing', 'Grace Hopper', 'Lo publicó en 1976.'],
      ['¿Para qué sirve sobre todo un MER?', 'Para acordar qué datos se guardarán antes de crear tablas', 'Para ejecutar consultas', 'Para respaldar', 'Para cifrar', 'Es un medio de comunicación con el cliente.']])]] });
})();
