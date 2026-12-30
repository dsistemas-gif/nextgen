(() => {
const { actividad, cuestionario, programa, cc } = DIN;
actividad({ id: '5.6', unidad: 'Unidad V. Programar en Arduino', tema: 'Funciones de control: condicionales y bucles', titulo: 'Decide y repite',
  intro: 'Decidir y repetir: con eso se construye un semáforo, un termostato o un robot. Sigue el recorrido y después prográmalo.',
  logro: 'Usas if, switch, for y while para resolver problemas reales.',
  niveles: [
    ['Sigue el recorrido', 'Explorador de caminos', 'Seis programas cortos.', 'Recorre el código con el dedo, línea por línea.', cuestionario([
      [['Si t vale 40, ¿qué muestra?', 'if (t > 28) Serial.println("ventilador");\nelse if (t > 35) Serial.println("peligro");\nelse Serial.println("normal");'], 'ventilador', 'peligro', 'normal', 'ventilador y peligro', 'Se ejecuta el primer camino que se cumple. El orden está mal.'],
      [['¿Qué muestra?', 'for (int i = 2; i < 10; i += 3)\n  Serial.print(i);'], '258', '25811', '2345', '369', 'Toma 2, 5 y 8. El 11 ya no entra.'],
      [['¿Qué muestra si orden vale 1?', 'switch (orden) {\n  case 1: Serial.print("A");\n  case 2: Serial.print("B"); break;\n  default: Serial.print("C");\n}'], 'AB', 'A', 'ABC', 'C', 'Sin break, continúa en el siguiente case.'],
      [['¿Cuántas veces se ejecuta el bloque?', 'int n = 10;\ndo {\n  n++;\n} while (n < 5);'], 'Una', 'Ninguna', 'Cinco', 'Infinitas', 'do while pregunta después de ejecutar.'],
      [['¿Cuánto vale suma al final?', 'int suma = 0;\nfor (int i = 1; i <= 4; i++)\n  suma += i;'], '10', '4', '6', '5', '1 + 2 + 3 + 4 = 10.'],
      [['El sensor cambia a 1. ¿Qué hace el programa?', 'int s = digitalRead(4);   // leyó 0\nwhile (s == 0) {\n}\ndigitalWrite(13, HIGH);'], 'Se queda en el while para siempre', 'Enciende el LED', 'Reinicia la placa', 'Vuelve a setup', 'La variable s nunca se actualiza dentro del ciclo.']])],
    ['Programa el comportamiento', 'Control total', 'Tres programas.', 'Cuida el orden de las preguntas y los límites de los ciclos.', programa([
      { t: 'Termostato de tres niveles', guia: 'La lectura de A0 ya representa grados. Más de 35: LED rojo (10). Más de 28 y hasta 35: LED amarillo (9). Lo demás: LED verde (8). El orden de las preguntas está mal.', nom: { 8: 'Verde', 9: 'Amarillo', 10: 'Rojo' }, sim: { ms: 5000, pines: { 14: 20 }, eventos: [[1000, 14, 30], [2000, 14, 40], [3000, 14, 35], [4000, 14, 28]] }, ini: cc`
void luces(int verde, int amarillo, int rojo) {
  digitalWrite(8, verde);
  digitalWrite(9, amarillo);
  digitalWrite(10, rojo);
}

void setup() {
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
}

void loop() {
  int grados = analogRead(A0);
  if (grados > 28)      luces(LOW, HIGH, LOW);
  else if (grados > 35) luces(LOW, LOW, HIGH);
  else                  luces(HIGH, LOW, LOW);
  delay(20);
}`, sol: cc`
void luces(int verde, int amarillo, int rojo) {
  digitalWrite(8, verde);
  digitalWrite(9, amarillo);
  digitalWrite(10, rojo);
}

void setup() {
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
}

void loop() {
  int grados = analogRead(A0);
  if (grados > 35)      luces(LOW, LOW, HIGH);
  else if (grados > 28) luces(LOW, HIGH, LOW);
  else                  luces(HIGH, LOW, LOW);
  delay(20);
}`, pista: 'Empieza por el caso más exigente: más de 35.', e: 'Solo se ejecuta el primer camino que se cumple.' },
      { t: 'Luces en secuencia', guia: 'Los LED 4, 7, 8 y 12 encienden uno tras otro, 150 ms cada uno. El ciclo solo recorre dos.', sim: { ms: 2500 }, usa: [[/\bfor\b/, 'Resuélvelo con un ciclo for.']], ini: cc`
const byte LEDS[] = {4, 7, 8, 12};

void setup() {
  for (int i = 0; i < 4; i++) pinMode(LEDS[i], OUTPUT);
}

void loop() {
  for (int i = 0; i < 2; i++) {
    digitalWrite(LEDS[i], HIGH);
    delay(150);
    digitalWrite(LEDS[i], LOW);
  }
}`, sol: cc`
const byte LEDS[] = {4, 7, 8, 12};

void setup() {
  for (int i = 0; i < 4; i++) pinMode(LEDS[i], OUTPUT);
}

void loop() {
  for (int i = 0; i < 4; i++) {
    digitalWrite(LEDS[i], HIGH);
    delay(150);
    digitalWrite(LEDS[i], LOW);
  }
}`, pista: 'Hay cuatro posiciones: 0, 1, 2 y 3.', e: 'Con i <= 4 leerías una quinta posición que no existe.' },
      { t: 'Semáforo con aviso', guia: 'El verde (8) dura 2 segundos y después parpadea tres veces, 200 ms apagado y 200 ms encendido. Luego se apaga y enciende el rojo (10) por 2 segundos. Falta el parpadeo.', nom: { 8: 'Verde', 10: 'Rojo' }, sim: { ms: 8000 }, usa: [[/\bfor\b/, 'Usa un ciclo for para los tres parpadeos.']], ini: cc`
void setup() {
  pinMode(8, OUTPUT);
  pinMode(10, OUTPUT);
}

void loop() {
  digitalWrite(8, HIGH);
  delay(2000);
  // tres parpadeos del verde

  digitalWrite(8, LOW);
  digitalWrite(10, HIGH);
  delay(2000);
  digitalWrite(10, LOW);
}`, sol: cc`
void setup() {
  pinMode(8, OUTPUT);
  pinMode(10, OUTPUT);
}

void loop() {
  digitalWrite(8, HIGH);
  delay(2000);
  for (int i = 0; i < 3; i++) {
    digitalWrite(8, LOW);
    delay(200);
    digitalWrite(8, HIGH);
    delay(200);
  }
  digitalWrite(8, LOW);
  digitalWrite(10, HIGH);
  delay(2000);
  digitalWrite(10, LOW);
}`, pista: 'for (int i = 0; i < 3; i++) { apaga, espera 200, enciende, espera 200 }', e: 'Cambiar el 3 basta para dar más o menos aviso.' }])],
    ['Reto final', 'Mente de programador', 'Cinco preguntas del subtema.', 'Elige la estructura que mejor explica la idea.', cuestionario([
      ['Quieres dar exactamente ocho parpadeos. ¿Qué usas?', 'for', 'switch', 'if', 'else', 'Se conoce el número de vueltas.'],
      ['Hay seis órdenes de un solo carácter. ¿Qué es más claro?', 'switch', 'Seis programas', 'do while', 'delay', 'Compara una variable con valores fijos.'],
      ['¿Qué riesgo tiene while (digitalRead(2) == HIGH) {} ?', 'Detiene todo hasta que alguien presione', 'Borra la memoria', 'Cambia el pin', 'Ninguno', 'loop no avanza durante la espera.'],
      ['Un arreglo tiene 5 elementos. ¿Cuál es el último índice?', '4', '5', '6', '1', 'Se cuenta desde 0.'],
      ['Lavadora: esperando, llenando, lavando. ¿Cómo se describe?', 'Con una variable de estado', 'Con una resistencia', 'Con tres placas', 'Con un comentario', 'Un switch decide qué hacer en cada estado.']])]] });
})();
