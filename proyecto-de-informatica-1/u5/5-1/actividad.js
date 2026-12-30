(() => {
const { actividad, clasificar, cuestionario, programa, cc } = DIN;
actividad({ id: '5.1', unidad: 'Unidad V. Programar en Arduino', tema: 'Fundamentos: setup() y loop()', titulo: 'Una vez o para siempre',
  intro: 'Preparar o repetir: esa es la primera decisión de cada línea. Ponla en su lugar y mira qué pasa cuando está en el equivocado.',
  logro: 'Distribuyes bien tus instrucciones entre setup, loop y el espacio global.',
  niveles: [
    ['Cada línea en su lugar', 'Organizador', 'Clasifica nueve líneas.', '¿Se nombra, se prepara o se repite?', clasificar(['Antes de setup|Nombres y bibliotecas', 'En setup|Una sola vez', 'En loop|Sin parar'], [
      ['#include <Servo.h>', 0, 'Las bibliotecas van al principio.'], ['pinMode(8, OUTPUT);', 1, 'El modo del pin se define una vez.'], ['int luz = analogRead(A0);', 2, 'El sensor se lee en cada vuelta.'], ['Serial.begin(9600);', 1, 'La comunicación se inicia una vez.'], ['const int LED = 8;', 0, 'Así la conocen todas las funciones.'], ['if (luz < 400) digitalWrite(LED, HIGH);', 2, 'Hay que decidir una y otra vez.'], ['lcd.begin(16, 2);', 1, 'La pantalla se prepara al arrancar.'], ['int visitas = 0; (una cuenta que debe conservarse)', 0, 'En loop volvería a cero en cada vuelta.'], ['delay(500); entre dos parpadeos', 2, 'Marca el ritmo de la repetición.']])],
    ['Reparto de tareas', 'Buen arranque', 'Completa tres programas.', 'Pregunta en cada línea: ¿una vez o siempre?', programa([
      { t: 'La cuenta que siempre dice 1', guia: 'El programa debe mostrar 1, 2, 3 y así cada segundo. Mueve una línea.', sim: { ms: 4500 }, ini: cc`
void setup() {
  Serial.begin(9600);
}

void loop() {
  int vuelta = 0;
  vuelta++;
  Serial.println(vuelta);
  delay(1000);
}`, sol: cc`
int vuelta = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  vuelta++;
  Serial.println(vuelta);
  delay(1000);
}`, pista: 'Escribe int vuelta = 0; antes de setup y quítala de loop.', e: 'Una variable global se crea una vez y conserva su valor.' },
      { t: 'Saludo repetido', guia: 'El texto «Sistema listo» debe aparecer una sola vez. El LED 13 parpadea cada medio segundo para siempre.', sim: { ms: 4000 }, ini: cc`
void setup() {
  Serial.begin(9600);
  pinMode(13, OUTPUT);
}

void loop() {
  Serial.println("Sistema listo");
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}`, sol: cc`
void setup() {
  Serial.begin(9600);
  pinMode(13, OUTPUT);
  Serial.println("Sistema listo");
}

void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}`, pista: 'Mueve el saludo al final de setup.', e: 'Lo que ocurre una vez va en setup.' },
      { t: 'Revisión de arranque', guia: 'Al encender, los LED 8, 9 y 10 se prenden uno tras otro, medio segundo cada uno. Después el 9 parpadea cada 300 ms. Falta el 10 en la revisión.', sim: { ms: 5000 }, ini: cc`
void probar(int pin) {
  digitalWrite(pin, HIGH);
  delay(500);
  digitalWrite(pin, LOW);
}

void setup() {
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
  probar(8);
  probar(9);
}

void loop() {
  digitalWrite(9, HIGH);
  delay(300);
  digitalWrite(9, LOW);
  delay(300);
}`, sol: cc`
void probar(int pin) {
  digitalWrite(pin, HIGH);
  delay(500);
  digitalWrite(pin, LOW);
}

void setup() {
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
  probar(8);
  probar(9);
  probar(10);
}

void loop() {
  digitalWrite(9, HIGH);
  delay(300);
  digitalWrite(9, LOW);
  delay(300);
}`, pista: 'La función probar ya existe. Llámala una vez más en setup.', e: 'Una función propia evita repetir tres líneas para cada LED.' }])],
    ['Reto final', 'Ciclo dominado', 'Cinco preguntas del subtema.', 'Sigue la flecha: loop siempre vuelve a loop.', cuestionario([
      ['La placa lleva dos horas encendida. ¿Cuántas veces corrió setup?', 'Una', 'Dos', 'Miles', 'Ninguna', 'Solo vuelve a correr al reiniciar.'],
      ['¿Qué pasa si borras loop?', 'El programa no compila', 'setup se repite', 'La placa se apaga', 'Nada', 'Las dos funciones son obligatorias.'],
      [['¿Cuántas vueltas da en cinco segundos?', 'void loop() {\n  digitalWrite(13, HIGH);\n  delay(125);\n  digitalWrite(13, LOW);\n  delay(125);\n}'], '20', '40', '5', '10', 'Cada vuelta dura 250 ms y 5000 ÷ 250 = 20.'],
      ['¿Qué significa void antes de setup?', 'Que no devuelve un valor', 'Que está vacía', 'Que se repite', 'Que es opcional', 'Hace su trabajo y no entrega un resultado.'],
      ['Presionas RESET. ¿Qué ocurre?', 'Corre setup y después loop', 'Solo sigue loop', 'Se borra el programa', 'Se borra el IDE', 'Las variables también regresan a su valor inicial.']])]] });
})();
