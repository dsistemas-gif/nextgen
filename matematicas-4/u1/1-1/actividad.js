(() => {
const { actividad, clasificar, cuestionario, N, azar, capturar } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Introducción a las Ecuaciones Diferenciales', tema: 'Definición y clasificación', titulo: 'Ficha de identidad',
  intro: 'Antes de resolver una ecuación, pídele su identificación.',
  logro: 'Reconoces el tipo, el orden y la linealidad de una ecuación diferencial.',
  niveles: [
    ['¿Quién es quién?', 'Clasificador', 'Clasifica diez ecuaciones.', 'Busca primero derivadas parciales. Después revisa potencias, productos y funciones de y.', clasificar(['Lineal de orden 1', 'Lineal de orden 2', 'No lineal', 'Parcial'], [
      ['y′ + 3y = e^x', 0, 'y y su derivada aparecen a la primera potencia.'], ['y″ + 4y = 0', 1, 'La derivada más alta es la segunda.'], ['y′ = y^2', 2, 'y está elevada al cuadrado.'], ['x^2y′ + sen(x)y = 1', 0, 'Los coeficientes pueden depender de x.'], ['y · y′ = x', 2, 'Hay un producto de y con su derivada.'],
      ['y″ + sen(y) = 0', 2, 'y está dentro del seno.'], ['x y″ - y′ = x^3', 1, 'La potencia de x no afecta la linealidad.'], ['u_t = u_{xx}', 3, 'Hay derivadas respecto a t y a x.'], ['P′ = 500 - 0.04P', 0, 'Se escribe P′ + 0.04P = 500.'], ['P′ = 0.2P(1 - P)', 2, 'Al desarrollar aparece P^2.']])],
    ['Lee los datos', 'Ojo clínico', 'Escribe siete datos.', 'El orden depende de la derivada, no del exponente.', capturar([
      { t: '(y″)^3 + y′ = x^5. ¿Cuál es el orden?', c: [['Orden', 2]], pista: 'Busca la derivada más alta.', e: 'La derivada más alta es la segunda. El 3 es una potencia.' },
      { t: 'y‴ - 2y′ + y = 0. ¿Orden y número de condiciones iniciales que necesita?', c: [['Orden', 3], ['Condiciones', 3]], pista: 'Hace falta una condición por cada orden.', e: 'Orden 3, tres condiciones.' },
      { t: 'Escribe P′ = 500 - 0.04P en la forma P′ + aP = b', c: [['a =', .04], ['b =', 500]], pista: 'Pasa el término con P al lado izquierdo.', e: 'P′ + 0.04P = 500.' },
      { t: 'Escribe 2y′ + 6y = 10 en la forma y′ + ay = b', c: [['a =', 3], ['b =', 5]], pista: 'Divide todo entre 2.', e: 'y′ + 3y = 5.' },
      () => { const k = azar(2, 9), p = azar(10, 40) * 10; return { t: `P′ = 0.0${k}P. ¿A qué velocidad crece P cuando vale ${p}?`, c: [['P′ =', k * p / 100]], pista: 'Sustituye P.', e: `0.0${k} · ${p} = ${N(k * p / 100)} por unidad de tiempo.` }; },
      { t: '¿Para qué valor de n es lineal la ecuación y′ + x^2y^n = 1? Escribe el entero positivo', c: [['n =', 1]], pista: 'y debe estar a la primera potencia.', e: 'Con n = 1. El exponente de x no importa.' },
      { t: 'y″ = 5y - 3y′. Escribe a y b en y″ + ay′ + by = 0', c: [['a =', 3], ['b =', -5]], pista: 'Cuida los signos al pasar términos.', e: 'y″ + 3y′ - 5y = 0.' }])],
    ['Reto final', 'Identidad confirmada', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La incógnita de una ecuación diferencial es', 'Una función', 'Un número', 'Un exponente', 'Un intervalo', 'Se busca una función que cumpla la regla.'],
      ['Una ecuación autónoma es aquella en la que', 'La variable independiente no aparece de forma explícita', 'No hay derivadas', 'Todo es cero', 'El orden es 1', 'Por ejemplo, P′ = 0.03P.'],
      ['¿Qué hace no lineal a y′ + √y = 0?', 'La raíz de y', 'El cero', 'El signo +', 'La derivada', 'y aparece con exponente 1/2.'],
      ['Una ecuación lineal es homogénea cuando', 'Su lado derecho g(x) es cero', 'Es de orden 1', 'Sus coeficientes son iguales', 'No tiene y′', 'Todos los términos contienen a y o a sus derivadas.'],
      ['En S′ = kS(M - S), k y M son', 'Parámetros', 'Variables dependientes', 'Derivadas', 'Soluciones', 'Son números fijos que describen el caso.'],
      ['Si una función depende de x y de t, su ecuación diferencial es', 'Parcial', 'Ordinaria', 'Siempre lineal', 'De orden 0', 'Aparecen derivadas parciales.']])]] });
})();
