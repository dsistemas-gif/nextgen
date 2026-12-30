(() => {
const { actividad, cuestionario, programa, cc } = DIN;
actividad({ id: '5.8', unidad: 'Unidad V. Programar en Arduino', tema: 'Bibliotecas comunes: Servo y LiquidCrystal', titulo: 'Puerta inteligente',
  intro: 'Un proyecto que se mueve y habla. Escribe en una pantalla de 16 por 2 y termina con una puerta que se abre sola.',
  logro: 'Combinas Servo y LiquidCrystal en un sistema completo.',
  niveles: [
    ['Que hable la pantalla', 'Buen mensaje', 'Dos programas con LCD.', 'La pantalla tiene 16 columnas y 2 renglones. Se cuenta desde 0.', programa([
      { t: 'Bienvenida centrada', guia: 'Escribe Hola en el primer renglón y Bienvenido en el segundo, los dos centrados. Hola empieza en la columna 6 y Bienvenido, en la 3.', sim: { ms: 1500 }, ini: cc`
#include <LiquidCrystal.h>
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  lcd.begin(16, 2);
  lcd.print("Hola");
  lcd.setCursor(1, 0);
  lcd.print("Bienvenido");
}

void loop() {}`, sol: cc`
#include <LiquidCrystal.h>
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  lcd.begin(16, 2);
  lcd.setCursor(6, 0);
  lcd.print("Hola");
  lcd.setCursor(3, 1);
  lcd.print("Bienvenido");
}

void loop() {}`, pista: 'Primero va la columna y después el renglón: setCursor(6, 0) y setCursor(3, 1).', e: 'Para centrar: (16 − letras) ÷ 2.' },
      { t: 'El cero fantasma', guia: 'La lectura de A0 baja de 100 a 99 y a 7, pero quedan dígitos viejos. Cubre los restos con espacios, sin usar clear.', sim: { ms: 4000, pines: { 14: 100 }, eventos: [[1200, 14, 99], [2500, 14, 7]] }, usa: [[/^(?![^]*\bclear\b)/, 'Resuélvelo sin clear, porque hace parpadear la pantalla.']], ini: cc`
#include <LiquidCrystal.h>
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  lcd.begin(16, 2);
  lcd.print("Lectura");
}

void loop() {
  lcd.setCursor(0, 1);
  lcd.print(analogRead(A0));
  delay(300);
}`, sol: cc`
#include <LiquidCrystal.h>
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  lcd.begin(16, 2);
  lcd.print("Lectura");
}

void loop() {
  lcd.setCursor(0, 1);
  lcd.print(analogRead(A0));
  lcd.print("   ");
  delay(300);
}`, pista: 'Después del número imprime tres espacios: lcd.print("   ");', e: 'Los espacios escriben encima de los dígitos que sobran.' }])],
    ['La puerta automática', 'Portero electrónico', 'Dos programas con servo y pantalla.', 'El servo está en el pin 9 y el botón en el 7.', programa([
      { t: 'Abrir con un botón', guia: 'Al presionar, la puerta va a 90 grados y la pantalla dice Abierta en el segundo renglón. Al soltar, vuelve a 0 y dice Cerrada. Falta mover el servo.', sim: { ms: 5000, eventos: [[1000, 7, 0], [2500, 7, 1], [3500, 7, 0], [4200, 7, 1]] }, ini: cc`
#include <Servo.h>
#include <LiquidCrystal.h>
Servo puerta;
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  pinMode(7, INPUT_PULLUP);
  lcd.begin(16, 2);
  lcd.print("Bienvenido");
}

void loop() {
  lcd.setCursor(0, 1);
  if (digitalRead(7) == LOW) {
    lcd.print("Abierta");
  } else {
    lcd.print("Cerrada");
  }
  delay(50);
}`, sol: cc`
#include <Servo.h>
#include <LiquidCrystal.h>
Servo puerta;
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  pinMode(7, INPUT_PULLUP);
  puerta.attach(9);
  lcd.begin(16, 2);
  lcd.print("Bienvenido");
}

void loop() {
  lcd.setCursor(0, 1);
  if (digitalRead(7) == LOW) {
    puerta.write(90);
    lcd.print("Abierta");
  } else {
    puerta.write(0);
    lcd.print("Cerrada");
  }
  delay(50);
}`, pista: 'puerta.attach(9); en setup. En cada caso, puerta.write con su ángulo.', e: 'Dos objetos de dos bibliotecas trabajan en el mismo programa.' },
      { t: 'Se abre sola', guia: 'La puerta se abre a 90 grados si alguien está a menos de 30 cm y si no, queda en 0. La pantalla dice Pase o Espere. Se prueba con 80 y con 15 cm.', casos: [{ ms: 2500, cm: 80 }, { ms: 2500, cm: 15 }], ini: cc`
#include <Servo.h>
#include <LiquidCrystal.h>
Servo puerta;
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);
const int TRIG = 8, ECHO = 6;

long medirCm() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  puerta.attach(9);
  lcd.begin(16, 2);
}

void loop() {
  long cm = medirCm();
  lcd.setCursor(0, 0);
  puerta.write(0);
  lcd.print("Espere");
  delay(200);
}`, sol: cc`
#include <Servo.h>
#include <LiquidCrystal.h>
Servo puerta;
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);
const int TRIG = 8, ECHO = 6;

long medirCm() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  puerta.attach(9);
  lcd.begin(16, 2);
}

void loop() {
  long cm = medirCm();
  lcd.setCursor(0, 0);
  if (cm > 0 && cm < 30) {
    puerta.write(90);
    lcd.print("Pase  ");
  } else {
    puerta.write(0);
    lcd.print("Espere");
  }
  delay(200);
}`, pista: 'Usa if (cm > 0 && cm < 30) y else. Agrega dos espacios después de Pase para cubrir Espere.', e: 'Sensor, decisión, movimiento y mensaje: ya es un sistema completo.' }])],
    ['Reto final', 'Proyecto que habla', 'Cinco preguntas del subtema.', 'Es el último reto del libro.', cuestionario([
      ['¿Dónde escribe lcd.setCursor(5, 1)?', 'Columna 6 del segundo renglón', 'Renglón 5, columna 1', 'Primer renglón, columna 5', 'Fuera de la pantalla', 'Se cuenta desde cero en los dos valores.'],
      ['La pantalla enciende y solo se ven cuadros. ¿Qué ajustas primero?', 'El contraste con el potenciómetro', 'El servo', 'El puerto USB', 'La fecha', 'También revisa que begin esté en setup.'],
      ['Un LED atenuado en el pin 10 dejó de regularse al agregar un servo en una Uno R3. ¿Por qué?', 'Servo desactiva el PWM de los pines 9 y 10', 'El LED se quemó', 'Falta una resistencia', 'El servo usa mucha memoria', 'Mueve el LED al pin 6.'],
      ['¿Qué devuelve puerta.read()?', 'El último ángulo pedido', 'El ángulo medido en ese momento', 'La temperatura', 'El voltaje', 'No comprueba si el servo llegó.'],
      ['¿Qué mensaje ayuda más a quien usa el equipo?', 'Cierre la puerta', 'Error 3', 'ERR', 'Falla general', 'Dice qué hacer sin buscar un manual.']])]] });
})();
