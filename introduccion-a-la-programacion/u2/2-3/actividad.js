/* Actividad 2.3 Caminos y vueltas. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '2.3', unidad: "Unidad II. Fundamentos de la programación en Visual Basic", tema: "Estructuras de control: condicionales y ciclos", titulo: "Caminos y vueltas",
intro: 'Decidir y repetir son las dos habilidades que dan vida a un programa. Sigue trazas, corrige caminos y escribe ciclos.',
logro: 'Eliges la estructura adecuada, sigues una traza y escribes ciclos que terminan.',
niveles: [
['Sigue la traza', 'Detective de vueltas', 'Ejecuta mentalmente cinco fragmentos.', 'Haz una tabla en tu cuaderno: una fila por vuelta.', calcular([
['Suma con For', consulta('Dim s As Integer = 0\nFor i = 1 To 5\n    s += i\nNext'), '¿Cuánto vale s al terminar?', 15, 'Anota s después de cada vuelta: 1, 3, 6…', '1 + 2 + 3 + 4 + 5 = 15.', 0], ['Saltos', consulta('Dim n As Integer = 0\nFor i = 0 To 10 Step 2\n    n += 1\nNext'), '¿Cuántas vueltas dio?', 6, 'Cuenta 0, 2, 4…, incluido el 10.', 'Los valores son 0, 2, 4, 6, 8 y 10: seis vueltas.', 0], ['Solo el primer camino', consulta('Dim total As Integer = 1200, d As Integer = 0\nIf total >= 200 Then\n    d = 5\nElseIf total >= 500 Then\n    d = 10\nElseIf total >= 1000 Then\n    d = 15\nEnd If'), '¿Cuánto vale d?', 5, 'Se ejecuta el primer bloque que se cumple.', '1200 ya cumple total >= 200. Los demás no se revisan.', 0], ['Mientras', consulta('Dim x As Integer = 100, n As Integer = 0\nDo While x > 10\n    x = x \\ 2\n    n += 1\nLoop'), '¿Cuánto vale n?', 4, '100, 50, 25, 12…', '50, 25, 12 y 6. Con 6 la condición es falsa: 4 vueltas.', 0], ['Al menos una vez', consulta('Dim n As Integer = 10\nDo\n    n += 1\nLoop Until n > 5'), '¿Cuánto vale n?', 11, 'La condición se revisa al final.', 'Entra una vez, n pasa a 11 y entonces termina.', 0]])],
['Corrige el camino', 'Orden en la fila', 'Encuentra errores de lógica.', 'Los tres fragmentos compilan. Toca la línea que produce el mal resultado.', encontrar([
{ t: 'Debe dar 15% desde $1,000, 10% desde $500 y 5% desde $200', html: lineas(['a:If total >= 200D Then', '    tasa = 0.05D', 'ElseIf total >= 500D Then', '    tasa = 0.1D', 'ElseIf total >= 1000D Then', '    tasa = 0.15D', 'End If']), fallas: { a: { n: 'La condición más amplia va primero', e: 'Una compra de $1,200 entra aquí y recibe 5%. Hay que preguntar de mayor a menor.' } }, bien: 'El problema está en lo primero que se pregunta.' },
{ t: 'Debe escribir los números del 1 al 10 y terminar', html: lineas(['Dim n As Integer = 1', 'b:Do While n <> 10', '    lstNumeros.Items.Add(n)', 'a:    n = n', 'Loop']), fallas: { a: { n: 'Falta el avance', e: 'n nunca cambia y el ciclo es infinito. Debe ser n += 1.' }, b: { n: 'Se queda en 9', e: 'Con <> 10 el 10 no se escribe. Debe ser n <= 10.' } }, bien: 'Esa línea está bien. Revisa la condición y el avance.' },
{ t: 'Debe calcular el promedio de una lista de ventas', html: lineas(['a:Dim suma As Decimal = 1D', 'For Each v In ventas', 'b:    suma = v', 'Next', 'c:lblPromedio.Text = $"{suma / 5:C2}"']), fallas: { a: { n: 'El acumulador no empieza en cero', e: 'Comienza con un peso que nadie vendió.' }, b: { n: 'No acumula, reemplaza', e: 'Debe ser suma += v. Así solo queda la última venta.' }, c: { n: 'Divide entre un número fijo', e: 'Usa ventas.Count y comprueba antes que no sea cero.' } }, bien: 'Esa línea recorre bien la lista.' }])],
['Ciclos en marcha', 'Motor encendido', 'Programa tres soluciones.', 'Si tu ciclo no termina, el simulador lo detiene y te avisa.', programa([
{ t: 'Tabla de multiplicar', guia: 'Llena lstTabla con diez renglones como 7 x 1 = 7, hasta 7 x 10 = 70, según el número elegido en nudNumero. Borra la lista antes de llenarla.', form: { titulo: 'Tabla', filas: [[['Label', 'lblNumero', 'Número:'], ['NumericUpDown', 'nudNumero', '', { value: 7, minimum: 1, maximum: 12 }], ['Button', 'btnTabla', 'Mostrar']], [['ListBox', 'lstTabla', '']]] },
ini: V`Private Sub btnTabla_Click(sender As Object, e As EventArgs) Handles btnTabla.Click
    Dim n As Decimal = nudNumero.Value
    lstTabla.Items.Add($"{n} x 1 = {n * 1}")
End Sub`, sol: V`Private Sub btnTabla_Click(sender As Object, e As EventArgs) Handles btnTabla.Click
    Dim n As Decimal = nudNumero.Value
    lstTabla.Items.Clear()
    For i As Integer = 1 To 10
        lstTabla.Items.Add($"{n} x {i} = {n * i}")
    Next
End Sub`,
pruebas: [['Hay diez renglones', async a => (await a.click('btnTabla'), a.items('lstTabla').length === 10)], ['El primero es 7 x 1 = 7 y el último, 7 x 10 = 70', async a => (await a.click('btnTabla'), a.items('lstTabla')[0] === '7 x 1 = 7' && a.items('lstTabla')[9] === '7 x 10 = 70')], ['Un segundo clic no duplica la lista', async a => (await a.click('btnTabla', 'btnTabla'), a.items('lstTabla').length === 10)]],
pista: 'lstTabla.Items.Clear() y después For i As Integer = 1 To 10 … Next.', e: 'Sabías cuántas vueltas dar: For es la opción natural.' },
{ t: 'Descuento en el orden correcto', guia: 'Muestra en lblTasa el porcentaje: 15 desde $1,000, 10 desde $500, 5 desde $200 y 0 en otro caso. Solo cambia el orden de las preguntas.', form: { titulo: 'Descuento', filas: [[['Label', 'lblTotal', 'Compra:'], ['TextBox', 'txtTotal', '1200']], [['Button', 'btnTasa', 'Ver descuento']], [['Label', 'lblTasa', '']]] },
ini: V`Private Sub btnTasa_Click(sender As Object, e As EventArgs) Handles btnTasa.Click
    Dim total As Decimal = CDec(txtTotal.Text)
    Dim tasa As Integer = 0
    If total >= 200D Then
        tasa = 5
    ElseIf total >= 500D Then
        tasa = 10
    ElseIf total >= 1000D Then
        tasa = 15
    End If
    lblTasa.Text = tasa.ToString()
End Sub`, sol: V`Private Sub btnTasa_Click(sender As Object, e As EventArgs) Handles btnTasa.Click
    Dim total As Decimal = CDec(txtTotal.Text)
    Dim tasa As Integer = 0
    If total >= 1000D Then
        tasa = 15
    ElseIf total >= 500D Then
        tasa = 10
    ElseIf total >= 200D Then
        tasa = 5
    End If
    lblTasa.Text = tasa.ToString()
End Sub`,
pruebas: [['1200', '15'], ['1000', '15'], ['999.99', '10'], ['500', '10'], ['200', '5'], ['199.99', '0']].map(([x, r]) => [`$${x} recibe ${r}%`, async a => (await a.set({ txtTotal: x }), await a.click('btnTasa'), a.t('lblTasa') === r)]),
pista: 'Pregunta primero por la cantidad más alta.', e: 'Probaste cada orilla. Una prueba por rango habría evitado el error desde el inicio.' },
{ t: 'La meta de ahorro', guia: 'Se ahorran $1,500 al mes y el saldo gana 0.5% mensual. Cuenta cuántos meses hacen falta para llegar a la meta y muéstralos en lblMeses.', form: { titulo: 'Ahorro', filas: [[['Label', 'lblMeta', 'Meta:'], ['TextBox', 'txtMeta', '10000']], [['Button', 'btnMeses', 'Calcular']], [['Label', 'lblMeses', '']]] },
ini: V`Private Sub btnMeses_Click(sender As Object, e As EventArgs) Handles btnMeses.Click
    Dim meta As Decimal = CDec(txtMeta.Text)
    Dim saldo As Decimal = 0D
    Dim meses As Integer = 0

    lblMeses.Text = meses.ToString()
End Sub`, sol: V`Private Sub btnMeses_Click(sender As Object, e As EventArgs) Handles btnMeses.Click
    Dim meta As Decimal = CDec(txtMeta.Text)
    Dim saldo As Decimal = 0D
    Dim meses As Integer = 0
    Do While saldo < meta
        saldo = (saldo + 1500D) * 1.005D
        meses += 1
    Loop
    lblMeses.Text = meses.ToString()
End Sub`,
pruebas: [['Para $10,000 hacen falta 7 meses', async a => (await a.click('btnMeses'), a.t('lblMeses') === '7')], ['Para $1,500 basta 1 mes', async a => (await a.set({ txtMeta: '1500' }), await a.click('btnMeses'), a.t('lblMeses') === '1')], ['Para $0 hacen falta 0 meses', async a => (await a.set({ txtMeta: '0' }), await a.click('btnMeses'), a.t('lblMeses') === '0')]],
pista: 'Do While saldo < meta. Adentro: saldo = (saldo + 1500D) * 1.005D y meses += 1.', e: 'No sabías cuántas vueltas dar. El avance está en saldo, que crece siempre.' }])],
['Reto final', 'Arquitecto de caminos', 'Ocho preguntas de control.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['En una cadena If … ElseIf se ejecuta…', 'solo el primer bloque que se cumple', 'cada bloque que se cumple', 'siempre el último bloque', 'el bloque con más líneas', 'Por eso importa el orden de las preguntas.'],
['Recorrer todos los nombres de una lista se expresa mejor con…', 'For Each', 'Select Case', 'If', 'Exit Do', 'No necesitas contar posiciones.'],
['¿Qué tres partes necesita un ciclo condicionado?', 'Inicio, condición y avance', 'Título, autor y fecha', 'Entrada, copia y pegado', 'Nombre, tipo y color', 'Sin avance, la condición nunca cambia.'],
['¿Qué ciclo se ejecuta al menos una vez?', 'Do … Loop Until', 'Do While … Loop', 'While … End While', 'For i = 1 To 0', 'Revisa la condición al final.'],
['En Select Case edad, ¿qué cubre Case 3 To 11, Is >= 60?', 'De 3 a 11 y de 60 en adelante', 'Solo 3, 11 y 60', 'De 3 a 60', 'Las edades fuera de esos rangos', 'La coma significa: o también.'],
['Un ciclo infinito en un botón provoca que…', 'la ventana deje de responder', 'el equipo se apague', 'el botón cambie de color', 'se borre la lista', 'Ocupa el hilo de la interfaz para siempre.'],
['¿Con qué valor empieza un acumulador de ventas?', '0', '1', '-1', 'La última venta', 'Con otro valor agregarías dinero que nadie pagó.'],
['¿Cuántas vueltas da For i = 0 To 9?', '10', '9', '8', '11', 'Cuenta el 0 y el 9. Equivocarse por uno es muy común.']])]]
});
})();
