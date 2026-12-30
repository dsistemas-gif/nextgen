(() => {
const { actividad, clasificar, cuestionario, encontrar, lineas } = DIN;
actividad({ id: '4.2', unidad: 'Unidad IV. Primeros pasos en Arduino', tema: 'La interfaz de Arduino', titulo: 'Cabina de mando',
  intro: 'El IDE te dice qué va mal, si sabes dónde mirar. Reconoce sus herramientas y aprende a leer sus mensajes.',
  logro: 'Usas las herramientas del IDE y localizas fallas con sus mensajes y el monitor serie.',
  niveles: [
    ['¿Dónde está?', 'Copiloto', 'Relaciona nueve herramientas.', 'Piensa para qué sirve cada una.', clasificar(['Escribir|Editor y archivos', 'Cargar|Compilar y enviar', 'Observar|Ver lo que ocurre'], [
      ['Botón Verificar', 1, 'Compila sin enviar.'], ['Monitor serie', 2, 'Muestra el texto que envía la placa.'], ['Auto formato', 0, 'Ordena la sangría.'], ['Selector de placa y puerto', 1, 'Indica a dónde se envía el programa.'], ['Graficador serie', 2, 'Dibuja los números recibidos.'], ['Carpeta de sketches', 0, 'Guarda tus archivos .ino.'], ['Panel de salida', 2, 'Muestra errores y memoria usada.'], ['Botón Subir', 1, 'Compila y envía.'], ['Zona central con números de línea', 0, 'Es el editor.']])],
    ['Lee el mensaje', 'Intérprete de errores', 'Tres casos con cinco fallas.', 'Toca la línea que causa el mensaje. No siempre es la que el mensaje señala.', encontrar([
      { t: "Mensaje: expected ';' before 'digitalWrite'", html: lineas(['void setup() {', '  pinMode(13, OUTPUT);', '}', 'void loop() {', 'a:  delay(500)', '  digitalWrite(13, HIGH);', '}']), fallas: { a: { n: 'Falta el punto y coma', e: 'El mensaje señala la línea siguiente porque ahí se dio cuenta el compilador.' } }, bien: 'Esa línea está completa. Mira la anterior a la señalada.' },
      { t: "Mensajes: 'luz' was not declared, 'digitalwrite' was not declared", html: lineas(['int Luz = 0;', 'void setup() {', '  pinMode(13, OUTPUT);', '}', 'void loop() {', 'a:  luz = analogRead(A0);', '  if (Luz < 400) {', 'b:    digitalwrite(13, HIGH);', '  }', '}']), fallas: { a: { n: 'luz no es Luz', e: 'La variable se declaró con mayúscula.' }, b: { n: 'Se escribe digitalWrite', e: 'La W va en mayúscula.' } }, bien: 'Aquí el nombre está bien escrito.' },
      { t: 'Compila, pero el monitor a 9600 muestra símbolos y todo sale en un renglón', html: lineas(['void setup() {', 'a:  Serial.begin(115200);', '}', 'void loop() {', '  int luz = analogRead(A0);', '  Serial.print("Luz: ");', 'b:  Serial.print(luz);', '  delay(500);', '}']), fallas: { a: { n: 'Velocidades distintas', e: 'El programa y el monitor deben usar los mismos baudios.' }, b: { n: 'Falta el salto de renglón', e: 'La última instrucción debe ser println.' } }, bien: 'Esa línea hace lo correcto.' }])],
    ['Reto final', 'Piloto del IDE', 'Cinco preguntas del subtema.', 'Lee con calma cada mensaje.', cuestionario([
      ['¿Qué significa: No such file or directory en un #include?', 'Falta instalar la biblioteca o el nombre está mal', 'La placa se quemó', 'El cable es de carga', 'Falta un LED', 'El compilador no encontró ese archivo.'],
      [['¿Qué muestra el monitor?', 'Serial.print("A");\nSerial.println("B");\nSerial.print("C");'], 'AB y debajo C', 'A, B y C en tres renglones', 'ABC en un renglón', 'Solo C', 'Solo println termina el renglón.'],
      ['Quieres ver la curva de temperatura. ¿Qué abres?', 'El graficador serie', 'El gestor de placas', 'El editor', 'El depurador', 'Dibuja los números conforme llegan.'],
      ['El IDE dice: Sketch uses 924 bytes. ¿Qué haces?', 'Nada, es información', 'Reinstalar', 'Borrar líneas', 'Cambiar de placa', 'Informa cuánta memoria ocupa tu programa.'],
      ['¿Qué extensión tiene un sketch?', '.ino', '.exe', '.doc', '.zip', 'Y vive en una carpeta con su mismo nombre.']])]] });
})();
