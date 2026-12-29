/* Dibujo 1.3. Piloto de vistas */
const { nivel, quiz, clas, orbitar } = INSUCO;
const logro = 'Ya puedes orientarte en el espacio y elegir la vista que comunica cada detalle.';
const s = PZ.soporte();
const pieza = [V3.caja(60, 12, 40, 0, 6, 0), V3.caja(24, 26, 40, -18, 25, 0), V3.mover(V3.tubo(7, 16, { c: '#e8636b' }), 16, 12, 6)];
const niveles = [
  nivel('Pilota la cámara', 'Piloto', 'Gira la pieza hasta igualar cinco vistas.', 'Observa la imagen objetivo y piensa desde dónde se mira. Hay tolerancia de 14°.', orbitar([
    { t: 'Vista frontal del soporte', v: 'frontal', forma: s, e: 'Mira de frente al plano Alzado. Atajo: Ctrl + 1.' },
    { t: 'Vista superior del soporte', v: 'superior', forma: s, e: 'Mira la Planta desde arriba. Atajo: Ctrl + 5.' },
    { t: 'Vista derecha del soporte', v: 'derecha', forma: s, e: 'Es la única que muestra el perfil en L y el nervio completo. Atajo: Ctrl + 4.' },
    { t: 'Vista posterior de otra pieza', v: 'posterior', forma: pieza, e: 'El poste rojo queda oculto detrás del bloque.' },
    { t: 'Vista isométrica de otra pieza', v: 'isometrica', forma: pieza, ini: [40, 10], e: 'Los tres ejes se ven con la misma inclinación. Atajo: Ctrl + 7.' }])),
  nivel('Vista correcta para cada tarea', 'Comunicador visual', 'Relaciona cada necesidad con una vista.', 'Pregúntate qué información se necesita ver.', clas(
    [['Normal a', 'De frente a una cara'], ['Isométrica', 'La forma completa'], ['Vista de sección', 'El interior']], [
      ['Vas a croquizar en una cara inclinada', 0, 'Croquizar de frente evita errores de percepción.'],
      ['El cliente pide una imagen general', 1, 'Muestra tres caras a la vez.'],
      ['Quieres revisar el espesor de una pared interior', 2, 'El corte es temporal y no modifica la pieza.'],
      ['Necesitas saber si dos barrenos se cruzan por dentro', 2, 'Solo un corte lo muestra.'],
      ['Ilustrarás la portada de un manual', 1, 'Se reconoce el objeto de inmediato.'],
      ['Comprobarás que un contorno sea simétrico', 0, 'Sin inclinación, la simetría se aprecia mejor.']])),
  nivel('Reto final', 'Visión espacial', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['Perdiste la pieza de la pantalla. ¿Qué tecla usas?', ['F', 'S', 'Esc', 'Supr'], 'F ajusta el zoom para mostrar todo.'],
    ['¿Cómo se gira el modelo con el ratón?', ['Arrastrando con el botón central', 'Con doble clic izquierdo', 'Con la rueda', 'Con Ctrl y botón central'], 'Con Ctrl se traslada; la rueda amplía.'],
    ['¿Qué plano se ve de frente en la vista superior?', ['Planta', 'Alzado', 'Vista lateral', 'Ninguno'], 'La superior mira hacia abajo, a la Planta.'],
    ['¿Qué hace la vista de sección con el sólido?', ['Nada: solo cambia lo que ves', 'Lo parte en dos', 'Lo borra', 'Crea un dibujo'], 'Al desactivarla, la pieza está intacta.'],
    ['¿Por qué una sola vista puede engañar?', ['Porque no muestra la profundidad', 'Porque cambia las medidas', 'Porque usa colores', 'Porque gira la pieza'], 'Un cilindro y un cubo pueden verse iguales de frente.']]))];
INSUCO.iniciar({ id: "1.3", unidad: "Unidad I. Introducción al entorno de SolidWorks", tema: "Área de gráficos y vistas", titulo: "Piloto de vistas", intro: "Gira una pieza 3D real en tu pantalla hasta igualar la vista solicitada y relaciona cada atajo con su efecto.", logro, niveles });
