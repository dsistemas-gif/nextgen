(() => {
const { actividad, cuestionario, ordenar, rejilla, N, azar, elige, plano, curva, tramo, punto, zona, seguido, explorar, capturar } = DIN;
const f14 = x => x * x * x - x - 2;
actividad({ id: '1.4', unidad: 'Unidad I. Introducción a los Métodos Numéricos', tema: 'Método de bisección', titulo: 'Encierra la raíz',
  intro: 'La raíz está escondida. Cada paso la deja con la mitad del espacio.',
  logro: 'Encierras raíces con bisección y calculas cuántos pasos necesitas.',
  niveles: [
    ['El cerco', 'Cazador paciente', 'Encierra una raíz y calcula el número de pasos.', 'Un extremo debe quedar bajo el eje y el otro, arriba.', explorar([
      { t: 'Encierra la raíz de x^3 - x - 2 en un intervalo de longitud 0.25', c: [['a', 'a', 0, 2.5, .25, 0], ['b', 'b', 0, 2.5, .25, 2.5]], ver: v => plano([-.3, 2.8, -4, 8], [zona([[v.a, -4], [v.b, -4], [v.b, 8], [v.a, 8]], '#fdecee', '#f6b9be'), curva(f14, '#2b2b2e'), punto([v.a, f14(v.a)]), punto([v.b, f14(v.b)])], { igual: false, paso: [.5, 2] }) + rejilla(['f(a)', 'f(b)', 'Longitud'], [[N(f14(v.a)), N(f14(v.b)), N(v.b - v.a)]]), meta: v => v.a >= v.b ? 'El extremo a debe quedar a la izquierda de b.' : f14(v.a) * f14(v.b) > 0 ? 'Los dos valores tienen el mismo signo: la raíz quedó fuera.' : v.b - v.a > .25 ? 'La raíz está dentro. Ahora reduce el intervalo.' : '', sol: { a: 1.5, b: 1.75 }, e: 'f(1.5) = -0.125 y f(1.75) = 1.609. La raíz es 1.5214.' },
      { t: 'El intervalo mide 3. ¿Cuántas bisecciones lo dejan en menos de 0.01?', nota: 'Usa la menor cantidad posible.', c: [['n', 'Bisecciones', 0, 14, 1, 2]], ver: v => plano([-.3, 3.3, -15, 1], Array.from({ length: v.n + 1 }, (_, i) => tramo([1.2 - 1.2 / 2 ** i, -i], [1.2 + 1.8 / 2 ** i, -i], i === v.n ? '#e30613' : '#f6b9be', { w: 9 })), { igual: false, paso: [1, 20], num: false }) + rejilla(['Longitud'], [[(3 / 2 ** v.n).toFixed(5)]]), meta: v => 3 / 2 ** v.n >= .01 ? 'Todavía mide 0.01 o más.' : 3 / 2 ** (v.n - 1) < .01 ? 'Se puede con menos.' : '', sol: { n: 9 }, e: '3/2^9 = 0.0059. Con 8 pasos mediría 0.0117.' }])],
    ['Paso a paso', 'Mano firme', 'Ordena el algoritmo y resuelve cinco ejercicios.', 'Primero ordena. Después calcula puntos medios.', seguido(ordenar([
      ['Una vuelta de la bisección', 'f(a) y f(b) tienen signos contrarios', 'Intervalo de la mitad de tamaño', 'Necesitas el punto medio antes de evaluarlo.', [['Calcular m = (a + b)/2', 'Es el centro del intervalo.'], ['Evaluar f(m)', 'Es la única evaluación nueva.'], ['Comparar los signos de f(a) y f(m)', 'Indica en qué mitad está la raíz.'], ['Reemplazar un extremo por m', 'Se descarta la otra mitad.'], ['Comparar la longitud con la tolerancia', 'Si aún es grande, se repite.']]]]), capturar([
      { t: 'f(x) = x^2 - 7 en [2, 3]. Calcula el primer punto medio y su valor', c: [['m =', 2.5], ['f(m) =', -.75]], pista: '2.5^2 = 6.25.', e: 'f(m) es negativo y f(3) = 2 es positivo.' },
      { t: '¿Qué intervalo sigue?', nota: 'f(2) = -3, f(2.5) = -0.75 y f(3) = 2.', c: [['a =', 2.5], ['b =', 3]], pista: 'Busca el cambio de signo.', e: 'La raíz, 2.6458, está ahí.' },
      () => { const L = elige([8, 16, 4]), n = azar(3, 5); return { t: `Un intervalo mide ${L}. ¿Cuánto mide después de ${n} bisecciones?`, c: [['Longitud', L / 2 ** n]], pista: 'Divide entre 2 cada vez.', e: `${L}/2^${n}.` }; },
      { t: 'f(x) = x^3 - 10. ¿Entre qué enteros consecutivos hay una raíz?', c: [['a =', 2], ['b =', 3]], pista: 'Prueba 2^3 y 3^3.', e: 'f(2) = -2 y f(3) = 17.' },
      { t: '¿Cuántos pasos reducen un intervalo de longitud 1 a menos de 0.001?', c: [['Pasos', 10]], pista: '2^{10} = 1024.', e: '1/1024 es menor que 0.001.' }]))],
    ['Reto final', 'Cerco perfecto', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La bisección exige que f(a) y f(b)', 'Tengan signos contrarios', 'Sean iguales', 'Sean positivos', 'Valgan cero', 'Además, la función debe ser continua.'],
      ['En cada paso, el intervalo', 'Se reduce a la mitad', 'Se reduce a un tercio', 'Se duplica', 'No cambia', 'Por eso su convergencia es lineal.'],
      ['Su mayor ventaja es', 'Siempre converge', 'Es la más rápida', 'No evalúa la función', 'Da valores exactos', 'Si se cumplen sus condiciones, no falla.'],
      ['¿En qué función falla aunque haya raíz?', 'x^2', 'x^3', 'x - 1', 'x^3 - 2', 'Toca el eje sin cambiar de signo.'],
      ['f(x) = {1/x} cambia de signo en [-1, 1] y', 'No tiene raíz', 'Tiene raíz en 0', 'Tiene dos raíces', 'Es continua', 'En x = 0 hay una asíntota.'],
      ['git bisect usa la misma idea para', 'Encontrar el cambio que introdujo un error', 'Comprimir archivos', 'Unir ramas', 'Medir la velocidad', 'Descarta la mitad de las versiones en cada prueba.']])]] });
})();
