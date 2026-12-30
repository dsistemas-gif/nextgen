(() => {
const { actividad, cuestionario, programa, cc } = DIN;
actividad({ id: '3.3', unidad: 'Unidad III. Hardware y componentes', tema: 'Servomotores', titulo: 'Ángulo exacto',
  intro: 'Un servo obedece grados, no vueltas. Haz los cálculos y mueve uno en la placa simulada.',
  logro: 'Calculas ángulos y controlas un servomotor con la biblioteca Servo.',
  niveles: [
    ['Cuentas de ángulo', 'Buen pulso', 'Resuelve cinco cálculos.', 'map convierte una escala en otra.', cuestionario([
      ['¿Cuánto da map(512, 0, 1024, 0, 180)?', '90', '45', '180', '512', '512 es la mitad de 1024.'],
      ['Un pulso de 1.5 ms coloca el servo cerca de', '90°', '0°', '180°', '15°', 'Es el centro del recorrido.'],
      ['¿Cuánto da map(25, 0, 50, 0, 180)?', '90', '25', '50', '180', '25 es la mitad de 50.'],
      ['Levantar 300 g a 5 cm exige', '1.5 kg·cm', '15 kg·cm', '60 kg·cm', '0.06 kg·cm', '0.3 × 5 = 1.5.'],
      ['El trabajo exige 1.5 kg·cm. ¿Qué servo eliges?', 'Uno de 3 kg·cm', 'Uno de 1.5 kg·cm', 'Uno de 1 kg·cm', 'Cualquiera', 'Conviene al menos el doble.']])],
    ['Servo en marcha', 'Piloto de servos', 'Tres programas.', 'El servo está en el pin 9.', programa([
      { t: 'Barrera de estacionamiento', guia: 'La barrera debe estar abajo, en 0 grados, un segundo y arriba, en 90 grados, dos segundos. Falta asociar el pin y corregir un ángulo.', sim: { ms: 6000 }, ini: cc`
#include <Servo.h>
Servo barrera;

void setup() {
}

void loop() {
  barrera.write(0);
  delay(1000);
  barrera.write(45);
  delay(2000);
}`, sol: cc`
#include <Servo.h>
Servo barrera;

void setup() {
  barrera.attach(9);
}

void loop() {
  barrera.write(0);
  delay(1000);
  barrera.write(90);
  delay(2000);
}`, pista: 'En setup escribe barrera.attach(9); y cambia 45 por 90.', e: 'attach asocia el servo con su pin y write le pide un ángulo.' },
      { t: 'La perilla manda', guia: 'La perilla en A0 entrega de 0 a 1023. Convierte la lectura en un ángulo de 0 a 180 con map.', sim: { ms: 4000, pines: { 14: 0 }, eventos: [[1000, 14, 512], [2000, 14, 1023], [3000, 14, 256]] }, ini: cc`
#include <Servo.h>
Servo aguja;

void setup() {
  aguja.attach(9);
}

void loop() {
  int lectura = analogRead(A0);
  int angulo = lectura;
  aguja.write(angulo);
  delay(15);
}`, sol: cc`
#include <Servo.h>
Servo aguja;

void setup() {
  aguja.attach(9);
}

void loop() {
  int lectura = analogRead(A0);
  int angulo = map(lectura, 0, 1023, 0, 180);
  aguja.write(angulo);
  delay(15);
}`, pista: 'map(lectura, 0, 1023, 0, 180)', e: 'Ahora media perilla son 90 grados.' },
      { t: 'Barrido suave', guia: 'El servo debe ir de 0 a 180 en pasos de 10 grados, con 100 ms entre pasos, y volver a empezar. Completa el ciclo for.', sim: { ms: 4500 }, usa: [[/\bfor\b/, 'Usa un ciclo for.']], ini: cc`
#include <Servo.h>
Servo radar;

void setup() {
  radar.attach(9);
}

void loop() {
  for (int a = 0; a <= 90; a += 30) {
    radar.write(a);
    delay(100);
  }
}`, sol: cc`
#include <Servo.h>
Servo radar;

void setup() {
  radar.attach(9);
}

void loop() {
  for (int a = 0; a <= 180; a += 10) {
    radar.write(a);
    delay(100);
  }
}`, pista: 'Cambia el límite a 180 y el paso a 10.', e: 'Con pasos pequeños el movimiento se ve continuo.' }])],
    ['Reto final', 'Precisión total', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Cómo sabe el servo dónde está?', 'Lo mide con un potenciómetro', 'Lo adivina', 'Cuenta vueltas en internet', 'Usa una cámara', 'Compara la posición real con la pedida.'],
      ['¿Qué intervalo acepta write en un servo de posición?', '0 a 180', '0 a 255', '0 a 1023', '1 a 12', 'Son grados.'],
      ['¿Cómo se alimentan tres servos?', 'Con fuente externa y tierra común', 'Con el pin 13', 'Con tres pines digitales', 'Sin energía', 'Juntos piden más corriente de la que da el USB.'],
      ['¿Qué cable del servo va a la señal?', 'Naranja o amarillo', 'Café', 'Rojo', 'Ninguno', 'El rojo es 5 V y el café, GND.'],
      ['¿Qué motor conviene para las ruedas de un carro rápido?', 'De corriente directa', 'Servo de 180 grados', 'Zumbador', 'LCD', 'Un servo de posición no da vueltas completas.']])]] });
})();
