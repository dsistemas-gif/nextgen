(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '6.3', unidad: 'Unidad VI. Buenas prácticas', tema: 'Refactorización', titulo: 'Olfato de código',
  intro: 'El código también huele. Reconoce el olor y aplica el remedio sin romper nada.',
  logro: 'Detectas olores, eliges la técnica y refactorizas con seguridad.',
  niveles: [
    ['¿Qué remedio le das?', 'Buen olfato', 'Relaciona diez olores.', 'Elige la técnica que ataca la causa.', clasificar(['Extraer método|Sacar un fragmento con nombre', 'Renombrar|Un nombre que explique', 'Extraer clase|Repartir responsabilidades', 'Usar polimorfismo|Quitar condicionales de tipo', 'Crear constante|Dar nombre a un número'], [
      ['Un método de 120 líneas', 0, 'Se divide en pasos con nombre.'], ['Una variable llamada x2', 1, 'El nombre no dice qué guarda.'], ['Una clase con 40 métodos de temas distintos', 2, 'Hay varias clases escondidas.'], ['El mismo switch de tipos en cinco lugares', 3, 'Cada tipo puede responder por sí mismo.'], ['El número 0.16 repetido en ocho líneas', 4, 'TASA_IVA explica qué es.'],
      ['Las mismas seis líneas copiadas en tres métodos de una clase', 0, 'Un solo método las reúne.'], ['Un método llamado hacer()', 1, 'Debe decir qué hace.'], ['Calle, número y código postal viajan juntos por toda la clase Socio', 2, 'Esos datos piden una clase Direccion.'], ['if (tipo == 1) ... else if (tipo == 2) ... para calcular el costo', 3, 'Cada subclase calcula el suyo.'], ['if (dias > 7) en varias partes, sin explicar el 7', 4, 'DIAS_MAXIMOS lo aclara.']])],
    ['Paso a paso', 'Manos firmes', 'Ordena dos refactorizaciones.', 'Cada paso debe dejar el programa funcionando.', ordenar([
      ['Extraer un método', 'Hay un fragmento repetido', 'El código es más claro', 'Las pruebas van al principio y al final.', [
        ['Comprobar que las pruebas pasan', 'Así sabes de dónde partes.'], ['Crear un método con un nombre claro', 'El nombre dice qué hace.'], ['Copiar el fragmento y pasar los datos como parámetros', 'Lo que usaba debe llegar de algún modo.'], ['Reemplazar el fragmento por la llamada', 'Primero en un lugar.'], ['Ejecutar las pruebas otra vez', 'Si fallan, deshaces un paso pequeño.']]],
      ['Cambiar un switch de tipos por polimorfismo', 'Hay un switch con tres tipos', 'El switch desapareció', 'Primero se construye lo nuevo y al final se retira lo viejo.', [
        ['Asegurar el comportamiento con pruebas', 'Son la red de seguridad.'], ['Declarar el método en la clase base', 'Todas las subclases compartirán ese mensaje.'], ['Mover cada caso a su subclase', 'Se hace uno por uno.'], ['Sustituir el switch por una llamada al método', 'El objeto decide.'], ['Ejecutar las pruebas y borrar lo que sobró', 'El resultado debe ser el mismo.']]]])],
    ['Reto final', 'Código limpio', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué es refactorizar?', 'Mejorar la estructura sin cambiar el comportamiento', 'Agregar funciones', 'Corregir un error', 'Cambiar de lenguaje', 'El resultado visible es el mismo.'],
      ['¿Qué necesitas antes de empezar?', 'Pruebas que pasen', 'Un equipo nuevo', 'Borrar los comentarios', 'Más atributos', 'Sin ellas no sabes si rompiste algo.'],
      ['Mientras refactorizas encuentras un error. ¿Qué conviene?', 'Anotarlo y corregirlo en un paso aparte', 'Corregir todo a la vez', 'Ignorarlo para siempre', 'Reescribir el programa', 'Mezclar cambios complica saber qué falló.'],
      ['Un olor de código es...', 'Una señal de posible mal diseño', 'Un error de compilación', 'Un virus', 'Un comentario', 'El programa puede funcionar y aun así oler mal.'],
      ['¿Qué ayuda más a leer un método?', 'Un nombre claro y pocas líneas', 'Muchos comentarios', 'Variables de una letra', 'Líneas muy largas', 'El código debe explicarse solo en lo posible.'],
      ['¿Qué pasos son más seguros?', 'Pequeños y con pruebas', 'Uno grande al final', 'Sin guardar versiones', 'Todos a la vez', 'Si algo falla, el culpable es el último cambio.']])]] });
})();
