/* Actividad 5.2 Imprenta digital. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '5.2', unidad: "Unidad V. Desarrollo de aplicaciones con Visual Basic", tema: "Desarrollo de reportes", titulo: "Imprenta digital",
intro: 'Un reporte útil contesta una pregunta. Organiza sus partes, calcula sus páginas y programa sus subtotales.',
logro: 'Diseñas reportes con propósito, calculas páginas y programas cortes por categoría.',
niveles: [
['Cada dato en su sección', 'Diagramador', 'Coloca los elementos.', 'Imagina el reporte de ventas de la Papelería Lumen.', clasificar(['Encabezado|Identifica', 'Detalle|Renglones', 'Grupo|Corte con subtotal', 'Resumen|Contesta', 'Pie|Numera'], [['Ventas del 1 al 15 de diciembre de 2026', 0, 'El periodo evita confusiones.'], ['Cuaderno, 40 piezas, $1,540.00', 1, 'Es un renglón de datos.'], ['Subtotal Escritura: $2,350.00', 2, 'Aparece al cambiar de categoría.'], ['Total del periodo: $4,870.00', 3, 'Reúne todo.'], ['Página 2 de 3', 4, 'Permite ordenar las hojas.'], ['Papelería Lumen, emitido el 16 de diciembre', 0, 'Dice de quién es y cuándo se hizo.'], ['12% más que la quincena anterior', 3, 'La comparación da sentido al total.'], ['Pluma, 90 piezas, $810.00', 1, 'Otro renglón de datos.']])],
['¿Cuántas hojas?', 'Impresor precavido', 'Calcula páginas y renglones.', 'La última hoja puede quedar incompleta, pero cuenta como hoja.', calcular([
['Sesenta renglones', '<p>El reporte tiene 60 renglones y en cada hoja caben 42.</p>', '¿Cuántas hojas se necesitan?', 2, 'Divide y redondea hacia arriba.', '60 / 42 = 1.43. Hacen falta 2 hojas.', 0], ['La segunda hoja', '<p>Son los mismos 60 renglones, con 42 por hoja.</p>', '¿Cuántos renglones tiene la última hoja?', 18, 'Usa Mod.', '60 Mod 42 = 18.', 0], ['Justo en la orilla', '<p>Ahora hay 84 renglones y caben 42.</p>', '¿Cuántas hojas se necesitan?', 2, '¿Sobra algún renglón?', '84 / 42 = 2 exactas. Una hoja extra saldría en blanco.', 0], ['Con espacio para el encabezado', '<p>Hay 200 renglones. En cada hoja caben 45 líneas, pero el encabezado y el pie ocupan 5.</p>', '¿Cuántas hojas se necesitan?', 5, 'Quedan 40 líneas útiles.', '200 / 40 = 5 hojas.', 0]])],
['Subtotales por categoría', 'Contador de cortes', 'Programa el resumen del reporte.', 'Las ventas ya vienen ordenadas por categoría.', programa([
{ t: 'Suma por categoría', guia: 'Recorre las ventas y acumula el importe de cada categoría en el diccionario. Después agrega a lstReporte un renglón por categoría, como Escritura: $2,350.00, y muestra el total general.', archivos: { 'ventas.csv': 'Escritura,Cuaderno,1540.00\nEscritura,Pluma,810.00\nMochilas,Mochila,2520.00\n' }, form: { titulo: 'Reporte de ventas', filas: [[['Button', 'btnGenerar', 'Generar']], [['ListBox', 'lstReporte', '']], [['Label', 'lblTotal', '']]] },
ini: V`Private Sub btnGenerar_Click(sender As Object, e As EventArgs) Handles btnGenerar.Click
    Dim sumas As New Dictionary(Of String, Decimal)
    Dim total As Decimal = 0D
    lstReporte.Items.Clear()
    For Each renglon In File.ReadAllLines("ventas.csv")
        Dim campos = renglon.Split(","c)
        Dim categoria As String = campos(0)
        Dim importe As Decimal = Decimal.Parse(campos(2))
        If Not sumas.ContainsKey(categoria) Then sumas.Add(categoria, 0D)
        ' Acumula aquí

    Next
    For Each par In sumas
        lstReporte.Items.Add($"{par.Key}: {par.Value:C2}")
    Next
    lblTotal.Text = $"Total: {total:C2}"
End Sub`, sol: V`Private Sub btnGenerar_Click(sender As Object, e As EventArgs) Handles btnGenerar.Click
    Dim sumas As New Dictionary(Of String, Decimal)
    Dim total As Decimal = 0D
    lstReporte.Items.Clear()
    For Each renglon In File.ReadAllLines("ventas.csv")
        Dim campos = renglon.Split(","c)
        Dim categoria As String = campos(0)
        Dim importe As Decimal = Decimal.Parse(campos(2))
        If Not sumas.ContainsKey(categoria) Then sumas.Add(categoria, 0D)
        sumas(categoria) += importe
        total += importe
    Next
    For Each par In sumas
        lstReporte.Items.Add($"{par.Key}: {par.Value:C2}")
    Next
    lblTotal.Text = $"Total: {total:C2}"
End Sub`,
pruebas: [['Escritura suma $2,350.00', async a => (await a.click('btnGenerar'), a.items('lstReporte').includes('Escritura: $2,350.00'))], ['Mochilas suma $2,520.00', async a => (await a.click('btnGenerar'), a.items('lstReporte').includes('Mochilas: $2,520.00'))], ['El total es $4,870.00', async a => (await a.click('btnGenerar'), a.t('lblTotal').includes('$4,870.00'))], ['Generar dos veces no duplica', async a => (await a.click('btnGenerar', 'btnGenerar'), a.items('lstReporte').length === 2 && a.t('lblTotal').includes('$4,870.00'))]],
pista: 'Dentro del ciclo: sumas(categoria) += importe y total += importe.', e: 'La suma de los subtotales coincide con el total. Esa comprobación debe estar en todo reporte.' },
{ t: 'Páginas necesarias', guia: 'Escribe la función Paginas, que recibe el número de renglones y cuántos caben por hoja. Con cero renglones devuelve 1, porque se imprime la hoja con el aviso Sin datos.', form: { titulo: 'Páginas', filas: [[['TextBox', 'txtRenglones', '60'], ['Button', 'btnPaginas', 'Calcular']], [['Label', 'lblPaginas', '']]] },
ini: V`Private Function Paginas(renglones As Integer, porHoja As Integer) As Integer
    Return renglones \ porHoja
End Function

Private Sub btnPaginas_Click(sender As Object, e As EventArgs) Handles btnPaginas.Click
    lblPaginas.Text = $"{Paginas(CInt(txtRenglones.Text), 42)} páginas"
End Sub`, sol: V`Private Function Paginas(renglones As Integer, porHoja As Integer) As Integer
    If renglones = 0 Then Return 1
    Return (renglones + porHoja - 1) \ porHoja
End Function

Private Sub btnPaginas_Click(sender As Object, e As EventArgs) Handles btnPaginas.Click
    lblPaginas.Text = $"{Paginas(CInt(txtRenglones.Text), 42)} páginas"
End Sub`,
pruebas: [[60, 42, 2], [42, 42, 1], [43, 42, 2], [1, 42, 1], [0, 42, 1]].map(([r, h, p]) => [`${r} renglones, ${h} por hoja: ${p}`, async a => await a.llama('Paginas', r, h) === p]),
pista: 'Suma porHoja - 1 antes de la división entera y atiende el caso cero al principio.', e: 'Probaste los que caben exactos, uno más y ninguno: ahí se esconden los errores.' }])],
['Reto final', 'Editor de reportes', 'Ocho preguntas de reportes.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['¿Qué se define antes de programar un reporte?', 'Quién lo lee y qué decidirá', 'El color de la portada', 'La marca de la impresora', 'El tamaño del logotipo', 'La decisión indica qué columnas sobran.'],
['¿Qué evento se produce por cada hoja?', 'PrintPage', 'BeginPrint', 'Click', 'Load', 'Ahí se dibuja con e.Graphics.'],
['¿Qué hace e.HasMorePages = True?', 'Pide otra hoja', 'Termina la impresión', 'Imprime dos copias', 'Cambia a color', 'Si se olvida, solo sale la primera.'],
['¿Para qué se usa BeginPrint en el ejemplo del libro?', 'Para reiniciar la posición antes de imprimir', 'Para elegir la letra', 'Para cerrar el documento', 'Para guardar en PDF', 'Sin ese reinicio, la segunda impresión saldría en blanco.'],
['¿Qué permite revisar sin gastar papel?', 'PrintPreviewDialog', 'OpenFileDialog', 'ColorDialog', 'MessageBox', 'Muestra las páginas en pantalla.'],
['¿Qué límite tiene el control Report Viewer de Microsoft?', 'Es para .NET Framework', 'Solo imprime en negro', 'No admite tablas', 'Requiere internet', 'En .NET 10 conviene otra ruta.'],
['La dueña quiere analizar las ventas en Excel. ¿Qué formato le entregas?', 'CSV', 'Una fotografía', 'Un ticket', 'Un archivo .dll', 'Cada renglón se convierte en una fila.'],
['Pedidos por surtir hoy es un reporte…', 'operativo', 'de análisis', 'documental', 'de control anual', 'Lo usa quien trabaja en ese momento.']])]]
});
})();
