(() => {
const { actividad, cuestionario, ordenar, ficha, predecir } = DIN;
actividad({ id: '3.5', unidad: 'Unidad III. Herencia', tema: 'La palabra clave super', titulo: 'Llamando a la base',
  intro: 'Antes de ser audiolibro hay que ser libro, y antes, material. Sigue la cadena.',
  logro: 'Encadenas constructores y amplías métodos sin copiar código.',
  niveles: [
    ['Orden de construcción', 'Cimientos firmes', 'Ordena dos secuencias.', 'Las llamadas suben y los cuerpos se ejecutan al bajar.', ordenar([
      ['Mensajes al crear un Audiolibro (cada constructor imprime el nombre de su clase)', 'Se ejecuta new Audiolibro(...)', 'El objeto está completo', 'Primero termina la parte más general.', [
        ['Se imprime Material', 'Es la base más alta de las tres.'], ['Se imprime Libro', 'Su parte de Material ya existe.'], ['Se imprime Audiolibro', 'Es el último cuerpo en ejecutarse.']]],
      ['Corregir "constructor Material cannot be applied to given types"', 'La subclase no compila', 'La subclase compila', 'Busca qué pide la base.', [
        ['Revisar qué parámetros pide el constructor de la base', 'Material necesita un título.'], ['Agregar ese parámetro al constructor de la subclase', 'Alguien tiene que entregar el dato.'], ['Llamar a super(titulo)', 'Así se construye la parte de la base.'], ['Asignar los atributos propios', 'Después de la base va lo particular.'], ['Volver a compilar', 'El error debe desaparecer.']]]])],
    ['¿Qué imprime?', 'Eco de la base', 'Predice cuatro programas.', 'Cuando veas super, sube un nivel.', predecir('class Material {\n    String ficha() { return "M"; }\n}\nclass Libro extends Material {\n    @Override String ficha() { return super.ficha() + "L"; }\n}\nclass Audiolibro extends Libro {\n    @Override String ficha() { return "A" + super.ficha(); }\n}', [
      ['System.out.println(new Libro().ficha());', 'ML', 'LM', 'L', 'M', 'Primero la parte de Material y luego la L.'],
      ['System.out.println(new Audiolibro().ficha());', 'AML', 'MLA', 'A', 'AL', 'Pone la A y pide el resto a Libro, que devuelve ML.'],
      ['Material m = new Libro();\nSystem.out.println(m.ficha());', 'ML', 'M', 'L', 'No compila', 'El objeto es un Libro, aunque la variable sea Material.'],
      ['Material m = new Audiolibro();\nSystem.out.println(m.ficha().length());', '3', '1', '2', 'AML', 'La ficha es AML y tiene tres letras.']])],
    ['Reto final', 'Buena familia', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué agrega Java si no escribes super(...) ni this(...)?', 'super() sin argumentos', 'Nada', 'new Object()', 'Un error', 'Si la base no tiene ese constructor, no compila.'],
      ['¿Qué diferencia hay entre this(...) y super(...)?', 'this llama a la misma clase y super a la base', 'Son iguales', 'this crea otro objeto', 'super borra la base', 'Los dos se usan en constructores.'],
      ['El envío internacional cuesta lo mismo que el nacional más aranceles. ¿Qué conviene?', 'return super.calcularCosto() + aranceles;', 'Copiar la fórmula nacional', 'return aranceles;', 'Borrar el método de la base', 'Si cambia la tarifa nacional, los dos se actualizan.'],
      ['¿Existe super.super.ficha()?', 'No, solo se llega a la base directa', 'Sí, sube dos niveles', 'Solo en constructores', 'Solo con public', 'Cada clase habla con su base inmediata.'],
      ['¿Cuándo conviene reemplazar sin llamar a super?', 'Cuando el comportamiento de la base no sirve para la subclase', 'Siempre', 'Nunca', 'Cuando hay prisa', 'Por ejemplo, diasPrestamo devuelve otro número.'],
      ['¿Qué cuerpo de constructor termina primero?', 'El de la clase más general', 'El de la subclase', 'Terminan a la vez', 'Depende del azar', 'La casa se construye desde los cimientos.']])]] });
})();
