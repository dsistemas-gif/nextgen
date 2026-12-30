(() => {
const { actividad, clasificar, cuestionario, programa, cc } = DIN;
actividad({ id: '5.5', unidad: 'Unidad V. Programar en Arduino', tema: 'Operadores', titulo: 'Calculadora de señales',
  intro: 'Una regla en español cabe en una línea de código, si los operadores están en orden. Evalúa, corrige y prueba.',
  logro: 'Construyes condiciones correctas con operadores aritméticos, de comparación y lógicos.',
  niveles: [
    ['¿Verdadero o falso?', 'Juez de condiciones', 'Evalúa nueve expresiones.', 'Datos: a = 7, b = 2, noche = true, puerta = false.', clasificar(['Verdadero|Resulta 1', 'Falso|Resulta 0'], [
      ['a > b && noche', 0, 'Las dos partes se cumplen.'], ['a % b == 0', 1, '7 entre 2 deja residuo 1.'], ['!puerta', 0, 'Lo contrario de falso.'], ['puerta || noche', 0, 'Basta con una.'], ['a / b == 3.5', 1, 'La división entera da 3.'], ['puerta && noche || a == 7', 0, 'La primera parte es falsa y la segunda, verdadera.'], ['a >= 7 && b > 2', 1, 'b vale 2, no es mayor que 2.'], ['a + b * 2 == 11', 0, 'Primero 2 × 2 y luego 7 + 4.'], ['!(a != b)', 1, 'a != b es verdadero y ! lo invierte.']])],
    ['Reglas en la placa', 'Lógica a prueba', 'Ajusta tres condiciones.', 'La simulación recorre varios casos. Todos deben salir bien.', programa([
      { t: 'La alarma de la joyería', guia: 'La sirena del pin 13 suena si se abre la puerta (pin 4) o la ventana (pin 5) y además el sistema está armado (pin 6). Hoy suena de día con cada cliente.', nom: { 13: 'Sirena' }, sim: { ms: 6000, pines: { 4: 0, 5: 0, 6: 0 }, eventos: [[500, 4, 1], [1200, 4, 0], [2000, 6, 1], [2600, 4, 1], [3200, 4, 0], [4000, 5, 1], [4600, 5, 0], [5000, 6, 0], [5300, 5, 1]] }, ini: cc`
void setup() {
  pinMode(4, INPUT);
  pinMode(5, INPUT);
  pinMode(6, INPUT);
  pinMode(13, OUTPUT);
}

void loop() {
  bool puerta = digitalRead(4);
  bool ventana = digitalRead(5);
  bool armado = digitalRead(6);
  digitalWrite(13, puerta || ventana && armado);
  delay(10);
}`, sol: cc`
void setup() {
  pinMode(4, INPUT);
  pinMode(5, INPUT);
  pinMode(6, INPUT);
  pinMode(13, OUTPUT);
}

void loop() {
  bool puerta = digitalRead(4);
  bool ventana = digitalRead(5);
  bool armado = digitalRead(6);
  digitalWrite(13, (puerta || ventana) && armado);
  delay(10);
}`, pista: '&& se resuelve antes que ||. Agrupa con paréntesis lo que va junto.', e: 'Los paréntesis hacen que armado se exija siempre.' },
      { t: 'Dentro del intervalo', guia: 'El LED verde del pin 8 enciende si la lectura de A0 está entre 300 y 600, incluidos los dos. Así como está, enciende siempre.', nom: { 8: 'Verde' }, sim: { ms: 6000, pines: { 14: 100 }, eventos: [[1000, 14, 300], [2000, 14, 450], [3000, 14, 601], [4000, 14, 600], [5000, 14, 299]] }, ini: cc`
void setup() {
  pinMode(8, OUTPUT);
}

void loop() {
  int x = analogRead(A0);
  if (300 <= x <= 600) digitalWrite(8, HIGH);
  else digitalWrite(8, LOW);
  delay(20);
}`, sol: cc`
void setup() {
  pinMode(8, OUTPUT);
}

void loop() {
  int x = analogRead(A0);
  if (x >= 300 && x <= 600) digitalWrite(8, HIGH);
  else digitalWrite(8, LOW);
  delay(20);
}`, pista: 'Escribe dos comparaciones completas unidas con &&.', e: 'La placa comparaba primero 300 <= x, que da 0 o 1, y ese resultado siempre es menor que 600.' },
      { t: 'Cada tercera vuelta', guia: 'El programa muestra los números del 1 al 9 y agrega «revisar» debajo de los múltiplos de 3. Falta la condición.', sim: { ms: 2500 }, usa: [[/%/, 'Usa el operador % para saber si es múltiplo de 3.']], ini: cc`
void setup() {
  Serial.begin(9600);
  for (int i = 1; i <= 9; i++) {
    Serial.println(i);
    if (i == 3) Serial.println("revisar");
  }
}

void loop() {}`, sol: cc`
void setup() {
  Serial.begin(9600);
  for (int i = 1; i <= 9; i++) {
    Serial.println(i);
    if (i % 3 == 0) Serial.println("revisar");
  }
}

void loop() {}`, pista: 'Un número es múltiplo de 3 si el residuo i % 3 es igual a 0.', e: 'El residuo sirve para actuar cada cierto número de vueltas.' }])],
    ['Reto final', 'Señal clara', 'Cinco preguntas del subtema.', 'Ante la duda, paréntesis.', cuestionario([
      ['¿Cuánto vale 23 % 7?', '2', '3', '3.28', '16', '7 × 3 = 21 y sobran 2.'],
      ['Regla: más de 28 grados y hay alguien, o modo manual.', '(temp > 28 && presencia) || manual', 'temp > 28 || presencia && manual', 'temp > (28 && presencia || manual)', '!(temp > 28) && manual', 'El modo manual basta por sí solo.'],
      [['¿Cuánto vale c?', 'int c = 5;\nc += 3;\nc--;'], '7', '8', '9', '4', '5 + 3 = 8 y luego resta uno.'],
      ['¿Cuántos casos tiene una tabla de verdad con tres condiciones?', '8', '3', '6', '9', '2 × 2 × 2 = 8.'],
      ['¿Qué operador se resuelve primero en a || b && c?', '&&', '||', 'Los dos a la vez', 'El de la izquierda', 'Equivale a a || (b && c).']])]] });
})();
