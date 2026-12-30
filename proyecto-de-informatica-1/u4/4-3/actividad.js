(() => {
const { actividad, cuestionario, programa, cc } = DIN;
actividad({ id: '4.3', unidad: 'Unidad IV. Primeros pasos en Arduino', tema: 'Uso del LED', titulo: 'Que se haga la luz',
  intro: 'Con una luz se aprende casi todo. Hazla parpadear, regula su brillo y consigue que no detenga al resto del programa.',
  logro: 'Controlas el encendido, el brillo y los tiempos de un LED.',
  niveles: [
    ['Luces con tiempo', 'Farolero', 'Dos programas.', 'Edita el programa y pulsa Subir a la placa.', programa([
      { t: 'Parpadeo desigual', guia: 'El LED del pin 8 debe estar encendido 1 segundo y apagado medio segundo.', sim: { ms: 5000 }, ini: cc`
const int LED = 8;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(100);
  digitalWrite(LED, LOW);
  delay(100);
}`, sol: cc`
const int LED = 8;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(1000);
  digitalWrite(LED, LOW);
  delay(500);
}`, pista: 'delay usa milisegundos. Un segundo son 1000.', e: 'La primera espera define el tiempo encendido y la segunda, el apagado.' },
      { t: 'Semáforo de tres luces', guia: 'Verde (pin 8) 3 segundos, amarillo (pin 9) 1 segundo y rojo (pin 10) 3 segundos. Solo una luz a la vez. Falta el rojo.', nom: { 8: 'Verde', 9: 'Amarillo', 10: 'Rojo' }, sim: { ms: 9000 }, ini: cc`
const int VERDE = 8, AMARILLO = 9, ROJO = 10;

void setup() {
  pinMode(VERDE, OUTPUT);
  pinMode(AMARILLO, OUTPUT);
  pinMode(ROJO, OUTPUT);
}

void loop() {
  digitalWrite(VERDE, HIGH);
  delay(3000);
  digitalWrite(VERDE, LOW);
  digitalWrite(AMARILLO, HIGH);
  delay(1000);
  digitalWrite(AMARILLO, LOW);
}`, sol: cc`
const int VERDE = 8, AMARILLO = 9, ROJO = 10;

void setup() {
  pinMode(VERDE, OUTPUT);
  pinMode(AMARILLO, OUTPUT);
  pinMode(ROJO, OUTPUT);
}

void loop() {
  digitalWrite(VERDE, HIGH);
  delay(3000);
  digitalWrite(VERDE, LOW);
  digitalWrite(AMARILLO, HIGH);
  delay(1000);
  digitalWrite(AMARILLO, LOW);
  digitalWrite(ROJO, HIGH);
  delay(3000);
  digitalWrite(ROJO, LOW);
}`, pista: 'Repite el mismo patrón: enciende ROJO, espera 3000 y apágalo.', e: 'Cada luz se apaga antes de encender la siguiente.' }])],
    ['Brillo y reloj', 'Maestro del tiempo', 'Dos programas.', 'El pin 9 tiene PWM. millis no detiene el programa.', programa([
      { t: 'Amanecer', guia: 'El LED del pin 9 debe subir su brillo de 0 a 250 en pasos de 25, con 100 ms entre pasos, y volver a empezar.', sim: { ms: 3500 }, usa: [[/\banalogWrite\b/, 'Usa analogWrite para regular el brillo.']], ini: cc`
const int LED = 9;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  for (int b = 0; b <= 250; b += 25) {
    digitalWrite(LED, HIGH);
    delay(100);
  }
}`, sol: cc`
const int LED = 9;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  for (int b = 0; b <= 250; b += 25) {
    analogWrite(LED, b);
    delay(100);
  }
}`, pista: 'Cambia digitalWrite(LED, HIGH) por analogWrite(LED, b).', e: 'analogWrite recibe un valor de 0 a 255.' },
      { t: 'Parpadear y atender un botón', guia: 'El LED 8 parpadea cada 500 ms y el LED 13 debe encender mientras se presiona el botón del pin 2. Con delay responde tarde. Cambia la espera por millis.', nom: { 8: 'LED que parpadea', 13: 'LED del botón' }, sim: { ms: 5000, eventos: [[1150, 2, 0], [1400, 2, 1], [2700, 2, 0], [3300, 2, 1]] }, usa: [[/\bmillis\b/, 'Usa millis para medir el tiempo.']], ini: cc`
unsigned long anterior = 0;
bool encendido = false;

void setup() {
  pinMode(8, OUTPUT);
  pinMode(13, OUTPUT);
  pinMode(2, INPUT_PULLUP);
}

void loop() {
  delay(500);
  encendido = !encendido;
  digitalWrite(8, encendido);
  digitalWrite(13, !digitalRead(2));
}`, sol: cc`
unsigned long anterior = 0;
bool encendido = false;

void setup() {
  pinMode(8, OUTPUT);
  pinMode(13, OUTPUT);
  pinMode(2, INPUT_PULLUP);
}

void loop() {
  if (millis() - anterior >= 500) {
    anterior = millis();
    encendido = !encendido;
    digitalWrite(8, encendido);
  }
  digitalWrite(13, !digitalRead(2));
}`, pista: 'Quita delay. Encierra el cambio del LED 8 en if (millis() - anterior >= 500) { anterior = millis(); ... }', e: 'Ahora la placa revisa el botón miles de veces por segundo.' }])],
    ['Reto final', 'Luz propia', 'Cinco preguntas del subtema.', 'Haz las cuentas de tiempo.', cuestionario([
      ['¿Qué pata del LED va hacia GND?', 'La corta', 'La larga', 'Cualquiera', 'Ninguna', 'La corta es el cátodo.'],
      ['¿Qué hace la placa durante delay(5000)?', 'Solo espera', 'Lee todos los botones', 'Se apaga', 'Repite setup', 'No atiende nada más en esos cinco segundos.'],
      [['¿Cuánto tarda este ciclo?', 'for (int b = 0; b < 100; b += 10) {\n  analogWrite(9, b);\n  delay(20);\n}'], '200 ms', '20 ms', '2000 ms', '100 ms', 'Son 10 vueltas de 20 ms.'],
      ['¿Qué tipo de variable guarda el valor de millis()?', 'unsigned long', 'int', 'byte', 'char', 'Un int se desborda a los 32 segundos.'],
      ['analogWrite(9, 128) produce', 'Cerca de la mitad de la potencia', 'Brillo máximo', 'LED apagado', 'Un error', '128 es la mitad de 255.']])]] });
})();
