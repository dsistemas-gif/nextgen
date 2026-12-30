(() => {
const { actividad, cuestionario, encontrar, ficha, N, azar, capturar } = DIN;
actividad({ id: '1.3.1', unidad: 'Unidad I. Antecedentes Históricos', tema: 'Conversión y cifras significativas', titulo: 'Torre de control',
  intro: 'Una conversión olvidada costó una sonda espacial. Hoy la revisas tú.',
  logro: 'Conviertes unidades con seguridad y redondeas con las cifras correctas.',
  niveles: [
    ['Revisión de vuelo', 'Inspector de unidades', 'Encuentra siete errores en dos hojas.', 'Toca solo los renglones equivocados.', encontrar([
      { t: 'Conversiones de la nave', bien: 'Esta conversión es correcta.', html: ficha([['Dato', 'En el SI'], ['90 km/h', '25 m/s'], ['12 in', 'a:3.048 m'], ['2 000 kg', '2 × 10^3 kg'.replace('^3', '³')], ['1.5 m²', 'b:150 cm²'], ['100 lbf', '444.8 N'], ['30 psi', 'c:206.9 MPa'], ['45 min', 'd:0.45 h']]),
        fallas: { a: { n: 'Faltó un factor de diez', e: '12 · 25.4 = 304.8 mm = 0.3048 m.' }, b: { n: 'El factor va al cuadrado', e: '1.5 · 100^2 = 15 000 cm².' }, c: { n: 'Prefijo equivocado', e: '30 · 6.895 = 206.9 kPa, no MPa.' }, d: { n: 'La hora tiene 60 minutos', e: '45/60 = 0.75 h.' } } },
      { t: 'Resultados del laboratorio', bien: 'Las cifras son adecuadas.', html: ficha([['Operación', 'Resultado'], ['2.5 × 4.12', '10'], ['3.2 × 2.15', 'a:6.880'], ['12.1 + 3.25', '15.4'], ['8.0 ÷ 3.0', 'b:2.666666'], ['0.0520: cifras', 'c:cinco cifras'], ['1.50 × 10³: cifras', 'tres cifras']]),
        fallas: { a: { n: 'Sobran cifras', e: 'Los datos con menos cifras tienen dos: 6.9.' }, b: { n: 'La calculadora no mide', e: 'Con dos cifras: 2.7.' }, c: { n: 'Los ceros iniciales no cuentan', e: 'Son tres: 5, 2 y 0.' } } }])],
    ['Convierte y redondea', 'Piloto preciso', 'Resuelve ocho ejercicios.', 'Algunos datos cambian cada vez que juegas.', capturar([
      () => { const v = azar(4, 30); return { t: `Convierte ${N(v * 3.6)} km/h a m/s`, c: [['m/s =', v]], pista: 'Divide entre 3.6.', e: `${N(v * 3.6)}/3.6 = ${v} m/s.` }; },
      () => { const v = azar(2, 9); return { t: `Convierte ${v} in a milímetros`, c: [['mm =', v * 25.4]], pista: '1 in = 25.4 mm.', e: `${v} · 25.4 = ${N(v * 25.4)} mm.` }; },
      () => { const v = azar(2, 9) * 10; return { t: `Convierte ${v} lbf a newtons`, c: [['N =', v * 4.448]], pista: '1 lbf = 4.448 N.', e: `${v} · 4.448 = ${N(v * 4.448)} N.` }; },
      { t: 'Convierte 3 m² a cm²', c: [['cm² =', 30000]], pista: 'El factor 100 se eleva al cuadrado.', e: '3 · 10 000 = 30 000.' },
      { t: 'Convierte 1 200 rpm a vueltas por segundo', c: [['Vueltas/s =', 20]], pista: 'Un minuto tiene 60 segundos.', e: '1200/60 = 20.' },
      { t: '¿Cuántas cifras significativas tiene 0.00407?', c: [['Cifras', 3]], pista: 'El cero entre dígitos sí cuenta.', e: '4, 0 y 7.' },
      { t: 'Calcula 6.2 × 1.35 con las cifras correctas', c: [['Resultado', 8.4, .001]], pista: 'La calculadora da 8.37. Usa dos cifras.', e: '6.2 tiene dos cifras.' },
      { t: 'Calcula 25.4 + 3.18 con los decimales correctos', c: [['Resultado', 28.6, .001]], pista: 'La suma es 28.58. 25.4 tiene un decimal.', e: 'En sumas mandan los decimales.' }])],
    ['Reto final', 'Aterrizaje seguro', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Un factor de conversión vale', '1', '100', 'Depende del dato', '0', 'Numerador y denominador son iguales.'],
      ['Para pasar de km/h a m/s se', 'Divide entre 3.6', 'Multiplica por 3.6', 'Divide entre 1000', 'Multiplica por 60', '1000 m entre 3600 s.'],
      ['En una multiplicación, el resultado lleva las cifras del dato con', 'Menos cifras', 'Más cifras', 'Más decimales', 'Mayor valor', 'El dato menos preciso limita.'],
      ['¿Cuándo se redondea?', 'Una vez, al final', 'En cada paso', 'Nunca', 'Solo al principio', 'Redondear a cada paso acumula error.'],
      ['¿Qué error causó la pérdida de la sonda en 1999?', 'Mezclar libras fuerza y newtons', 'Falta de combustible', 'Un choque con un asteroide', 'Un tornillo flojo', 'Faltó el factor 4.45.'],
      ['1 m³ equivale a', '1 000 000 cm³', '100 cm³', '1 000 cm³', '10 000 cm³', '100 al cubo.']])]] });
})();
