/* Actividad 2.2 Calculadora de precisión. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '2.2', unidad: "Unidad II. Fundamentos de la programación en Visual Basic", tema: "Operadores y expresiones", titulo: "Calculadora de precisión",
intro: 'Los operadores tienen reglas. Domina su orden, reparte cambio exacto y convierte frases en condiciones.',
logro: 'Predices el resultado de una expresión y traduces reglas de negocio a condiciones precisas.',
niveles: [
['¿Cuánto da?', 'Cálculo mental', 'Resuelve seis expresiones.', 'Aplica la precedencia. Escribe el número que obtiene Visual Basic.', calcular([
['Promedio mal escrito', consulta('8 + 9 + 10 / 3'), '¿Cuánto da? Usa dos decimales.', 20.33, 'La división se resuelve antes que las sumas.', '10 / 3 = 3.33 y 8 + 9 + 3.33 = 20.33. Faltan paréntesis.', 0.01], ['Promedio correcto', consulta('(8 + 9 + 10) / 3'), '¿Cuánto da?', 9, 'Primero lo que está entre paréntesis.', '27 / 3 = 9.', 0], ['División entera', consulta('17 \\ 5'), '¿Cuánto da?', 3, 'El operador \\ entrega la parte entera.', '5 cabe 3 veces completas en 17.', 0], ['Residuo', consulta('17 Mod 5'), '¿Cuánto da?', 2, '¿Cuánto sobra después de repartir?', '17 − 15 = 2.', 0], ['Potencia primero', consulta('2 + 3 * 2 ^ 2'), '¿Cuánto da?', 14, 'Orden: potencia, producto y suma.', '2 ^ 2 = 4, 3 × 4 = 12 y 2 + 12 = 14.', 0], ['Signo y potencia', consulta('-3 ^ 2'), '¿Cuánto da?', -9, 'La potencia se resuelve antes que el signo.', '3 ^ 2 = 9 y después se aplica el signo: -9.', 0]])],
['De la regla a la condición', 'Traductor de reglas', 'Construye condiciones con datos reales.', 'Elige las piezas y observa la tabla de prueba. Todos los casos deben coincidir con la regla.', simular([
{ t: 'Envío gratis desde $500, o desde $200 si es socio', nota: 'Prueba las orillas: 500, 499.99, 200 y 199.', g: [['a', 'Compra normal', [['>=', 'total >= 500D'], ['>', 'total > 500D'], ['=', 'total = 500D']]], ['o', 'Unión de las dos partes', [['y', 'AndAlso', 'Ambas'], ['o', 'OrElse', 'Al menos una']]], ['b', 'Socios', [['y', '(esSocio AndAlso total >= 200D)'], ['o', '(esSocio OrElse total >= 200D)'], ['n', '(Not esSocio AndAlso total >= 200D)']]]],
ver(s) { const f = (t, x) => { const A = s.a === '>=' ? t >= 500 : s.a === '>' ? t > 500 : t === 500, B = s.b === 'y' ? x && t >= 200 : s.b === 'o' ? x || t >= 200 : !x && t >= 200; return s.o === 'y' ? A && B : A || B; }; return { filas: [[500, false, true], [499.99, false, false], [200, true, true], [199, true, false], [900, false, true]].map(([t, x, r]) => [`$${t}, ${x ? 'socio' : 'sin membresía'}`, f(t, x) ? 'Gratis' : 'Con costo', f(t, x) === r, `La regla dice que $${t} ${x ? 'de un socio' : 'sin membresía'} ${r ? 'tiene' : 'no tiene'} envío gratis.`]) }; }, e: 'total >= 500D OrElse (esSocio AndAlso total >= 200D). Los paréntesis muestran la intención.', sol: { a: '>=', o: 'o', b: 'y' } },
{ t: 'Aprueba con nota de 6 o más y asistencia mínima de 80', nota: 'Las dos condiciones son obligatorias.', g: [['n', 'Nota', [['>=', 'nota >= 6D'], ['>', 'nota > 6D']]], ['o', 'Unión', [['y', 'AndAlso'], ['o', 'OrElse']]], ['f', 'Asistencia', [['>=', 'asistencia >= 80'], ['<', 'asistencia < 80']]]],
ver(s) { const f = (n, a) => { const A = s.n === '>' ? n > 6 : n >= 6, B = s.f === '>=' ? a >= 80 : a < 80; return s.o === 'y' ? A && B : A || B; }; return { filas: [[6, 80, true], [9, 70, false], [5.9, 100, false], [10, 95, true]].map(([n, a, r]) => [`Nota ${n}, asistencia ${a}%`, f(n, a) ? 'Aprueba' : 'No aprueba', f(n, a) === r, `Con nota ${n} y asistencia ${a} el resultado debe ser ${r ? 'aprueba' : 'no aprueba'}.`]) }; }, e: 'nota >= 6D AndAlso asistencia >= 80. Con OrElse bastaría cumplir una.', sol: { n: '>=', o: 'y', f: '>=' } },
{ t: 'Avisar si cada persona paga más de $100, aunque haya cero personas', nota: 'Dividir un Decimal entre cero detiene el programa.', g: [['p', 'Primera parte', [['c', 'personas > 0'], ['d', 'total / personas > 100D']]], ['o', 'Operador', [['&&', 'AndAlso', 'Se detiene si ya sabe la respuesta'], ['&', 'And', 'Evalúa siempre las dos partes']]], ['q', 'Segunda parte', [['c', 'personas > 0'], ['d', 'total / personas > 100D']]]],
ver(s) { const f = (t, n) => { let r = true; for (const x of [s.p, s.q]) { if (x === 'd' && n === 0) return 'Excepción'; const v = x === 'c' ? n > 0 : t / n > 100; if (!v) { r = false; if (s.o === '&&') return 'Sin aviso'; } } return r ? 'Aviso' : 'Sin aviso'; }; return { filas: [[600, 4, 'Aviso'], [300, 4, 'Sin aviso'], [600, 0, 'Sin aviso']].map(([t, n, r]) => [`$${t} entre ${n}`, f(t, n), f(t, n) === r, `Con $${t} y ${n} personas se esperaba: ${r.toLowerCase()}.`]) }; }, e: 'Primero la condición que protege y luego la división. AndAlso ya no evalúa la segunda parte.', sol: { p: 'c', o: '&&', q: 'd' } }])],
['Aritmética de mostrador', 'Caja cuadrada', 'Programa dos cálculos con enteros.', 'Usa la división entera y el residuo.', programa([
{ t: 'Reparte el cambio', guia: 'Calcula cuántos billetes de $200 y de $50, y cuántas monedas de $10 y de $1 se entregan. El texto debe quedar así: 1, 3, 3, 7 para un cambio de 387.', form: { titulo: 'Cambio', filas: [[['Label', 'lblCambio', 'Cambio:'], ['TextBox', 'txtCambio', '387']], [['Button', 'btnRepartir', 'Repartir']], [['Label', 'lblReparto', '']]] },
ini: V`Private Sub btnRepartir_Click(sender As Object, e As EventArgs) Handles btnRepartir.Click
    Dim cambio As Integer = CInt(txtCambio.Text)
    Dim de200 As Integer = cambio \ 200
    cambio = cambio Mod 200
    Dim de50 As Integer = 0
    Dim de10 As Integer = 0
    Dim de1 As Integer = 0
    lblReparto.Text = $"{de200}, {de50}, {de10}, {de1}"
End Sub`, sol: V`Private Sub btnRepartir_Click(sender As Object, e As EventArgs) Handles btnRepartir.Click
    Dim cambio As Integer = CInt(txtCambio.Text)
    Dim de200 As Integer = cambio \ 200
    cambio = cambio Mod 200
    Dim de50 As Integer = cambio \ 50
    cambio = cambio Mod 50
    Dim de10 As Integer = cambio \ 10
    Dim de1 As Integer = cambio Mod 10
    lblReparto.Text = $"{de200}, {de50}, {de10}, {de1}"
End Sub`,
pruebas: [['387 da 1, 3, 3, 7', async a => (await a.click('btnRepartir'), a.t('lblReparto') === '1, 3, 3, 7')], ['1000 da 5, 0, 0, 0', async a => (await a.set({ txtCambio: '1000' }), await a.click('btnRepartir'), a.t('lblReparto') === '5, 0, 0, 0')], ['49 da 0, 0, 4, 9', async a => (await a.set({ txtCambio: '49' }), await a.click('btnRepartir'), a.t('lblReparto') === '0, 0, 4, 9')]],
pista: 'Repite el patrón de los $200: cantidad con \\ y después cambio = cambio Mod valor.', e: 'La división entera dice cuántos caben; Mod dice cuánto falta por entregar.' },
{ t: 'Camiones suficientes', guia: 'Con 130 estudiantes y 40 lugares se rentaron 3 camiones y faltó uno. Corrige la expresión para redondear siempre hacia arriba.', form: { titulo: 'Transporte', filas: [[['Label', 'lblAlumnos', 'Estudiantes:'], ['TextBox', 'txtAlumnos', '130']], [['Button', 'btnCalcular', 'Calcular']], [['Label', 'lblCamiones', '']]] },
ini: V`Private Sub btnCalcular_Click(sender As Object, e As EventArgs) Handles btnCalcular.Click
    Dim alumnos As Integer = CInt(txtAlumnos.Text)
    Dim camiones As Integer = CInt(alumnos / 40)
    lblCamiones.Text = camiones.ToString()
End Sub`, sol: V`Private Sub btnCalcular_Click(sender As Object, e As EventArgs) Handles btnCalcular.Click
    Dim alumnos As Integer = CInt(txtAlumnos.Text)
    Dim camiones As Integer = (alumnos + 40 - 1) \ 40
    lblCamiones.Text = camiones.ToString()
End Sub`,
pruebas: [['130 estudiantes necesitan 4', async a => (await a.click('btnCalcular'), a.t('lblCamiones') === '4')], ['120 estudiantes necesitan 3', async a => (await a.set({ txtAlumnos: '120' }), await a.click('btnCalcular'), a.t('lblCamiones') === '3')], ['1 estudiante necesita 1', async a => (await a.set({ txtAlumnos: '1' }), await a.click('btnCalcular'), a.t('lblCamiones') === '1')], ['0 estudiantes necesitan 0', async a => (await a.set({ txtAlumnos: '0' }), await a.click('btnCalcular'), a.t('lblCamiones') === '0')]],
pista: 'Suma 39 antes de la división entera: (alumnos + 39) \\ 40. También sirve CInt(Math.Ceiling(alumnos / 40)).', e: 'Al sumar 39, cualquier sobrante completa otro camión. 120 sigue dando 3.' }])],
['Reto final', 'Calculadora de precisión', 'Ocho preguntas de operadores.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['¿Qué operador entrega lo que sobra de una división?', 'Mod', '\\', '/', '^', '17 Mod 5 da 2.'],
['7 / 2 en Visual Basic da…', '3.5', '3', '4', '1', 'La diagonal normal conserva los decimales; la inversa da 3.'],
['¿Cuál expresión detecta un número par?', 'n Mod 2 = 0', 'n / 2 = 0', 'n \\ 2 = 0', 'n ^ 2 = 0', 'Un número par no deja residuo al dividir entre 2.'],
['"ana" = "Ana" da…', 'False', 'True', 'un error', '"ana"', 'La comparación distingue mayúsculas de minúsculas.'],
['¿Qué ventaja tiene AndAlso sobre And?', 'No evalúa la segunda parte si ya sabe la respuesta', 'Permite comparar textos con números', 'Acepta tres condiciones a la vez', 'Da siempre True', 'Es el cortocircuito. Evita, por ejemplo, dividir entre cero.'],
['¿Con qué conviene unir textos?', '& o interpolación', 'el signo +', 'Mod', 'el signo =', 'Con + y números aparecen confusiones como la del 1005.'],
['La edad debe estar entre 18 y 65, ambos incluidos.', 'edad >= 18 AndAlso edad <= 65', 'edad > 18 AndAlso edad < 65', 'edad >= 18 OrElse edad <= 65', 'edad >= 65 AndAlso edad <= 18', 'Con OrElse cualquier edad cumpliría.'],
['En If x = 5 Then, el signo = …', 'compara', 'asigna', 'une', 'suma', 'Asigna solo cuando está al inicio de una instrucción.']])]]
});
})();
