(() => {
const { actividad, cuestionario, ordenar, programa } = DIN;
actividad({ id: '1.3', unidad: 'Unidad I. Fundamentos de la programación', tema: 'Proceso de desarrollo', titulo: 'De la idea al programa',
  intro: 'Recorre el camino completo y corrige programas que se compilan aquí mismo.',
  logro: 'Conoces las etapas del desarrollo y sabes leer un mensaje de error.',
  niveles: [
    ['El camino', 'Ingeniería', 'Ordena el proceso.', '¿Qué va primero?', ordenar([
      ['Construir un programa', 'Alguien tiene un problema.', 'El programa funciona.', 'Primero se entiende, luego se planea y al final se comprueba.', [['Analizar qué se pide', 'Entradas, proceso y salidas.'], ['Diseñar el algoritmo', 'Pseudocódigo o diagrama.'], ['Escribir el código', 'Se traduce el diseño a C.'], ['Compilar', 'Se genera el ejecutable.'], ['Probar con casos conocidos', 'Si falla, se regresa.']]]])],
    ['Compila o no compila', 'Cazador de errores', 'Corrige dos programas.', 'Pulsa Ejecutar, lee el mensaje y corrige. Es lo mismo que harás en tu computadora.', programa([
      { t: 'Le falta algo', guia: 'Debe mostrar «Hola, INSUCO». Tiene un error de sintaxis.', ini: 'printf("Hola, INSUCO\\n")', sol: 'printf("Hola, INSUCO\\n");', pista: 'Toda instrucción termina con un signo pequeño.', e: 'Faltaba el punto y coma. El error más famoso de C.' },
      { t: 'Dos errores', guia: 'Debe mostrar dos renglones: «Uno» y «Dos».', ini: 'print("Uno\\n");\nprintf("Dos\\n);', sol: 'printf("Uno\\n");\nprintf("Dos\\n");', pista: 'Revisa el nombre de la función y las comillas.', e: 'El compilador muestra un error a la vez. Se corrige el primero y se vuelve a compilar.' }])],
    ['Reto final', 'Depuración', 'Cinco preguntas del subtema.', 'Piensa cuándo aparece cada error.', cuestionario([
      ['Falta una llave de cierre. ¿Qué clase de error es?', 'Compilación', 'Ejecución', 'Lógica', 'Ninguna', 'El compilador no puede traducir el programa.'],
      ['El programa divide un entero entre cero y se cierra. ¿Qué clase es?', 'Ejecución', 'Compilación', 'Lógica', 'Diseño', 'Compiló bien y falló al correr.'],
      ['El promedio de 8 y 10 sale 13. ¿Qué clase es?', 'Lógica', 'Compilación', 'Ejecución', 'Ninguna', 'Se calculó 8 + 10 / 2 sin paréntesis. El compilador no puede saberlo.'],
      ['¿Dónde empieza a ejecutarse un programa en C?', 'En main', 'En la primera línea del archivo', 'En #include', 'En printf', 'main es el punto de entrada.'],
      ['El compilador muestra 12 errores. ¿Qué conviene?', 'Corregir el primero y volver a compilar', 'Corregir el último', 'Borrar todo', 'Ignorarlos', 'Muchos son consecuencia del primero.']])]] });
})();
