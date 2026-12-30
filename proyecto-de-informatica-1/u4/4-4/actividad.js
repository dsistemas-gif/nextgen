(() => {
const { actividad, cuestionario, programa, cc } = DIN;
actividad({ id: '4.4', unidad: 'Unidad IV. Primeros pasos en Arduino', tema: 'Interrupciones en Arduino y sus efectos', titulo: '¡Alto, interrupción!',
  intro: 'Un paro no puede esperar su turno. Predice qué hace la placa cuando la interrumpen y corrige tres programas que reaccionan tarde o mal.',
  logro: 'Programas interrupciones breves y prevés sus efectos.',
  niveles: [
    ['¿Qué va a pasar?', 'Pronosticador', 'Seis predicciones.', 'Imagina la línea del tiempo antes de contestar.', cuestionario([
      [['El botón se presiona en el milisegundo 1000. ¿Cuándo enciende el LED?', 'void loop() {\n  if (digitalRead(2) == LOW)\n    digitalWrite(13, HIGH);\n  delay(3000);\n}'], 'Hasta el 3000, si sigue presionado', 'En el 1000', 'En el 1001', 'Nunca', 'loop vuelve a revisar cuando termina la espera.'],
      [['El mismo botón, ahora con interrupción. ¿Cuándo enciende?', 'void avisar() { digitalWrite(13, HIGH); }\n// en setup:\nattachInterrupt(digitalPinToInterrupt(2), avisar, FALLING);'], 'Casi al instante', 'Al terminar delay', 'En el 3000', 'Nunca', 'La ISR no espera a que loop llegue.'],
      ['El botón usa INPUT_PULLUP. ¿Qué modo detecta el momento de soltarlo?', 'RISING', 'FALLING', 'LOW', 'Ninguno', 'Al soltar, la señal sube de LOW a HIGH.'],
      ['Una ISR contiene delay(1000). ¿Qué ocurre?', 'delay no funciona ahí y el programa puede bloquearse', 'Espera un segundo exacto', 'Se salta el botón', 'Nada, es buena práctica', 'La cuenta de milisegundos no avanza dentro de la ISR.'],
      ['Se presiona una vez y el contador sube de 5 a 9. ¿Por qué?', 'El contacto rebotó', 'La placa es muy lenta', 'Falta corriente', 'El pin es analógico', 'La vibración del botón produce varios flancos.'],
      ['Al terminar la ISR, ¿dónde sigue el programa?', 'En el punto exacto donde estaba', 'Al inicio de loop', 'En setup', 'Se detiene', 'La placa guarda su lugar, como un separador en un libro.']])],
    ['Taller de urgencias', 'Respuesta inmediata', 'Corrige tres programas.', 'El botón está en el pin 2 y al presionar entrega LOW.', programa([
      { t: 'El paro que llega tarde', guia: 'El motor (pin 13) debe apagarse en cuanto se presione el botón, aunque loop esté esperando. Agrega attachInterrupt en setup.', nom: { 13: 'Motor' }, sim: { ms: 5000, eventos: [[1300, 2, 0], [1450, 2, 1]] }, usa: [[/\battachInterrupt\b/, 'Usa attachInterrupt en setup.']], ini: cc`
void detener() {
  digitalWrite(13, LOW);
}

void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  digitalWrite(13, HIGH);
}

void loop() {
  delay(3000);
}`, sol: cc`
void detener() {
  digitalWrite(13, LOW);
}

void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(13, OUTPUT);
  digitalWrite(13, HIGH);
  attachInterrupt(digitalPinToInterrupt(2), detener, FALLING);
}

void loop() {
  delay(3000);
}`, pista: 'attachInterrupt(digitalPinToInterrupt(2), detener, FALLING); sin paréntesis después de detener.', e: 'El aviso llega aunque loop esté en una espera.' },
      { t: 'Contador en el momento equivocado', guia: 'Cada vez que se presione el botón, la cuenta sube uno. El programa muestra la cuenta cada segundo. Corrige el pin de la interrupción y la variable compartida.', sim: { ms: 5500, eventos: [[400, 2, 0], [600, 2, 1], [1400, 2, 0], [1700, 2, 1], [2300, 2, 0], [2500, 2, 1], [2700, 2, 0], [2800, 2, 1]] }, usa: [[/\bvolatile\b/, 'Falta volatile en la variable que cambia dentro de la interrupción.']], ini: cc`
int cuenta = 0;

void sumar() {
  cuenta++;
}

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(3), sumar, FALLING);
}

void loop() {
  delay(1000);
  Serial.println(cuenta);
}`, sol: cc`
volatile int cuenta = 0;

void sumar() {
  cuenta++;
}

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(2), sumar, FALLING);
}

void loop() {
  delay(1000);
  Serial.println(cuenta);
}`, pista: 'El botón está en el pin 2. Escribe volatile int cuenta = 0;', e: 'La cuenta sube aunque loop pase casi todo el tiempo esperando.' },
      { t: 'Botón con rebotes', guia: 'Cada pulsación produce varios flancos. Cuenta solo si pasaron más de 200 ms desde la última. Son tres pulsaciones reales.', sim: { ms: 4500, eventos: [[500, 2, 0], [503, 2, 1], [506, 2, 0], [700, 2, 1], [1500, 2, 0], [1504, 2, 1], [1507, 2, 0], [1510, 2, 1], [1513, 2, 0], [1800, 2, 1], [2600, 2, 0], [2602, 2, 1], [2605, 2, 0], [2900, 2, 1]] }, ini: cc`
volatile int cuenta = 0;
volatile unsigned long ultima = 0;

void sumar() {
  cuenta++;
}

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(2), sumar, FALLING);
}

void loop() {
  delay(1000);
  Serial.println(cuenta);
}`, sol: cc`
volatile int cuenta = 0;
volatile unsigned long ultima = 0;

void sumar() {
  unsigned long ahora = millis();
  if (ahora - ultima > 200) {
    cuenta++;
    ultima = ahora;
  }
}

void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(2), sumar, FALLING);
}

void loop() {
  delay(1000);
  Serial.println(cuenta);
}`, pista: 'Dentro de sumar guarda la hora con millis(), compárala con ultima y actualiza ultima solo cuando cuentes.', e: 'Los flancos que llegan pocos milisegundos después se ignoran.' }])],
    ['Reto final', 'Guardia de turno', 'Cinco preguntas del subtema.', 'Una ISR avisa. loop trabaja.', cuestionario([
      ['¿Qué pines de la Uno R3 aceptan interrupciones externas?', '2 y 3', '0 y 1', '9 y 10', 'A4 y A5', 'Son las interrupciones 0 y 1 del chip.'],
      [['¿Qué va mal?', 'attachInterrupt(digitalPinToInterrupt(2), detener(), FALLING);'], 'detener lleva paréntesis', 'FALLING no existe', 'El pin 2 no sirve', 'Falta un delay', 'Se da el nombre de la función, no se llama.'],
      ['¿Qué debe hacer una buena ISR?', 'Guardar un aviso y terminar', 'Imprimir la lista completa', 'Esperar un segundo', 'Mover un servo de 0 a 180', 'Mientras corre, todo lo demás espera.'],
      ['¿Para qué sirve volatile?', 'Para leer siempre el valor actual', 'Para borrar la variable', 'Para ahorrar corriente', 'Para hacerla constante', 'La variable puede cambiar en cualquier momento.'],
      ['Un paro de emergencia real debe', 'Cortar la energía por un camino independiente', 'Depender solo de una ISR', 'Usar delay', 'Conectarse a A0', 'Si el programa falla, el paro debe seguir funcionando.']])]] });
})();
