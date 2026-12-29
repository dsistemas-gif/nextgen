(() => {
const { actividad, clasificar, cuestionario, rejilla, N, azar, plano, punto, seguido, explorar, capturar, rk, traza, campo } = DIN;
actividad({ id: '4.3', unidad: 'Unidad IV. Sistemas de Ecuaciones Diferenciales', tema: 'Retratos de fase', titulo: 'Lector de mapas',
  intro: 'Un solo dibujo contiene todos los futuros. Aprende a leerlo y a cambiarlo.',
  logro: 'Clasificas equilibrios con la traza y el determinante e interpretas trayectorias.',
  niveles: [
    ['Cambia el retrato', 'Cartógrafo', 'Transforma tres retratos.', 'Las curvas rojas son trayectorias. T es la traza y D, el determinante.', (() => {
      const tipo = (T, D) => D < 0 ? 'silla' : D === 0 ? 'frontera' : T === 0 ? 'centro' : (T * T - 4 * D < 0 ? 'espiral ' : 'nodo ') + (T < 0 ? 'estable' : 'inestable');
      const ver = (a, b, c, d) => { const T = a + d, D = a * d - b * c, R = T > 0 && D > 0 ? .25 : 2.6; return plano([-3, 3, -2.4, 2.4], [campo((x, y) => [a * x + b * y, c * x + d * y], { nx: 13, ny: 10 }), ...Array.from({ length: 8 }, (_, k) => { const t = (k + .3) * Math.PI / 4; return traza(rk((_, z) => [a * z[0] + b * z[1], c * z[0] + d * z[1]], [R * Math.cos(t), R * Math.sin(t) * .9], 6, 300).map(q => [q[1], q[2]]), undefined, { w: 2.2 }); }), punto([0, 0], '#2b2b2e', { r: 5 })]) + rejilla(['T', 'D', 'Tipo'], [[N(T), N(D), tipo(T, D)]]); };
      return explorar([
        { t: 'Convierte la silla en un nodo estable', nota: 'x′ = -2x + by, y′ = bx - 2y.', c: [['b', 'Acoplamiento b', 0, 4, .5, 3]], ver: v => ver(-2, v.b, v.b, -2), meta: v => v.b < 2 ? '' : v.b === 2 ? 'El determinante es cero: estás en la frontera.' : 'El determinante sigue siendo negativo.', sol: { b: 1 }, e: 'D = 4 - b^2 es positivo cuando b es menor que 2. Con poco acoplamiento, el sistema es estable.' },
        { t: 'Convierte el centro en una espiral estable', nota: 'x′ = y, y′ = -x + dy.', c: [['d', 'Corrección d', -3, 1, .5, 0]], ver: v => ver(0, 1, -1, v.d), meta: v => v.d === 0 ? 'Sigue siendo un centro.' : v.d > 0 ? 'Ahora se aleja. La corrección tiene el signo equivocado.' : v.d > -2 ? '' : 'Ya no gira: es un nodo. Usa una corrección más suave.', sol: { d: -.5 }, e: 'La traza es d. Con d entre -2 y 0 hay giros que se apagan.' },
        { t: 'Consigue un nodo inestable', nota: 'x′ = ax + y, y′ = x + dy.', c: [['a', 'a', -3, 3, 1, -2], ['d', 'd', -3, 3, 1, 1]], ver: v => ver(v.a, 1, 1, v.d), meta: v => { const t = tipo(v.a + v.d, v.a * v.d - 1); return t === 'nodo inestable' ? '' : `Ahora tienes: ${t}. Necesitas T y D positivos.`; }, sol: { a: 2, d: 2 }, e: 'T = 4 y D = 3. Todo se aleja del origen.' }]); })()],
    ['Clasifica sin dibujar', 'Navegante de fases', 'Clasifica seis sistemas y calcula tres resultados.', 'Primero mira D. Después T. Al final, T^2 - 4D.', seguido(clasificar(['Nodo', 'Espiral', 'Silla', 'Centro'], [
      ['T = -4, D = 3', 0, '16 - 12 > 0. Es estable.'], ['T = -2, D = 5', 1, '4 - 20 < 0. Es estable.'], ['T = 1, D = -2', 2, 'D es negativo.'], ['T = 0, D = 9', 3, 'Valores propios ±3i.'], ['x′ = 3x, y′ = 2y', 0, 'T = 5 y D = 6. Es inestable.'], ['T = 0, D = -6', 2, 'Con D negativo siempre es silla, aunque T sea cero.']]), capturar([
      () => { const a = azar(-3, 3), b = azar(1, 4), c = azar(-4, -1), d = azar(-3, 3); return { t: `Calcula T y D de ⟦${a} ${b}; ${c} ${d}⟧`, c: [['T =', a + d], ['D =', a * d - b * c]], pista: 'T suma la diagonal. D = ad - bc.', e: `T = ${a + d} y D = ${a * d} - (${b * c}).` }; },
      { t: 'x′ = y, y′ = -5x - 2y. Calcula la flecha en (1, 0)', c: [['x′ =', 0], ['y′ =', -5]], pista: 'Sustituye x = 1 y y = 0.', e: 'Apunta hacia abajo: gira en el sentido del reloj.' },
      { t: 'Un centro tiene T = 0 y D = 4. ¿Cuánto dura un ciclo? Usa dos decimales', c: [['Periodo', 3.14]], pista: 'Valores propios ±2i. Periodo = 2π/2.', e: 'π ≈ 3.14.' }]))],
    ['Reto final', 'Mapa completo', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['En un retrato de fase los ejes son', 'Las variables del sistema', 'Tiempo y posición', 'T y D', 'Valores propios', 'El tiempo no aparece.'],
      ['Una silla', 'Atrae en una dirección y repele en otra', 'Siempre atrae', 'Siempre gira', 'No es equilibrio', 'Sus valores propios tienen signos contrarios.'],
      ['Las trayectorias no se cruzan por', 'La unicidad de las soluciones', 'Falta de espacio', 'La traza', 'El signo de D', 'En cada estado hay una sola flecha.'],
      ['Una nulclina es la curva donde', 'Una derivada es cero', 'Las variables son iguales', 'Termina la trayectoria', 'D = 0', 'Las trayectorias la cruzan en horizontal o vertical.'],
      ['Un centro es frágil porque', 'Cualquier cambio en T lo vuelve espiral', 'No tiene equilibrio', 'D es negativo', 'Siempre crece', 'Está en una frontera del mapa.'],
      ['Ventas e inventario dan vueltas cada vez más grandes. Hay', 'Una espiral inestable', 'Un nodo estable', 'Una silla', 'Un centro', 'La regla de pedidos amplifica los errores.']])]] });
})();
