(() => {
const { actividad, cuestionario, encontrar, lineas, programa, cc } = DIN;
actividad({ id: '5.3', unidad: 'Unidad V. Programar en Arduino', tema: 'Comentarios y sintaxis básica', titulo: 'Cazador de errores',
  intro: 'Un punto y coma puede arruinar una tarde. Entrena la vista para encontrar errores y escribe notas que sirvan de verdad.',
  logro: 'Detectas errores de sintaxis y de lógica, y escribes comentarios útiles.',
  niveles: [
    ['A la caza', 'Ojo entrenado', 'Dos programas con siete errores.', 'Toca cada línea que tenga un error.', encontrar([
      { t: 'Alarma de puerta: no compila', html: lineas(['a:#include <Servo.h>;', 'const int PUERTA = 2;', 'void setup() {', '  pinMode(PUERTA, INPUT_PULLUP);', 'b:  pinMode(13, output);', '}', 'void loop() {', 'c:  if (digitalRead(PUERTA) == HIGH {', '    digitalWrite(13, HIGH);', '  }', 'd:  delay(100)', '}']), fallas: { a: { n: 'Sobra el punto y coma', e: 'Las líneas que empiezan con # no lo llevan.' }, b: { n: 'OUTPUT va en mayúsculas', e: 'output es otro nombre y no existe.' }, c: { n: 'Falta un paréntesis', e: 'Se abren dos y se cierra uno.' }, d: { n: 'Falta el punto y coma', e: 'Cada instrucción termina con ;.' } }, bien: 'Esa línea está bien escrita.' },
      { t: 'Riego: compila, pero riega siempre y nadie entiende por qué', html: lineas(['/* Riego del invernadero', '   Sensor en A0, bomba en 9 */', 'a:const int SECO = 350;   // SECO vale 350', 'void setup() { pinMode(9, OUTPUT); }', 'void loop() {', '  int humedad = analogRead(A0);', 'b:  if (humedad < SECO);', '  {', '    digitalWrite(9, HIGH);', 'c:    delay(3);          // tres segundos de riego', '    digitalWrite(9, LOW);', '  }', '}']), fallas: { a: { n: 'Comentario inútil', e: 'Repite el código. Debería decir de dónde salió el 350.' }, b: { n: 'Punto y coma después del if', e: 'El if termina ahí y el bloque se ejecuta siempre.' }, c: { n: 'El tiempo no coincide', e: 'Tres segundos son 3000 milisegundos.' } }, bien: 'Ahí no está el problema.' }])],
    ['Reparación exprés', 'Reparador', 'Arregla tres sketches.', 'Lee el mensaje, corrige y sube otra vez.', programa([
      { t: 'Tres errores en un parpadeo', guia: 'El LED 13 debe parpadear cada 400 ms. Hay tres errores de escritura.', sim: { ms: 3500 }, ini: cc`
void setup() {
  PinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH)
  delay(400);
  digitalWrite(13, LOW);
  Delay(400);
}`, sol: cc`
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(400);
  digitalWrite(13, LOW);
  delay(400);
}`, pista: 'pinMode y delay empiezan con minúscula. Falta un punto y coma.', e: 'El compilador muestra los errores de arriba hacia abajo. Corrige y vuelve a compilar.' },
      { t: 'El if que no decide', guia: 'El LED 13 debe encender solo mientras el botón del pin 2 está presionado. Compila, pero enciende siempre.', sim: { ms: 4000, eventos: [[1000, 2, 0], [2000, 2, 1], [2800, 2, 0], [3300, 2, 1]] }, ini: cc`
void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, LOW);
  if (digitalRead(2) == LOW);
  {
    digitalWrite(13, HIGH);
  }
  delay(10);
}`, sol: cc`
void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, LOW);
  if (digitalRead(2) == LOW)
  {
    digitalWrite(13, HIGH);
  }
  delay(10);
}`, pista: 'Mira el final de la línea del if.', e: 'Es un error lógico: el programa compila y hace otra cosa.' },
      { t: 'Llaves perdidas', guia: 'Con la lectura de A0 en 700 debe mostrar «Hay luz» y después «Fin», una vez cada segundo. Falta una llave y las comillas no son las correctas.', sim: { ms: 3500, pines: { 14: 700 } }, ini: cc`
void setup() {
  Serial.begin(9600);
}

void loop() {
  if (analogRead(A0) > 500) {
    Serial.println('Hay luz');
  Serial.println("Fin");
  delay(1000);
}`, sol: cc`
void setup() {
  Serial.begin(9600);
}

void loop() {
  if (analogRead(A0) > 500) {
    Serial.println("Hay luz");
  }
  Serial.println("Fin");
  delay(1000);
}`, pista: 'Un texto va entre comillas dobles. Cierra el if con } antes de mostrar Fin.', e: 'Con buena sangría, la llave que falta salta a la vista.' }])],
    ['Reto final', 'Código limpio', 'Cinco preguntas del subtema.', 'Piensa en quien leerá tu programa.', cuestionario([
      ['¿Cuál comentario es más útil?', '// 1850 ms: nivelación medida con carga máxima', '// espera 1850', '// delay', '// importante', 'Explica de dónde salió el número.'],
      ['¿Qué línea no lleva punto y coma?', 'void loop()', 'int x = 5', 'delay(100)', 'x++', 'Después del encabezado de una función va una llave.'],
      ['Compila, pero el ventilador enciende con frío. ¿Qué error es?', 'Lógico', 'De sintaxis', 'De instalación', 'De puerto', 'Tal vez se escribió < en lugar de >.'],
      ['¿Cómo desactivas una línea mientras pruebas?', 'La conviertes en comentario', 'La escribes en rojo', 'La repites', 'Le quitas una letra', 'El compilador ignora lo que sigue a //.'],
      ['¿Para qué sirve la sangría?', 'Para ver qué depende de qué', 'Para ahorrar memoria', 'Para que compile', 'Para ir más rápido', 'El compilador la ignora. Las personas no.']])]] });
})();
