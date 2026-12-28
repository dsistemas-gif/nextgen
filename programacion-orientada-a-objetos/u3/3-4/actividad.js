(() => {
const { actividad, clasificar, cuestionario, ficha, predecir } = DIN;
actividad({ id: '3.4', unidad: 'Unidad III. Herencia', tema: 'Sobrescritura', titulo: 'Nueva versión',
  intro: 'La subclase tiene derecho a cambiar de opinión. Averigua qué versión responde en cada caso.',
  logro: 'Sobrescribes métodos con seguridad y predices cuál se ejecuta.',
  niveles: [
    ['¿Sobrescritura o sobrecarga?', 'Sin confusión', 'Clasifica ocho parejas de métodos.', 'Compara los parámetros y el lugar donde aparecen.', clasificar(['Sobrescritura|Misma firma en la subclase', 'Sobrecarga|Distintos parámetros', 'No compila|Rompe una regla'], [
      ['Base: int dias(). Subclase: int dias()', 0, 'Misma firma en la subclase.'], ['Misma clase: buscar(int) y buscar(String)', 1, 'Cambia el tipo del parámetro.'], ['Base: public void leer(). Subclase: private void leer()', 2, 'El acceso no puede ser más restrictivo.'], ['Base: final String clave(). Subclase: String clave()', 2, 'Un método final no se sobrescribe.'],
      ['Object: toString(). Libro: public String toString()', 0, 'Se redefine un método heredado de Object.'], ['Misma clase: Libro(String) y Libro(String, int)', 1, 'Los constructores también se sobrecargan.'], ['Base: int dias(). Subclase: @Override int dia()', 2, 'La anotación descubre que dia no existe en la base.'], ['Base: double multa(int). Subclase: double multa(int)', 0, 'Mismo nombre y mismos parámetros.']])],
    ['¿Qué versión se ejecuta?', 'Mente de JVM', 'Predice cuatro programas.', 'Busca primero en la clase del objeto y luego sube.', predecir('class Material {\n    int dias() { return 7; }\n    String ficha() { return "Se presta " + dias() + " días"; }\n}\nclass Libro extends Material { }\nclass Revista extends Material {\n    @Override int dias() { return 3; }\n}', [
      ['System.out.println(new Libro().dias());', '7', '3', '0', 'No compila', 'Libro no lo redefine y usa la versión de Material.'],
      ['Material m = new Revista();\nSystem.out.println(m.dias());', '3', '7', 'No compila', '10', 'Decide la clase del objeto y no la de la variable.'],
      ['System.out.println(new Revista().ficha());', 'Se presta 3 días', 'Se presta 7 días', 'Se presta dias() días', 'No compila', 'ficha está en Material, pero al llamar a dias() usa la versión de Revista.'],
      ['Material m = new Libro();\nSystem.out.println(m.dias() + new Revista().dias());', '10', '73', '14', '6', 'Es una suma de enteros: 7 + 3.']])],
    ['Reto final', 'Editor en jefe', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué hace @Override?', 'Pide al compilador comprobar que el método existe en la base', 'Ejecuta el método dos veces', 'Vuelve público al método', 'Borra la versión de la base', 'Convierte un descuido en un error visible.'],
      ['¿Qué métodos no se sobrescriben?', 'final, static y private', 'public', 'Los que devuelven texto', 'Los que tienen parámetros', 'Cada uno por una razón distinta.'],
      ['¿Qué imprime println(objeto) si no hay toString propio?', 'La clase, una arroba y un código', 'Nada', 'Todos los atributos', 'null', 'Por ejemplo, Libro@1b6d3586.'],
      ['Si redefines equals, también debes redefinir...', 'hashCode', 'main', 'final', 'super', 'HashSet y HashMap dependen de los dos.'],
      ['La base declara public void prestar(). ¿Qué acceso debe usar la subclase?', 'public', 'protected', 'private', 'Ninguno', 'No se puede reducir el acceso.'],
      ['¿Qué no debe mostrar un toString?', 'La contraseña', 'El título', 'La clave del libro', 'El número de páginas', 'Los registros los lee mucha gente.']])]] });
})();
