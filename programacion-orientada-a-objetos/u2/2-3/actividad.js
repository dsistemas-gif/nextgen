(() => {
const { actividad, cuestionario, ordenar, encontrar, lineas } = DIN;
actividad({ id: '2.3', unidad: 'Unidad II. Clases y Objetos', tema: 'Constructores', titulo: 'Nace un objeto',
  intro: 'Un objeto bien construido nunca da sorpresas. Sigue su nacimiento y revisa los planos.',
  logro: 'Escribes constructores que dejan objetos completos y válidos.',
  niveles: [
    ['Paso a paso', 'Partero de objetos', 'Ordena dos secuencias.', 'Elige lo que ocurre después.', ordenar([
      ['Al ejecutar Libro a = new Libro("Aura", 2);', 'El programa llega a la línea', 'La variable queda lista', 'Antes de asignar valores debe existir el espacio.', [
        ['Se reserva memoria para el objeto', 'Primero hace falta un lugar.'], ['Los atributos toman su valor inicial', 'null para el título y 0 para los ejemplares.'], ['Se ejecuta el constructor con "Aura" y 2', 'Valida y asigna los datos.'], ['La referencia se guarda en a', 'Ahora ya se puede usar.']]],
      ['Al ejecutar new Libro("Aura"), que usa this(titulo, 1)', 'Se elige el constructor de un parámetro', 'El objeto está completo', 'El constructor corto delega en el largo.', [
        ['this(titulo, 1) llama al otro constructor', 'Así no se repite la validación.'], ['Se revisa que el título no esté vacío', 'Lo hace el constructor completo.'], ['Se asignan el título y 1 ejemplar', 'El 1 es el valor por omisión.'], ['Termina el constructor corto', 'Regresa a donde se llamó.']]]])],
    ['Planos con errores', 'Supervisor', 'Encuentra seis errores en tres clases.', 'Algunos impiden compilar y otros dejan objetos incompletos.', encontrar([
      { t: 'Clase Socio', bien: 'Esa línea es correcta.', html: lineas(['class Socio {', '    String nombre;', 'a:    void Socio(String nombre) {', 'b:        nombre = nombre;', '    }', '}']), fallas: { a: { n: 'No es un constructor', e: 'Con void se vuelve un método común. El constructor no declara retorno.' }, b: { n: 'Se asigna a sí mismo', e: 'Falta this: this.nombre = nombre.' } } },
      { t: 'Clase Cita, donde el paciente es obligatorio', bien: 'Esa línea es correcta.', html: lineas(['class Cita {', '    Paciente paciente;', '    int minutos;', 'a:    Cita() { }', '    Cita(Paciente paciente, int minutos) {', '        this.paciente = paciente;', 'b:        this.minutos = -minutos;', '    }', '}']), fallas: { a: { n: 'Permite citas sin paciente', e: 'Este constructor crea objetos incompletos.' }, b: { n: 'Dato inválido', e: 'La duración quedaría negativa.' } } },
      { t: 'Clase Libro', bien: 'Esa línea es correcta.', html: lineas(['class Libro {', '    String titulo;', '    int ejemplares;', 'a:    libro(String titulo, int ejemplares) {', '        this.titulo = titulo;', '        this.ejemplares = ejemplares;', '    }', 'b:    Libro(String titulo) { this(titulo); }', '}']), fallas: { a: { n: 'Nombre distinto al de la clase', e: 'Java distingue mayúsculas. Debe ser Libro.' }, b: { n: 'Se llama a sí mismo', e: 'Debe llamar al otro constructor: this(titulo, 1).' } } }])],
    ['Reto final', 'Constructor', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Cuándo agrega Java un constructor por su cuenta?', 'Cuando la clase no declara ninguno', 'Siempre', 'Cuando hay más de tres atributos', 'Nunca', 'Si escribes uno, el predeterminado desaparece.'],
      ['La clase solo tiene Libro(String t). ¿Qué pasa con new Libro()?', 'No compila', 'Crea un libro vacío', 'Usa null como título', 'Se detiene al ejecutar', 'No existe un constructor sin parámetros.'],
      ['¿Para qué sirve validar en el constructor?', 'Para que no existan objetos inválidos', 'Para que el programa sea más largo', 'Para evitar escribir métodos', 'Para borrar la memoria', 'Si el objeto existe, sus datos son correctos.'],
      ['¿Qué hace this(titulo, 1)?', 'Llama a otro constructor de la misma clase', 'Crea un segundo objeto', 'Llama a la clase base', 'Compara dos objetos', 'Evita repetir código.'],
      ['Varios constructores con parámetros distintos son un caso de...', 'Sobrecarga', 'Herencia', 'Encapsulamiento', 'Composición', 'El compilador elige por los argumentos.'],
      ['¿Qué es una invariante?', 'Una condición que el objeto siempre cumple', 'Una variable sin nombre', 'Un método static', 'Un error de compilación', 'Por ejemplo: los ejemplares nunca son negativos.']])]] });
})();
