(() => {
const { actividad, cuestionario, encontrar, lineas, N, azar, elige, capturar } = DIN;
actividad({ id: '1.12', unidad: 'Unidad I. Conceptos básicos', tema: 'Ejercicios prácticos', titulo: 'Laboratorio virtual',
  intro: 'Antes de encender hay que revisar. Después de medir hay que comparar.',
  logro: 'Detectas errores de montaje y evalúas mediciones con su error porcentual.',
  niveles: [
    ['Revisión antes de encender', 'Seguridad primero', 'Encuentra ocho errores en tres bitácoras.', 'Toca los pasos peligrosos o incorrectos.', encontrar([
      { t: 'Bitácora del equipo 1', bien: 'Ese paso es correcto.', html: lineas(['Reunir resistor, protoboard y fuente', 'a:Armar el circuito con la fuente encendida', 'Revisar cada conexión con el esquema', 'b:Conectar el amperímetro en paralelo con el resistor', 'Conectar el voltímetro en paralelo con el resistor', 'c:Medir la resistencia con el circuito energizado']), fallas: { a: { n: 'Fuente encendida', e: 'Se arma con la fuente apagada.' }, b: { n: 'Amperímetro en paralelo', e: 'Casi no tiene resistencia: provoca un cortocircuito.' }, c: { n: 'Óhmetro con energía', e: 'El instrumento usa su propia fuente. Desconecta el componente.' } } },
      { t: 'Bitácora del equipo 2', bien: 'Ese paso es correcto.', html: lineas(['Elegir una escala mayor que el valor esperado', 'a:Medir la corriente de una pila con el amperímetro directo a sus terminales', 'Limitar la corriente de la fuente', 'b:Unir los rieles rojo y azul con un cable', 'Anotar el instrumento y la escala', 'c:Practicar la misma medición en el contacto de 127 V']), fallas: { a: { n: 'Corto a través del medidor', e: 'Se necesita una carga en serie.' }, b: { n: 'Cortocircuito', e: 'Son el positivo y el negativo de la fuente.' }, c: { n: 'Voltaje peligroso', e: 'Las prácticas se hacen solo en bajo voltaje.' } } },
      { t: 'Reporte del equipo 3', bien: 'Ese renglón es correcto.', html: lineas(['Nominal: 220 Ω ± 5%', 'Medido: 215 Ω, dentro de tolerancia', 'a:Potencia a 10 V: 0.045 W, adecuada para 1/4 W', 'A 5 V circulan 23 mA', 'b:Error: +2.3%']), fallas: { a: { n: 'Potencia mal calculada', e: '100/220 = 0.45 W. Pasa del límite de 1/4 W.' }, b: { n: 'Signo equivocado', e: 'Midió menos que el nominal: −2.3%.' } } }])],
    ['Llena la bitácora', 'Datos confiables', 'Completa seis mediciones.', 'El error es (medido − nominal)/nominal × 100.', capturar([
      () => { const r = elige([100, 200, 500, 1000]), e = elige([-4, -3, -2, 2, 3, 4]); return { t: `Nominal: ${r} Ω. Medido: ${r * (1 + e / 100)} Ω`, c: [['Error (%)', e]], pista: 'Conserva el signo.', e: `${N(r * e / 100)}/${r} = ${e}%.` }; },
      () => { const v = azar(2, 9), k = elige([98, 102, 104]); const R = 1000 * k / 100; return { t: `A ${v} V circulan ${N(v / R * 1000)} mA`, nota: 'Redondea a la decena de ohms más cercana.', c: [['V/I (Ω)', R]], pista: 'Volts entre miliamperes dan kiloohms.', e: `Cerca de ${R} Ω.` }; },
      { t: 'Lecturas de un resistor: 98, 102, 100, 99 y 101 Ω', c: [['Promedio (Ω)', 100]], pista: 'Suma y divide entre cinco.', e: '500/5 = 100 Ω.' },
      { t: 'Resistor de 100 Ω y 1/4 W', c: [['Voltaje máximo (V)', 5]], pista: 'V = √(P·R).', e: '√(0.25 × 100) = 5 V.' },
      { t: '¿Entre qué valores debe medir un resistor de 470 Ω ± 10%?', c: [['Mínimo (Ω)', 423], ['Máximo (Ω)', 517]], pista: 'El 10% de 470 es 47.', e: '470 ± 47 Ω.' },
      { t: 'Se esperan 10 mA y el medidor marca 10.2 mA', c: [['Diferencia (%)', 2]], pista: '0.2 entre 10.', e: 'Es razonable con un resistor de 5%.' }])],
    ['Reto final', 'Reporte aprobado', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El amperímetro se conecta', 'En serie', 'En paralelo', 'A tierra', 'Con el circuito abierto', 'Toda la corriente debe atravesarlo.'],
      ['Un voltímetro ideal tiene resistencia', 'Enorme', 'Cero', 'Igual a la del resistor', 'De 1 Ω', 'Así no desvía corriente.'],
      ['Un punto se aleja mucho de la recta. Lo primero es', 'Repetir esa medición', 'Borrarlo', 'Cambiar la ley', 'Mover la recta', 'Lo más probable es una lectura mal tomada.'],
      ['A 10 V, un resistor de 220 Ω y 1/4 W cambia de valor porque', 'Disipa casi el doble de su potencia', 'No es óhmico nunca', 'El voltímetro falla', 'La tolerancia creció', '100/220 = 0.45 W.'],
      ['Un reporte sin instrumento ni escala', 'No se puede repetir', 'Es más claro', 'Es más exacto', 'No tiene error', 'La repetición exige conocer las condiciones.'],
      ['La ley de Ohm se confirma si', 'V/I casi no cambia entre mediciones', 'Todas las corrientes son iguales', 'El error es cero', 'El resistor se calienta', 'La resistencia se mantiene constante.']])]] });
})();
