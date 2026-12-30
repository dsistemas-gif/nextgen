(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Introducción a Arduino', tema: '¿Qué es Arduino?', titulo: '¿Es trabajo para Arduino?',
  intro: 'Un taller recibe ideas todos los días. Decide cuáles se resuelven con una placa y descubre de dónde salió Arduino.',
  logro: 'Reconoces qué es Arduino y cuándo conviene usarlo.',
  niveles: [
    ['Mesa de proyectos', 'Buen ojo', 'Clasifica ocho ideas.', 'Elige la herramienta más adecuada para cada idea.', clasificar(['Arduino|Sentir y actuar', 'Computadora|Pantalla, archivos, cálculo', 'PLC|Máquina industrial'], [
      ['Regar una maceta cuando la tierra está seca', 0, 'Un sensor, una bomba y una tarea que se repite.'], ['Editar un video de una hora', 1, 'Pide mucha memoria, almacenamiento y pantalla.'], ['Controlar una prensa de 20 toneladas', 2, 'El riesgo exige un equipo industrial certificado.'], ['Encender una luz al detectar movimiento', 0, 'Entrada digital y salida digital.'],
      ['Llevar la contabilidad de una tienda', 1, 'Es trabajo de archivos y pantallas.'], ['Prototipo de un juguete que responde al tacto', 0, 'Arduino es ideal para probar ideas.'], ['Línea embotelladora que trabaja 24 horas', 2, 'Debe resistir ruido eléctrico, polvo y vibración.'], ['Medir la temperatura de una pecera', 0, 'Es una señal simple que cambia despacio.']])],
    ['De Ivrea a tu mesa', 'Cronista', 'Ordena dos historias.', 'Elige siempre lo que ocurre después.', ordenar([
      ['Cómo nació Arduino', 'Ivrea, Italia', 'Hoy', 'Piensa qué problema dejaba pendiente cada paso.', [['Hernando Barragán crea Wiring', 'Fue la base de la idea.'], ['El equipo busca una placa más barata', 'Querían que cada estudiante tuviera la suya.'], ['En 2005 aparece Arduino', 'Tomó el nombre de un bar de Ivrea.'], ['La comunidad publica bibliotecas y clones', 'Los planos abiertos lo permitieron.'], ['Qualcomm anuncia la compra de Arduino', 'Ocurrió en octubre de 2025.']]],
      ['De la idea al prototipo', 'Tienes un problema', 'Funciona en tu mesa', 'Primero se piensa y después se conecta.', [['Describes qué debe sentir y qué debe hacer', 'Entrada y salida.'], ['Eliges placa y componentes', 'Según la necesidad.'], ['Armas el circuito', 'Sin energía conectada.'], ['Escribes y subes el sketch', 'El programa es el proceso.'], ['Pruebas y corriges', 'Casi nunca sale a la primera.']]]])],
    ['Reto final', 'Maker', 'Cinco preguntas del subtema.', 'Lee con calma. No hay límite de tiempo.', cuestionario([
      ['¿Qué forma la plataforma Arduino?', 'Placa, entorno y comunidad', 'Teclado y monitor', 'Solo el chip', 'Un robot armado', 'Las tres partes se necesitan entre sí.'],
      ['¿Cómo se llama un programa de Arduino?', 'Sketch', 'Macro', 'Boceta', 'Applet', 'La palabra significa bosquejo en inglés.'],
      ['¿Qué permite el hardware abierto?', 'Estudiar y fabricar placas compatibles', 'Usar el logotipo sin permiso', 'Copiar la marca', 'Tener energía gratis', 'Los planos son públicos, pero la marca está registrada.'],
      ['¿Cuál es la ventaja de una placa sobre una laptop para regar plantas?', 'Costo, consumo y pines para sensores', 'Tiene mejor pantalla', 'Navega más rápido', 'Guarda más fotos', 'La laptop no tiene dónde conectar el sensor.'],
      ['¿Para qué se usa más Arduino en una empresa?', 'Para el primer prototipo', 'Para la nómina', 'Para el correo', 'Para reemplazar servidores', 'Permite probar una idea en días.']])]] });
})();
