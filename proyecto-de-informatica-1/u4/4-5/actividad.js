(() => {
const { actividad, cuestionario, programa, cc } = DIN;
actividad({ id: '4.5', unidad: 'Unidad IV. Primeros pasos en Arduino', tema: 'Prácticas', titulo: 'Estación de prácticas',
  intro: 'Sensores, luces, sonido y órdenes en la misma mesa. Completa cuatro sistemas reales y pruébalos en la placa simulada.',
  logro: 'Construyes sistemas que leen, deciden y responden, y los pruebas por partes.',
  niveles: [
    ['Sistemas que sienten', 'Constructor de alarmas', 'Dos programas con sensores.', 'La entrada cambia sola durante la simulación. Observa las gráficas.', programa([
      { t: 'Luz automática sin parpadeo', guia: 'Enciende el LED del pin 9 cuando la lectura de A0 baje de 400 y apágalo cuando suba de 500. Entre 400 y 500 se queda como estaba. Hoy usa un solo umbral.', nom: { 9: 'Foco' }, sim: { ms: 6000, pines: { 14: 700 }, eventos: [[1000, 14, 440], [2000, 14, 380], [3000, 14, 460], [4000, 14, 430], [5000, 14, 600]] }, ini: cc`
const int LED = 9;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  int luz = analogRead(A0);
  if (luz < 450) digitalWrite(LED, HIGH);
  else digitalWrite(LED, LOW);
  delay(50);
}`, sol: cc`
const int LED = 9;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  int luz = analogRead(A0);
  if (luz < 400) digitalWrite(LED, HIGH);
  if (luz > 500) digitalWrite(LED, LOW);
  delay(50);
}`, pista: 'Usa dos if separados, sin else: uno para menor que 400 y otro para mayor que 500.', e: 'Con dos umbrales el foco no duda cuando la luz está cerca del límite.' },
      { t: 'Alarma por distancia', guia: 'El zumbador del pin 8 debe sonar a 1000 Hz si hay algo a menos de 20 cm y callar si no. Se prueba con objetos a 50, 12 y 20 cm.', casos: [{ ms: 2500, cm: 50 }, { ms: 2500, cm: 12 }, { ms: 2500, cm: 20 }], ini: cc`
const int TRIG = 7, ECHO = 6;

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(8, OUTPUT);
}

long medirCm() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH);
}

void loop() {
  long cm = medirCm();
  if (cm > 0 && cm < 20) tone(8, 1000);
  else noTone(8);
  delay(200);
}`, sol: cc`
const int TRIG = 7, ECHO = 6;

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(8, OUTPUT);
}

long medirCm() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void loop() {
  long cm = medirCm();
  if (cm > 0 && cm < 20) tone(8, 1000);
  else noTone(8);
  delay(200);
}`, pista: 'pulseIn devuelve microsegundos. ¿Entre cuánto se divide para tener centímetros?', e: 'El eco tarda unos 58 microsegundos por centímetro, contando ida y vuelta.' }])],
    ['Sistemas que obedecen', 'Operador remoto', 'Dos programas con órdenes.', 'Las órdenes llegan por el puerto serie, desde la computadora o por Bluetooth.', programa([
      { t: 'Órdenes 1 y 0', guia: 'Con 1 se enciende el LED 13 y responde «Luz encendida». Con 0 se apaga y responde «Luz apagada». Falta la segunda orden y hay un error en la comparación.', sim: { ms: 5000, eventos: [[1000, 'serie', '1'], [2500, 'serie', '0'], [3500, 'serie', '1']] }, ini: cc`
void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    char orden = Serial.read();
    if (orden == 1) {
      digitalWrite(13, HIGH);
      Serial.println("Luz encendida");
    }
  }
}`, sol: cc`
void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    char orden = Serial.read();
    if (orden == '1') {
      digitalWrite(13, HIGH);
      Serial.println("Luz encendida");
    }
    if (orden == '0') {
      digitalWrite(13, LOW);
      Serial.println("Luz apagada");
    }
  }
}`, pista: "Llega el carácter '1', no el número 1. Copia el bloque y adáptalo para '0'.", e: 'Este mismo programa funciona con un módulo Bluetooth en los pines 0 y 1.' },
      { t: 'Portón a control remoto', guia: 'Con la letra a el servo del pin 9 va a 90 grados y con c vuelve a 0. Cualquier otra letra responde «Orden desconocida». Completa las decisiones.', sim: { ms: 5000, eventos: [[800, 'serie', 'a'], [2000, 'serie', 'x'], [3200, 'serie', 'c']] }, ini: cc`
#include <Servo.h>
Servo porton;

void setup() {
  Serial.begin(9600);
  porton.attach(9);
  porton.write(0);
}

void loop() {
  if (Serial.available() > 0) {
    char orden = Serial.read();
    if (orden == 'a') porton.write(90);
  }
}`, sol: cc`
#include <Servo.h>
Servo porton;

void setup() {
  Serial.begin(9600);
  porton.attach(9);
  porton.write(0);
}

void loop() {
  if (Serial.available() > 0) {
    char orden = Serial.read();
    if (orden == 'a') porton.write(90);
    else if (orden == 'c') porton.write(0);
    else Serial.println("Orden desconocida");
  }
}`, pista: 'Agrega else if para la letra c y un else final con Serial.println.', e: 'Validar cada orden evita que un mensaje inesperado mueva el portón.' }])],
    ['Reto final', 'Integrador', 'Cinco preguntas del subtema.', 'Cada parte se prueba sola antes de unirla.', cuestionario([
      ['El eco tarda 580 microsegundos. ¿A qué distancia está el objeto?', '10 cm', '58 cm', '5.8 cm', '580 cm', '580 ÷ 58 = 10.'],
      ['¿Qué problema evitan dos umbrales?', 'Cambios repetidos cerca del límite', 'El consumo de memoria', 'La ley de Ohm', 'Los errores de sintaxis', 'Esa separación se llama histéresis.'],
      ['¿Por qué se pone un divisor en la entrada del HC-05?', 'Trabaja a 3.3 V y la Uno entrega 5 V', 'Para que suene', 'Para subir el voltaje', 'Para ahorrar cables', 'Con 1 kΩ y 2 kΩ se obtienen 3.3 V.'],
      ['No puedes cargar el sketch con el Bluetooth en los pines 0 y 1. ¿Qué haces?', 'Desconectarlo mientras cargas', 'Cambiar de computadora', 'Borrar setup', 'Usar otro color de cable', 'Ese módulo ocupa la misma comunicación serie.'],
      ['Todo el sistema armado falla. ¿Por dónde empiezas?', 'Probar cada parte sola', 'Comprar otra placa', 'Reescribir todo', 'Subir el voltaje', 'Así se reduce el espacio de búsqueda.']])]] });
})();
