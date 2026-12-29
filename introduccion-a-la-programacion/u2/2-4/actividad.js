/* Actividad 2.4 Fábrica de funciones. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '2.4', unidad: "Unidad II. Fundamentos de la programación en Visual Basic", tema: "Procedimientos y funciones", titulo: "Fábrica de funciones",
intro: 'Una buena función hace una sola cosa, la hace bien y se puede probar. Construye las tuyas.',
logro: 'Divides un programa en piezas con nombre, entradas y salidas que se pueden probar.',
niveles: [
['Arma la función', 'Ensamblador', 'Ordena dos procedimientos.', 'Elige la línea que sigue.', ordenar([
['Función que devuelve el precio con IVA', 'Empieza la función', 'La función queda completa', 'Encabezado, cálculo, devolución y cierre.', [['Private Function ConIva(precio As Decimal) As Decimal', 'Dice qué recibe y qué tipo devuelve.'], ['    Dim total As Decimal = precio * 1.16D', 'Calcula con el parámetro, sin tocar controles.'], ['    Return Math.Round(total, 2)', 'Entrega el resultado y termina.'], ['End Function', 'Cierra la función.']]],
['Un botón que usa funciones', 'La persona hace clic', 'La persona ve el resultado', 'Leer, validar, calcular y mostrar.', [['Leer el texto de la caja', 'Es la entrada.'], ['Comprobar que sea un número válido', 'TryParse evita que se detenga.'], ['Llamar a Descuento(total)', 'La regla vive en la función.'], ['Mostrar el resultado en la etiqueta', 'La pantalla solo presenta.']]]])],
['¿Copia u original?', 'Vigilante de parámetros', 'Predice qué cambia.', 'ByVal entrega una copia. ByRef entrega la variable misma.', calcular([
['Con ByVal', consulta('Sub Duplicar(ByVal n As Integer)\n    n = n * 2\nEnd Sub\n\nDim x As Integer = 5\nDuplicar(x)'), '¿Cuánto vale x?', 5, 'Se modificó una copia.', 'x conserva su valor: 5.', 0], ['Con ByRef', consulta('Sub Duplicar(ByRef n As Integer)\n    n = n * 2\nEnd Sub\n\nDim x As Integer = 5\nDuplicar(x)\nDuplicar(x)'), '¿Cuánto vale x?', 20, 'Se llama dos veces.', '5 pasa a 10 y después a 20.', 0], ['Parámetro opcional', consulta('Function ConIva(p As Decimal,\n    Optional tasa As Decimal = 0.16D) As Decimal\n    Return p * (1 + tasa)\nEnd Function\n\nDim t = ConIva(100D, 0.08D)'), '¿Cuánto vale t?', 108, 'Aquí sí se envió la tasa.', '100 × 1.08 = 108. Sin el segundo dato sería 116.', 0], ['Return termina', consulta('Function Tarifa(edad As Integer) As Integer\n    If edad < 3 Then Return 0\n    If edad < 12 Then Return 45\n    Return 80\nEnd Function\n\nDim t = Tarifa(2) + Tarifa(12)'), '¿Cuánto vale t?', 80, '¿12 es menor que 12?', 'Tarifa(2) es 0 y Tarifa(12) es 80.', 0]])],
['Funciones con pruebas', 'Control de calidad', 'Escribe tres funciones.', 'Las pruebas llaman a tu función con distintos datos, sin abrir la ventana.', programa([
{ t: 'Descuento por volumen', guia: 'Completa Descuento: devuelve 15% del total desde $1,000, 10% desde $500, 5% desde $200 y cero en otro caso.', form: { titulo: 'Cobro', filas: [[['Label', 'lblTotal', 'Total:'], ['TextBox', 'txtTotal', '500']], [['Button', 'btnCobrar', 'Cobrar']], [['Label', 'lblPagar', '']]] },
ini: V`Private Function Descuento(total As Decimal) As Decimal
    Return 0D
End Function

Private Sub btnCobrar_Click(sender As Object, e As EventArgs) Handles btnCobrar.Click
    Dim total As Decimal
    If Decimal.TryParse(txtTotal.Text, total) Then
        lblPagar.Text = $"A pagar: {total - Descuento(total):C2}"
    End If
End Sub`, sol: V`Private Function Descuento(total As Decimal) As Decimal
    If total >= 1000D Then Return total * 0.15D
    If total >= 500D Then Return total * 0.1D
    If total >= 200D Then Return total * 0.05D
    Return 0D
End Function

Private Sub btnCobrar_Click(sender As Object, e As EventArgs) Handles btnCobrar.Click
    Dim total As Decimal
    If Decimal.TryParse(txtTotal.Text, total) Then
        lblPagar.Text = $"A pagar: {total - Descuento(total):C2}"
    End If
End Sub`,
pruebas: [...[[199.99, 0], [200, 10], [500, 50], [1000, 150], [1200, 180]].map(([x, r]) => [`Descuento(${x}) devuelve ${r}`, async a => Math.abs(await a.llama('Descuento', x) - r) < 0.001]), ['Con 500, el botón muestra $450.00', async a => (await a.click('btnCobrar'), a.t('lblPagar').includes('$450.00'))]],
pista: 'If total >= 1000D Then Return total * 0.15D, y así hasta el menor. Return termina la función.', e: 'La regla vive en un solo lugar. Si cambia, solo cambia esta función.' },
{ t: 'Edad correcta', guia: 'Escribe la función Edad, que recibe año, mes y día de nacimiento, y después año, mes y día de hoy. Si todavía no llega el cumpleaños, resta uno.', form: { titulo: 'Edad', filas: [[['Button', 'btnEdad', 'Probar 15/08/2008 al 01/03/2026']], [['Label', 'lblEdad', '']]] },
ini: V`Private Function Edad(aN As Integer, mN As Integer, dN As Integer,
                      aH As Integer, mH As Integer, dH As Integer) As Integer
    Return aH - aN
End Function

Private Sub btnEdad_Click(sender As Object, e As EventArgs) Handles btnEdad.Click
    lblEdad.Text = $"{Edad(2008, 8, 15, 2026, 3, 1)} años"
End Sub`, sol: V`Private Function Edad(aN As Integer, mN As Integer, dN As Integer,
                      aH As Integer, mH As Integer, dH As Integer) As Integer
    Dim anios As Integer = aH - aN
    If mH < mN OrElse (mH = mN AndAlso dH < dN) Then anios -= 1
    Return anios
End Function

Private Sub btnEdad_Click(sender As Object, e As EventArgs) Handles btnEdad.Click
    lblEdad.Text = $"{Edad(2008, 8, 15, 2026, 3, 1)} años"
End Sub`,
pruebas: [['Antes del cumpleaños: 17', async a => await a.llama('Edad', 2008, 8, 15, 2026, 3, 1) === 17], ['El día del cumpleaños: 18', async a => await a.llama('Edad', 2008, 8, 15, 2026, 8, 15) === 18], ['Un día antes: 17', async a => await a.llama('Edad', 2008, 8, 15, 2026, 8, 14) === 17], ['Meses después: 18', async a => await a.llama('Edad', 2008, 8, 15, 2026, 12, 1) === 18]],
pista: 'Resta uno si mH < mN, o si el mes es igual y dH < dN.', e: 'Como la fecha de hoy llega como parámetro, se puede probar con cualquier día.' },
{ t: 'Limpiar sin repetir', guia: 'Dos botones repiten las mismas tres líneas. Escribe un Sub llamado LimpiarFormulario que las contenga y llámalo desde ambos.', form: { titulo: 'Registro', filas: [[['TextBox', 'txtNombre', 'Ana'], ['TextBox', 'txtCorreo', 'ana@lumen.example']], [['Button', 'btnNuevo', 'Nuevo'], ['Button', 'btnCancelar', 'Cancelar']], [['Label', 'lblAviso', 'Captura en curso']]] },
ini: V`Private Sub btnNuevo_Click(sender As Object, e As EventArgs) Handles btnNuevo.Click
    txtNombre.Clear()
    txtCorreo.Clear()
    lblAviso.Text = ""
End Sub

Private Sub btnCancelar_Click(sender As Object, e As EventArgs) Handles btnCancelar.Click
    txtNombre.Clear()
    txtCorreo.Clear()
    lblAviso.Text = ""
End Sub`, sol: V`Private Sub LimpiarFormulario()
    txtNombre.Clear()
    txtCorreo.Clear()
    lblAviso.Text = ""
End Sub

Private Sub btnNuevo_Click(sender As Object, e As EventArgs) Handles btnNuevo.Click
    LimpiarFormulario()
End Sub

Private Sub btnCancelar_Click(sender As Object, e As EventArgs) Handles btnCancelar.Click
    LimpiarFormulario()
End Sub`,
pruebas: [['Existe LimpiarFormulario y vacía todo', async a => (await a.llama('LimpiarFormulario'), a.t('txtNombre') + a.t('txtCorreo') + a.t('lblAviso') === '')], ['Nuevo limpia', async a => (await a.click('btnNuevo'), a.t('txtNombre') + a.t('txtCorreo') === '')], ['Cancelar limpia', async a => (await a.click('btnCancelar'), a.t('txtNombre') + a.t('txtCorreo') === '')], ['Las líneas ya no están repetidas', async (a, s) => (s.match(/txtNombre\.Clear/gi) || []).length === 1]],
pista: 'Private Sub LimpiarFormulario() … End Sub. En cada botón queda una sola línea: LimpiarFormulario()', e: 'Si mañana agregas un campo, lo limpias en un solo lugar.' }])],
['Reto final', 'Jefe de fábrica', 'Ocho preguntas de funciones.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['¿Qué distingue a una Function de un Sub?', 'Devuelve un valor', 'Es más rápida', 'No recibe parámetros', 'Solo funciona con botones', 'El Sub ejecuta acciones; la Function entrega un resultado.'],
['¿Qué recibe un parámetro ByVal?', 'Una copia del valor', 'La variable original', 'El nombre de la variable', 'El tipo del dato', 'Cambiarlo dentro no afecta al original.'],
['¿Por qué Integer.TryParse usa ByRef?', 'Para entregar el número además de True o False', 'Para ahorrar memoria del disco', 'Para evitar usar paréntesis', 'Para aceptar cualquier texto', 'Una función devuelve un solo valor; el segundo sale por referencia.'],
['¿Cuál es el mejor nombre para una función?', 'CalcularDescuento', 'Proceso1', 'HacerTodoYGuardar', 'x2', 'Dice qué hace, y hace una sola cosa.'],
['Una función fácil de probar…', 'recibe todo por parámetros', 'lee cajas de texto', 'muestra mensajes', 'usa la fecha del equipo por dentro', 'Así se puede llamar con cualquier dato, sin abrir la ventana.'],
['¿Qué ocurre después de Return dentro de una función?', 'La función termina', 'La función se repite', 'Se ejecuta la línea siguiente', 'Se cierra el programa', 'Lo que está debajo ya no se ejecuta.'],
['¿Qué permite Optional tasa As Decimal = 0.16D?', 'Llamar a la función sin enviar la tasa', 'Borrar la tasa al terminar', 'Enviar un texto como tasa', 'Cambiar la tasa del formulario', 'Si se omite, usa 0.16.'],
['La fórmula del IVA está copiada en nueve formularios. ¿Qué conviene?', 'Una sola función compartida', 'Un comentario en cada copia', 'Nueve funciones iguales', 'Un botón para corregirlas', 'Un cambio de tasa tocaría un solo lugar.']])]]
});
})();
