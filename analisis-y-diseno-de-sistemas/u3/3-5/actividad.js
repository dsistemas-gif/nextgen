(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '3.5', unidad: 'Unidad III. Diseño de interfaces', tema: 'Herramientas de diseño de UI', titulo: 'Arma tu sistema de diseño',
  intro: 'Cambia una vez y actualiza todo. Reconoce las piezas de un sistema de diseño y configura las tuyas.',
  logro: 'Usas componentes, variantes y tokens para mantener la consistencia.',
  niveles: [
    ['Piezas del sistema', 'Coleccionista', 'Clasifica nueve ejemplos.', 'El token es un valor. El componente es una pieza. La regla dice cuándo usarla.', clasificar(['Token|Un valor con nombre', 'Componente|Una pieza reutilizable', 'Regla de uso|Cuándo y cómo'], [
      ['color-principal: #B3261E', 0, 'Un nombre y un valor.'], ['Botón con icono', 1, 'Se diseña una vez y se copia.'], ['Un solo botón principal por pantalla', 2, 'Orienta a quien diseña.'], ['espacio-base: 8 px', 0, 'Todas las distancias salen de ahí.'], ['Tarjeta de producto', 1, 'Reúne foto, precio y botón.'],
      ['Los errores se muestran junto al campo', 2, 'Es un acuerdo de comportamiento.'], ['radio: 8 px', 0, 'Define las esquinas de todo.'], ['Campo de texto con etiqueta y ayuda', 1, 'Pieza que se repite en formularios.'], ['No usar rojo para acciones que no son peligrosas', 2, 'Dice cuándo no usar algo.']])],
    ['Configura y comprueba', 'Marca consistente', 'Resuelve tres encargos.', 'Elige cómo construir la pieza y qué estados entregar.', (() => {
      const caso = (t, nota, req, n, e) => ({ t, nota, e, sol: { c: 'comp', s: req }, g: [['c', 'Cómo lo construyes', [['copia', 'Copiar y pegar rectángulos'], ['comp', 'Componente con copias enlazadas'], ['foto', 'Una imagen del botón']]], ['s', 'Estados que entregas', [['nor', 'Normal'], ['foc', 'Con enfoque', 'Al llegar con el teclado'], ['des', 'Desactivado'], ['car', 'Cargando'], ['err', 'Con error']], true]], ver: s => {
        const falta = req.filter(x => !s.s.includes(x)), sobra = s.s.filter(x => !req.includes(x)), cambios = s.c === 'comp' ? 1 : n, N = { nor: 'normal', foc: 'con enfoque', des: 'desactivado', car: 'cargando', err: 'con error' };
        return { html: barra('Cambios para actualizar la marca', cambios, n, cambios + (cambios === 1 ? ' cambio' : ' cambios'), cambios > 1), filas: [['Mantenimiento', cambios === 1 ? 'Un solo cambio' : cambios + ' cambios a mano', cambios === 1, 'Cada copia suelta se cambia a mano y alguna se olvida.'], ['Estados necesarios', falta.length ? 'Faltan' : 'Completos', !falta.length, 'Falta el estado ' + falta.map(x => N[x]).join(' y ') + '.'], ['Estados que no aplican', sobra.length ? 'Sobran' : 'Ninguno', !sobra.length, 'En este encargo no aplica el estado ' + sobra.map(x => N[x]).join(' y ') + '.']] }; } });
      return simular([
        caso('Botón Pagar', 'Aparece en 24 pantallas. Tarda unos segundos en responder y solo se activa si el carrito tiene productos. Los errores se muestran en el formulario, no en el botón.', ['nor', 'foc', 'des', 'car'], 24, 'Cargando evita que la gente lo oprima cinco veces.'),
        caso('Campo de correo', 'Aparece en 9 formularios. Siempre está disponible, se valida al salir y no carga nada.', ['nor', 'foc', 'err'], 9, 'El estado de error incluye un texto que explica cómo corregir.'),
        caso('Enlace al aviso de privacidad', 'Aparece en 40 páginas. Siempre se puede usar y abre de inmediato.', ['nor', 'foc'], 40, 'No todo necesita cinco estados, pero el enfoque del teclado nunca se omite.')]); })()],
    ['Reto final', 'Guardián de la marca', 'Seis preguntas del subtema.', 'Los conceptos valen en cualquier herramienta.', cuestionario([
      ['La marca cambia de rojo y usaste un token. ¿Cuántas veces lo cambias?', 'Una', 'Una por pantalla', 'Ninguna', 'Una por botón', 'Todo lo que usa el token se actualiza.'],
      ['¿Qué herramienta es de código abierto?', 'Penpot', 'Figma', 'Sketch', 'Adobe XD', 'También puede instalarse en un servidor propio.'],
      ['¿Qué pasa con un rectángulo que solo se parece al botón?', 'No se actualiza con el componente', 'Se actualiza solo', 'Se borra', 'Se vuelve token', 'Es una copia falsa.'],
      ['¿Qué incluye una buena entrega a desarrollo?', 'Medidas, estados, textos y comportamiento', 'Solo una captura', 'Solo el color', 'Un mensaje de voz', 'Lo que no se especifica, alguien lo inventa.'],
      ['¿Qué tamaño debe tener un sistema de diseño al inicio?', 'Unas cuantas piezas bien definidas', 'Quinientas piezas', 'Ninguna', 'Una por persona', 'Diez piezas evitan la mayoría de las inconsistencias.'],
      ['Diseño dice boton-principal y el código btnRojo2. ¿Qué propones?', 'Acordar un mismo nombre', 'Dejarlo así', 'Un tercer nombre', 'Borrar el botón', 'Compartir nombres ahorra reuniones.']])]] });
})();
