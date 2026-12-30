(() => {
const { actividad, clasificar, cuestionario, programa, cc } = DIN;
actividad({ id: '5.4', unidad: 'Unidad V. Programar en Arduino', tema: 'Tipos de datos', titulo: '¿Cabe o se desborda?',
  intro: 'Si el dato no cabe, la placa no avisa: guarda otro número. Elige la caja correcta y repara cuentas que salen negativas.',
  logro: 'Eliges el tipo de dato adecuado y evitas desbordamientos.',
  niveles: [
    ['La caja a la medida', 'Buen almacén', 'Clasifica diez datos.', 'Elige el tipo más pequeño en el que siempre cabe en una Uno R3.', clasificar(['byte|0 a 255', 'int|−32 768 a 32 767', 'unsigned long|0 a 4 294 967 295', 'float|Con decimales', 'bool|Verdadero o falso'], [
      ['Número de pin', 0, 'Nunca pasa de 255.'], ['Lectura de analogRead', 1, 'Llega a 1023.'], ['Valor de millis()', 2, 'Crece sin parar.'], ['Temperatura de 23.7 grados', 3, 'Lleva decimales.'], ['¿La puerta está abierta?', 4, 'Solo hay dos respuestas.'], ['Brillo para analogWrite', 0, 'Va de 0 a 255.'], ['Vehículos por año, unos 3 millones', 2, 'No cabe en un int.'], ['Temperatura entera, de −20 a 300', 1, 'Tiene negativos y pasa de 255.'], ['Voltaje calculado', 3, 'Por ejemplo, 3.91.'], ['¿El sistema está armado?', 4, 'Sí o no.']])],
    ['Cuentas imposibles', 'Rescate de datos', 'Repara tres programas.', 'Cambia solo lo necesario.', programa([
      { t: 'Vehículos negativos', guia: 'El monitor debe mostrar 41000, pero muestra −24536. Cambia el tipo de la variable.', sim: { ms: 1000 }, ini: cc`
int vehiculos = 0;

void setup() {
  Serial.begin(9600);
  for (int hora = 0; hora < 20; hora++) {
    vehiculos = vehiculos + 2050;
  }
  Serial.println(vehiculos);
}

void loop() {}`, sol: cc`
unsigned long vehiculos = 0;

void setup() {
  Serial.begin(9600);
  for (int hora = 0; hora < 20; hora++) {
    vehiculos = vehiculos + 2050;
  }
  Serial.println(vehiculos);
}

void loop() {}`, pista: 'Un int llega a 32 767. Usa unsigned long o long.', e: 'unsigned int también alcanza hoy, pero se llenaría en pocas semanas de conteo.' },
      { t: 'El volt perdido', guia: 'Con la lectura 800 el voltaje es 3.91 V, pero el programa muestra 3.00. Corrige el cálculo.', sim: { ms: 1000, pines: { 14: 800 } }, ini: cc`
void setup() {
  Serial.begin(9600);
  int lectura = analogRead(A0);
  long producto = 5L * lectura;
  float volts = producto / 1023;
  Serial.println(volts);
}

void loop() {}`, sol: cc`
void setup() {
  Serial.begin(9600);
  int lectura = analogRead(A0);
  float volts = lectura * 5.0 / 1023.0;
  Serial.println(volts);
}

void loop() {}`, pista: 'Entero entre entero da entero. Escribe 5.0 y 1023.0.', e: 'Con un decimal en la cuenta, el resultado conserva los decimales.' },
      { t: 'Minutos a milisegundos', guia: 'Dos minutos son 120000 ms. El programa muestra otro número porque multiplica dos int.', sim: { ms: 1000 }, ini: cc`
void setup() {
  Serial.begin(9600);
  int minutos = 2;
  long espera = minutos * 60 * 1000;
  Serial.println(espera);
}

void loop() {}`, sol: cc`
void setup() {
  Serial.begin(9600);
  int minutos = 2;
  long espera = minutos * 60L * 1000;
  Serial.println(espera);
}

void loop() {}`, pista: 'Agrega una L a uno de los números para calcular en long: 60L.', e: 'El tipo de los operandos decide el cálculo, no el de la variable que recibe.' }])],
    ['Reto final', 'Todo cabe', 'Cinco preguntas del subtema.', 'Haz la cuenta antes de contestar.', cuestionario([
      ['En una Uno R3, un int vale 32767 y le sumas 1. ¿Qué guarda?', '−32768', '32768', '0', 'Un error', 'El valor da la vuelta.'],
      ['Un byte vale 200 y le sumas 100. ¿Qué guarda?', '44', '300', '255', '100', '300 − 256 = 44.'],
      ['¿Cuánto vale 15 / 4?', '3', '3.75', '4', '0', 'Entero entre entero da entero.'],
      ['¿Cómo compruebas de forma segura que pasaron 1000 ms?', 'millis() - anterior >= 1000', 'millis() == 1000', 'millis() > anterior + 1000 con int', 'delay() == 1000', 'La resta con unsigned long funciona incluso cuando millis vuelve a cero.'],
      ['¿Cuántos bytes ocupa un float en la Uno?', '4', '1', '2', '16', 'Lo mismo que un long.']])]] });
})();
