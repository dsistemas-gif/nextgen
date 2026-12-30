(() => {
const { actividad, cuestionario, programa, cc } = DIN;
actividad({ id: '5.2', unidad: 'Unidad V. Programar en Arduino', tema: 'Declaración de variables', titulo: 'Cajas con nombre',
  intro: 'Una variable es una caja con etiqueta. Sigue lo que guarda, descubre por qué se vacía y haz que un botón recuerde.',
  logro: 'Declaras variables, sigues su valor y eliges su alcance.',
  niveles: [
    ['¿Qué hay en la caja?', 'Buen rastreador', 'Seis programas cortos.', 'Anota en papel el valor después de cada línea.', cuestionario([
      [['¿Cuánto vale a al final?', 'int a = 4;\na = a + 3;\na = a * 2;'], '14', '10', '7', '8', '4 + 3 = 7 y 7 × 2 = 14.'],
      [['¿Cuánto vale b al final?', 'int a = 5;\nint b = a;\na = 9;'], '5', '9', '14', '0', 'b recibió una copia. Cambiar a no la afecta.'],
      [['¿Cuánto valen x y y al final?', 'int x = 1, y = 2;\nint z = x;\nx = y;\ny = z;'], 'x vale 2, y vale 1', 'x vale 1, y vale 2', 'Los dos valen 2', 'Los dos valen 1', 'z guarda el valor para poder intercambiarlos.'],
      [['¿Qué muestra en la tercera vuelta de loop?', 'void loop() {\n  static int n = 10;\n  n--;\n  Serial.println(n);\n}'], '7', '9', '10', '8', 'static conserva el valor: 9, 8, 7.'],
      [['¿Qué muestra en la tercera vuelta de loop?', 'void loop() {\n  int n = 10;\n  n--;\n  Serial.println(n);\n}'], '9', '7', '10', '8', 'La variable local nace de nuevo en cada vuelta.'],
      [['¿Qué ocurre al compilar?', 'const int LIMITE = 30;\nvoid loop() {\n  LIMITE = 40;\n}'], 'Da error', 'LIMITE vale 40', 'LIMITE vale 70', 'Avisa y continúa', 'Una constante no se puede modificar.']])],
    ['Programas que olvidan', 'Memoria firme', 'Corrige tres programas.', 'El botón va en el pin 2 con INPUT_PULLUP.', programa([
      { t: 'Interruptor con memoria', guia: 'Una pulsación enciende el LED 13 y la siguiente lo apaga. El programa olvida cómo estaba el botón antes.', sim: { ms: 5000, eventos: [[500, 2, 0], [900, 2, 1], [1800, 2, 0], [2300, 2, 1], [3500, 2, 0], [3700, 2, 1]] }, ini: cc`
bool luz = false;
int antes = HIGH;

void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(13, OUTPUT);
}

void loop() {
  int ahora = digitalRead(2);
  if (antes == HIGH && ahora == LOW) luz = !luz;
  digitalWrite(13, luz);
  delay(20);
}`, sol: cc`
bool luz = false;
int antes = HIGH;

void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(13, OUTPUT);
}

void loop() {
  int ahora = digitalRead(2);
  if (antes == HIGH && ahora == LOW) luz = !luz;
  digitalWrite(13, luz);
  antes = ahora;
  delay(20);
}`, pista: 'Antes del delay guarda la lectura: antes = ahora;', e: 'El programa actúa solo en el cambio, porque recuerda la lectura anterior.' },
      { t: 'Torniquete de cinco personas', guia: 'Cada segundo entra una persona. El LED rojo del pin 13 debe encender al llegar a 5, no antes. Hay un signo mal puesto.', nom: { 13: 'Rojo' }, sim: { ms: 7500 }, ini: cc`
int personas = 0;

void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  delay(1000);
  personas++;
  if (personas = 5) digitalWrite(13, HIGH);
  else digitalWrite(13, LOW);
}`, sol: cc`
int personas = 0;

void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  delay(1000);
  personas++;
  if (personas >= 5) digitalWrite(13, HIGH);
  else digitalWrite(13, LOW);
}`, pista: 'Un solo signo = guarda. Para comparar «5 o más» usa >=.', e: 'Con >= el límite se respeta aunque la cuenta siga subiendo.' },
      { t: 'De 0 a 9 y otra vez', guia: 'Muestra 0, 1, 2 hasta 9 y vuelve a 0, un número cada 200 ms. Usa la constante MAXIMO.', sim: { ms: 3500 }, ini: cc`
const int MAXIMO = 9;
int cuenta = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(cuenta);
  cuenta = cuenta + 1;
  delay(200);
}`, sol: cc`
const int MAXIMO = 9;
int cuenta = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(cuenta);
  cuenta = cuenta + 1;
  if (cuenta > MAXIMO) cuenta = 0;
  delay(200);
}`, pista: 'Después de sumar, si cuenta es mayor que MAXIMO, guarda un 0.', e: 'Si mañana el límite es 20, solo cambias la constante.' }])],
    ['Reto final', 'Etiquetas claras', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué nombre es válido y claro?', 'nivelTanque', '2nivel', 'nivel tanque', 'int', 'Sin espacios, sin empezar con número y sin palabras reservadas.'],
      ['¿Qué hace el signo = en a = 7?', 'Guarda 7 en a', 'Pregunta si a vale 7', 'Suma 7', 'Compara a con 7', 'Para comparar se usa ==.'],
      ['Tres funciones usan la misma cuenta. ¿Dónde se declara?', 'Fuera de las funciones', 'Dentro de loop', 'En cada función', 'En un comentario', 'Así todas ven la misma variable.'],
      ['¿Qué ventaja da const?', 'Evita cambios por error', 'Hace parpadear el LED', 'Aumenta el voltaje', 'Permite acentos', 'Si algo intenta modificarla, el programa no compila.'],
      ['¿Qué hace static en una variable local?', 'Conserva su valor entre llamadas', 'La vuelve global', 'La borra', 'La convierte en texto', 'Solo se ve en su función, pero recuerda.']])]] });
})();
