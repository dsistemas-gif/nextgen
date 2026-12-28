(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '4.4', unidad: 'Unidad IV. Funciones y modularidad', tema: 'Funciones personalizadas', titulo: 'Tu propia herramienta',
  intro: 'Diseña funciones que otra persona pueda usar sin leer su código.',
  logro: 'Diseñas funciones claras y las pruebas con casos límite.',
  niveles: [
    ['El mejor diseño', 'Diseño limpio', 'Elige tres encabezados.', 'Busca nombre claro, datos necesarios y una sola tarea.', cuestionario([
      ['Calcular el precio con descuento', 'double aplicar_descuento(double precio, double porcentaje)', 'void f(void)', 'int descuento(int x)', 'void leer_calcular_e_imprimir(void)', 'Recibe lo necesario, devuelve el resultado y su nombre explica qué hace.'],
      ['Decir si un año es bisiesto', 'int es_bisiesto(int anio)', 'void bisiesto(void)', 'double anio(double b)', 'int bisiesto_y_mes(int a, int m)', 'Un nombre con es_ se lee bien dentro de un if.'],
      ['Mostrar el encabezado del recibo', 'void mostrar_encabezado(void)', 'int encabezado(int a, int b)', 'double mostrar(double x)', 'void e(int a)', 'Solo muestra: no recibe ni devuelve nada.']])],
    ['Casos ocultos', 'A prueba de todo', 'Programa dos funciones.', 'Escribe solo la función. Se probará con casos que no ves.', programa([
      { t: 'Bisiesto', guia: 'int es_bisiesto(int a) devuelve 1 si el año es bisiesto y 0 si no. Lo es si es múltiplo de 4 y no de 100, o si es múltiplo de 400.', ini: 'int es_bisiesto(int a)\n{\n    return a % 4 == 0;\n}', sol: 'int es_bisiesto(int a)\n{\n    return (a % 4 == 0 && a % 100 != 0) || a % 400 == 0;\n}', main: 'int main(void) { printf("%d %d %d %d\\n", es_bisiesto(2024), es_bisiesto(1900), es_bisiesto(2000), es_bisiesto(2023)); return 0; }', pista: '1900 es múltiplo de 4, pero no fue bisiesto.', e: 'Los casos especiales, 1900 y 2000, revelan una regla incompleta.' },
      { t: 'Limitar', guia: 'int limitar(int x, int min, int max) devuelve x si está dentro del rango. Si no, devuelve el límite más cercano.', ini: 'int limitar(int x, int min, int max)\n{\n\n}', sol: 'int limitar(int x, int min, int max)\n{\n    if (x < min) return min;\n    if (x > max) return max;\n    return x;\n}', main: 'int main(void) { printf("%d %d %d %d %d\\n", limitar(15, 0, 10), limitar(-2, 0, 10), limitar(7, 0, 10), limitar(0, 0, 10), limitar(10, 0, 10)); return 0; }', pista: 'Dos if con return y un return final.', e: 'Cada return sale de la función, así que no hace falta else.' }])],
    ['Reto final', 'Artesano del código', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Cuántas tareas debe hacer una función?', 'Una', 'Dos', 'Todas las posibles', 'Las que quepan en 100 líneas', 'Así se prueba y se reutiliza con facilidad.'],
      ['¿Por qué una función de cálculo no debería usar printf?', 'Para poder usar su resultado en cualquier lugar', 'Porque es lento', 'Porque no compila', 'Porque printf es de main', 'Quien la llama decide si lo muestra o lo guarda.'],
      ['¿Qué nombre es mejor?', 'calcular_iva', 'func1', 'x', 'hacer_cosas', 'Un verbo y un dato explican su propósito.'],
      ['¿Qué casos conviene probar?', 'Normales, límites e inválidos', 'Solo el normal', 'Solo ceros', 'Ninguno', 'Los errores suelen esconderse en los límites.'],
      ['Una función recibe nueve parámetros. ¿Qué sospechas?', 'Que hace demasiadas cosas', 'Que es muy buena', 'Que es rápida', 'Que está terminada', 'Quizá conviene dividirla o usar una estructura.']])]] });
})();
