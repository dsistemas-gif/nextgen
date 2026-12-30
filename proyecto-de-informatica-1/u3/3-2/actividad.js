(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '3.2', unidad: 'Unidad III. Hardware y componentes', tema: 'Tipos de placas', titulo: 'Elige la placa',
  intro: 'Cuatro clientes, varias placas y un presupuesto. Tu recomendación decide si el proyecto cabe, alcanza y funciona.',
  logro: 'Comparas placas y justificas tu elección.',
  niveles: [
    ['¿De qué placa hablo?', 'Catálogo vivo', 'Relaciona ocho pistas.', 'Elige la placa que corresponde.', clasificar(['Uno R3|La clásica', 'Nano|Pequeña', 'Mega 2560|Muchos pines', 'Uno R4 WiFi|Conectada'], [
      ['54 pines digitales', 2, 'Es la que tiene más pines de las cuatro.'], ['Se inserta en la protoboard', 1, 'Su tamaño lo permite.'], ['Tiene una matriz de LED', 3, 'Viene integrada en la placa.'], ['La usan casi todos los tutoriales', 0, 'Es la más documentada.'], ['Cuatro puertos serie', 2, 'La Uno R3 tiene uno.'], ['Procesador de 32 bits y Wi-Fi', 3, 'Agrega un módulo inalámbrico.'], ['Ocho entradas analógicas en poco espacio', 1, 'Dos más que la Uno.'], ['14 pines digitales, 20 mA por pin y tamaño Uno', 0, 'La R4 entrega solo 8 mA por pin.']])],
    ['Cuatro clientes', 'Asesor de hardware', 'Recomienda una placa a cada uno.', 'Revisa cada requisito antes de comprobar.', (() => {
      const G = [['p', 'Placa', [['uno', 'Uno R3', '14 digitales, 5 V'], ['nano', 'Nano', '14 digitales, cabe en 2 × 5 cm'], ['mega', 'Mega 2560', '54 digitales, 4 puertos serie'], ['wifi', 'Uno R4 WiFi', 'Wi-Fi, 32 bits']]]];
      const caso = (t, nota, s, req, e) => ({ t, nota, e, g: G, sol: { p: s }, ver: ({ p }) => ({ filas: req.map(([n, si, m]) => [n, si.includes(p) ? 'Cumple' : 'No cumple', si.includes(p), m]) }) });
      return simular([
        caso('Collar para una mascota con luz y sensor', 'Debe pesar poco y ocupar un estuche pequeño.', 'nano', [['Cabe en el estuche', ['nano'], 'La placa es demasiado grande para el collar.'], ['Pines suficientes', ['uno', 'nano', 'mega', 'wifi']]], 'La Nano hace lo mismo que la Uno en menos espacio.'),
        caso('Tablero con 40 botones', 'Cada botón va a su propio pin.', 'mega', [['40 pines digitales', ['mega'], 'Faltan pines. Cuenta otra vez.']], 'La Mega tiene 54 pines digitales.'),
        caso('Estación del clima que envía datos a internet', 'Dos sensores y conexión inalámbrica sin módulos extra.', 'wifi', [['Conexión Wi-Fi integrada', ['wifi'], 'Esa placa necesitaría un módulo adicional.'], ['Pines suficientes', ['uno', 'nano', 'mega', 'wifi']]], 'La R4 WiFi se conecta sin piezas adicionales.'),
        caso('Taller para principiantes con un shield clásico de 5 V', 'El shield tiene LED que piden 15 mA por pin y encaja en la forma de la Uno.', 'uno', [['Forma de la Uno', ['uno', 'mega', 'wifi'], 'El shield no encaja en la Nano.'], ['15 mA por pin', ['uno', 'nano', 'mega'], 'La Uno R4 entrega solo 8 mA por pin.'], ['Costo adecuado al grupo', ['uno', 'nano'], 'La Mega cuesta más y sobran pines.']], 'La Uno R3 es la opción más compatible.')]); })()],
    ['Reto final', 'Compra inteligente', 'Cinco preguntas del subtema.', 'Piensa en voltaje, pines y espacio.', cuestionario([
      ['¿Qué revisas primero al elegir placa?', 'Voltaje y número de pines', 'El color', 'El empaque', 'La marca del cable', 'Son requisitos que no se negocian.'],
      ['¿Cuánta corriente entrega un pin de la Uno R4?', '8 mA', '20 mA', '200 mA', '1 A', 'Es menos que en la R3.'],
      ['Una placa de 3.3 V recibe 5 V en una entrada. ¿Qué ocurre?', 'Puede dañarse', 'Funciona mejor', 'Se actualiza', 'Nada', 'Hace falta un convertidor de nivel.'],
      ['¿Qué distingue a la Uno Q?', 'Combina Linux y un microcontrolador', 'No necesita energía', 'No se programa', 'Solo tiene un pin', 'Sirve para cámara e inteligencia artificial.'],
      ['¿Qué placa puede actuar como teclado de computadora?', 'Leonardo', 'Uno R3', 'Nano', 'Mega 2560', 'Su chip maneja el USB directamente.']])]] });
})();
