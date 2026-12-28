(() => {
const { actividad, clasificar, cuestionario, encontrar, lineas } = DIN;
actividad({ id: '3.3', unidad: 'Unidad III. Herencia', tema: 'Clases base y derivadas', titulo: 'Arquitecto de jerarquías',
  intro: 'Lo común sube y lo particular baja. Ordena los miembros de tres familias de clases.',
  logro: 'Ubicas cada miembro en su nivel y reparas jerarquías.',
  niveles: [
    ['¿Arriba o abajo?', 'Organizador', 'Ubica ocho miembros.', 'Material es la base de Libro, Video y Juego.', clasificar(['Material|Lo tienen todos', 'Libro|Solo los libros', 'Video|Solo los videos', 'Juego|Solo los juegos'], [
      ['titulo', 0, 'Todos los materiales tienen título.'], ['autor', 1, 'En este sistema solo se registra en los libros.'], ['minutos', 2, 'La duración solo aplica al video.'], ['numeroDeJugadores', 3, 'Solo tiene sentido en un juego.'],
      ['ejemplares', 0, 'De todos se guarda cuántos hay.'], ['getTitulo()', 0, 'Es igual para todos.'], ['paginas', 1, 'Un video no tiene páginas.'], ['tieneSubtitulos', 2, 'Es propio del video.']])],
    ['Jerarquías por reparar', 'Restaurador', 'Encuentra seis errores en dos jerarquías.', 'Busca miembros en el nivel equivocado.', encontrar([
      { t: 'Gimnasio: Persona es la base de Cliente y Entrenador', bien: 'Esa línea está en su lugar.', html: lineas(['class Persona {', '    private String nombre;', 'a:    private double sueldo;', 'b:    private Date proximoPagoDelPlan;', '}', 'class Entrenador extends Persona {', '    private String cedula;', 'c:    private String nombre;', '}', 'class Cliente extends Persona { }']), fallas: { a: { n: 'Es de Entrenador', e: 'Los clientes aparecerían con sueldo cero.' }, b: { n: 'Es de Cliente', e: 'Un entrenador no paga un plan.' }, c: { n: 'Repite un dato de la base', e: 'Habría dos nombres en el mismo objeto.' } } },
      { t: 'Biblioteca: Material es la base de Video', bien: 'Esa línea está en su lugar.', html: lineas(['class Material {', '    private final String titulo;', '    Material(String titulo) { this.titulo = titulo; }', 'a:    boolean esCorto() { return minutos <= 30; }', '    final String getTitulo() { return titulo; }', '}', 'class Video extends Material {', '    private final int minutos;', '    Video(String t, int m) { super(t); minutos = m; }', 'b:    String getTitulo() { return "Video"; }', 'c:    String clave() { return titulo + minutos; }', '}']), fallas: { a: { n: 'La base no conoce minutos', e: 'El método debe bajar a Video.' }, b: { n: 'Sobrescribe un método final', e: 'No compila: getTitulo está cerrado.' }, c: { n: 'Usa un atributo privado de la base', e: 'Debe llamar a getTitulo().' } } }])],
    ['Reto final', 'Arquitecto', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué es generalizar?', 'Subir a la base lo que varias clases comparten', 'Crear más objetos', 'Hacer públicos los atributos', 'Borrar subclases', 'Es el camino de abajo hacia arriba.'],
      ['¿Se heredan los constructores?', 'No, cada clase escribe los suyos', 'Sí, siempre', 'Solo los públicos', 'Solo el primero', 'La subclase llama al de la base con super.'],
      ['¿Qué impide final en una clase?', 'Que otras hereden de ella', 'Que se creen objetos', 'Que tenga métodos', 'Que se compile', 'String es una clase final.'],
      ['Subclase es sinónimo de...', 'Clase derivada', 'Clase base', 'Superclase', 'Interfaz', 'También se le llama clase hija.'],
      ['¿Quién puede usar un miembro protected?', 'La clase, su paquete y sus subclases', 'Solo main', 'Cualquier clase', 'Nadie', 'Está entre private y public.'],
      ['¿Qué señal indica que un atributo subió demasiado?', 'Algunas subclases lo dejan en cero o vacío', 'Todas lo usan', 'Tiene nombre corto', 'Es privado', 'Si no aplica a todas, no va en la base.']])]] });
})();
