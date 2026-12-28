(() => {
const { actividad, clasificar, cuestionario, predecir } = DIN;
actividad({ id: '5.2', unidad: 'Unidad V. Aplicaciones avanzadas', tema: 'Colecciones', titulo: 'Cada cosa en su lugar',
  intro: 'Listas, conjuntos, mapas y colas. Elige dónde guardar y adivina qué queda dentro.',
  logro: 'Eliges la colección adecuada y predices su contenido.',
  niveles: [
    ['¿Dónde lo guardas?', 'Ordenado', 'Elige para ocho casos.', 'Pregúntate por el orden, los repetidos y la forma de buscar.', clasificar(['List|Orden y repetidos', 'Set|Sin repetidos', 'Map|Buscar por clave', 'Queue|Atender por turno'], [
      ['Las canciones de una lista de reproducción, donde una puede repetirse', 0, 'Importa el orden y se aceptan repetidos.'], ['Los correos únicos de quienes se inscribieron', 1, 'No debe haber repetidos.'], ['El precio de cada producto según su código', 2, 'Con el código se llega al precio.'], ['Las personas en espera de ventanilla', 3, 'Sale primero quien llegó primero.'],
      ['Las calificaciones de un estudiante en orden de examen', 0, 'Puede haber dos calificaciones iguales.'], ['Las matrículas de los autos dentro del estacionamiento', 1, 'Un auto no puede estar dos veces.'], ['El socio que corresponde a cada credencial', 2, 'La credencial es la clave.'], ['Los documentos enviados a una impresora', 3, 'Se imprimen en orden de llegada.']])],
    ['¿Qué quedó dentro?', 'Buena memoria', 'Predice cuatro programas.', 'Lleva la cuenta en papel, línea por línea.', predecir('import java.util.*;', [
      ['List<String> l = new ArrayList<>();\nl.add("A"); l.add("B"); l.add("A");\nl.remove("A");\nSystem.out.println(l);', '[B, A]', '[B]', '[A, B]', '[A, B, A]', 'remove quita solo la primera aparición.'],
      ['Set<String> s = new HashSet<>();\ns.add("x"); s.add("y"); s.add("x");\nSystem.out.println(s.size());', '2', '3', '1', '0', 'El conjunto ignora el repetido.'],
      ['Map<String, Integer> m = new HashMap<>();\nm.put("Aura", 2);\nm.put("Aura", 5);\nSystem.out.println(m.get("Aura") + " " + m.size());', '5 1', '2 2', '7 1', '5 2', 'La misma clave reemplaza el valor.'],
      ['Queue<String> q = new ArrayDeque<>();\nq.add("Ana"); q.add("Luis"); q.add("Eva");\nq.poll();\nSystem.out.println(q.peek());', 'Luis', 'Ana', 'Eva', 'null', 'poll saca a Ana, y peek muestra al siguiente.']])],
    ['Reto final', 'Coleccionista', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué indica <String> en List<String>?', 'El tipo de los elementos', 'El nombre de la lista', 'El tamaño', 'El orden', 'El compilador impide guardar otra cosa.'],
      ['¿Qué devuelve get en un mapa si la clave no existe?', 'null', '0', 'Un error de compilación', 'La primera clave', 'getOrDefault permite indicar otro valor.'],
      ['¿Qué ocurre si quitas elementos de una lista dentro de un for-each?', 'Puede lanzar ConcurrentModificationException', 'Siempre funciona', 'La lista se ordena', 'Se duplica el elemento', 'Usa removeIf.'],
      ['¿Qué necesita una clase para funcionar bien en un HashSet?', 'equals y hashCode coherentes', 'Un método main', 'Ser abstracta', 'No tener atributos', 'Así se sabe si dos objetos son iguales.'],
      ['¿Qué mapa mantiene las claves ordenadas?', 'TreeMap', 'HashMap', 'ArrayList', 'HashSet', 'HashMap no promete un orden.'],
      ['¿Por qué se declara List y se crea ArrayList?', 'Para poder cambiar la implementación sin tocar el resto', 'Porque List es más rápida', 'Porque ArrayList es abstracta', 'Es un error', 'Se programa hacia la interfaz.']])]] });
})();
