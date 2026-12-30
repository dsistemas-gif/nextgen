(() => {
const { actividad, cuestionario, ordenar, programa, cc } = DIN;
actividad({ id: '1.3', unidad: 'Unidad I. Introducción a Arduino', tema: 'Sintaxis e IDE', titulo: 'Mi primer sketch',
  intro: 'Tu teléfono tiene una placa simulada. Ordena un programa, corrige otros y súbelos para verlos funcionar.',
  logro: 'Reconoces las partes de un sketch y corriges sus errores básicos.',
  niveles: [
    ['Arma el rompecabezas', 'Arquitecto', 'Ordena dos secuencias.', 'Elige siempre lo que va después.', ordenar([
      ['Un sketch que hace parpadear el LED', 'Archivo vacío', 'Programa completo', 'Primero se nombra, después se prepara y al final se repite.', [['const int LED = 13;', 'La constante va antes de las funciones.'], ['void setup() { pinMode(LED, OUTPUT); }', 'La configuración corre una vez.'], ['void loop() {', 'Aquí empieza lo que se repite.'], ['digitalWrite(LED, HIGH); delay(500);', 'Enciende y espera.'], ['digitalWrite(LED, LOW); delay(500);', 'Apaga y espera.'], ['} al final', 'Cierra loop.']]],
      ['Del texto a la placa', 'Programa escrito', 'LED parpadeando', 'Nada se carga si no compila.', [['Verificar', 'Busca errores de escritura.'], ['Compilar', 'Traduce a instrucciones del chip.'], ['Subir por USB', 'Envía el resultado.'], ['Guardar en memoria flash', 'Se conserva sin energía.']]]])],
    ['Placa simulada', 'Primer parpadeo', 'Corrige tres sketches.', 'Edita el programa y pulsa Subir a la placa.', programa([
      { t: 'Falta un signo', guia: 'El LED del pin 13 debe quedar encendido. El programa no compila. Lee el mensaje y corrige.', ini: cc`
void setup() {
  pinMode(13, OUTPUT)
}

void loop() {
  digitalWrite(13, HIGH);
}`, sol: cc`
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
}`, pista: 'Cada instrucción termina con punto y coma.', e: 'Con el punto y coma, el programa compila y el LED enciende.' },
      { t: 'Mayúsculas que importan', guia: 'El LED debe encender medio segundo y apagarse medio segundo. Hay dos nombres mal escritos.', ini: cc`
void setup() {
  pinmode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalwrite(13, LOW);
  delay(500);
}`, sol: cc`
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}`, pista: 'pinMode lleva M mayúscula y digitalWrite lleva W mayúscula.', e: 'Para el compilador, una letra distinta es otro nombre.' },
      { t: 'Cambia el ritmo', guia: 'El LED debe estar un segundo encendido y dos apagado.', sim: { ms: 7000 }, ini: cc`
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}`, sol: cc`
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(1000);
  digitalWrite(13, LOW);
  delay(2000);
}`, pista: 'delay recibe milisegundos. Un segundo son 1000.', e: 'El primer delay dura mientras está encendido y el segundo mientras está apagado.' }])],
    ['Reto final', 'Sketch aprobado', 'Cinco preguntas del subtema.', 'Repasa programa y entorno.', cuestionario([
      ['¿Qué función se repite sin parar?', 'loop', 'setup', 'pinMode', 'main', 'setup corre una sola vez.'],
      ['¿Qué hace Verificar?', 'Revisa y compila sin cargar', 'Carga el programa', 'Borra la placa', 'Mide el voltaje', 'Para cargarlo se usa Subir.'],
      ['¿Dónde ves los mensajes que envía la placa?', 'En el monitor serie', 'En el editor', 'En el gestor de placas', 'En el botón Subir', 'El monitor muestra lo que manda Serial.print.'],
      ['El error dice: expected \';\' before \'delay\'. ¿Dónde miras?', 'En la línea anterior a delay', 'En la última línea', 'En setup', 'En el cable', 'Falta el punto y coma de la instrucción previa.'],
      ['Desconectas la placa y la vuelves a conectar. ¿Qué pasa con el programa?', 'Sigue ahí y arranca de nuevo', 'Se borra', 'Pide contraseña', 'Hay que compilarlo otra vez', 'La memoria flash conserva el programa.']])]] });
})();
