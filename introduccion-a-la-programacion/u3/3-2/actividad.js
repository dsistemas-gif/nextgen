/* Actividad 3.2 Menú del día. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '3.2', unidad: "Unidad III. Interfaces gráficas de usuario", tema: "Controles avanzados: listas, combos y menús", titulo: "Menú del día",
intro: 'El control correcto evita errores antes de que ocurran. Elige, repara y programa listas que suman.',
logro: 'Eliges controles con criterio y mantienes una lista y su total siempre de acuerdo.',
niveles: [
['Carta de controles', 'Elección del chef', 'Relaciona casos reales con controles.', 'Piensa cuántas opciones hay y cuántas se pueden elegir.', clasificar(['RadioButton|Una de pocas', 'ComboBox|Una de muchas', 'CheckBox|Sí o no por separado', 'NumericUpDown|Cantidad con límites', 'DateTimePicker|Fecha', 'DataGridView|Registros'], [['Forma de pago: efectivo o tarjeta', 0, 'Son pocas opciones, visibles y excluyentes.'], ['Estado de la república', 1, 'Son 32: una lista desplegable ahorra espacio.'], ['Ingredientes extra: queso, aguacate, tocino', 2, 'Cada uno se activa por su cuenta.'], ['Piezas, de 1 a 99', 3, 'Ya entrega un número dentro del rango.'], ['Día de la entrega', 4, 'Entrega una fecha válida.'], ['Consultar los pedidos del día', 5, 'Muestra filas y columnas.'], ['Tamaño: chico, mediano o grande', 0, 'Se ven las tres y se elige una.'], ['Producto de un catálogo de 200', 1, 'Con DropDownList solo se puede elegir uno existente.'], ['Acepta recibir promociones', 2, 'Es una sola respuesta de sí o no.']])],
['El pedido descompuesto', 'Mecánico de listas', 'Encuentra errores en dos fragmentos.', 'Toca las líneas que producen la falla descrita.', encontrar([
{ t: 'El programa se detiene si nadie eligió producto y el total no baja al quitar', html: lineas(['Private Sub btnQuitar_Click(sender As Object, e As EventArgs) Handles btnQuitar.Click', '    Dim i = lstPedido.SelectedIndex', 'a:    If i = 0 Then Return', '    lstPedido.Items.RemoveAt(i)', 'b:    importes.Clear()', '    lblTotal.Text = $"Total: {importes.Sum():C2}"', 'End Sub']), fallas: { a: { n: 'Sin selección vale -1, no 0', e: 'El 0 es el primer elemento. Así falla sin selección y además impide quitar el primero.' }, b: { n: 'Borra todos los importes', e: 'Debe ser importes.RemoveAt(i), para que ambas listas sigan de acuerdo.' } }, bien: 'Esa línea está bien.' },
{ t: 'Al agregar, el combo permite escribir cualquier cosa y el índice se sale de la lista', html: lineas(['Private Sub Pedido_Load(sender As Object, e As EventArgs) Handles MyBase.Load', 'a:    cboProducto.DropDownStyle = ComboBoxStyle.DropDown', '    cboProducto.Items.Add("Cuaderno")', '    cboProducto.Items.Add("Pluma")', '    cboProducto.Items.Add("Mochila")', 'b:    cboProducto.SelectedIndex = 3', 'End Sub']), fallas: { a: { n: 'DropDown permite escribir', e: 'DropDownList obliga a elegir una opción del catálogo.' }, b: { n: 'La posición 3 no existe', e: 'Hay tres elementos y sus posiciones son 0, 1 y 2.' } }, bien: 'Esa línea agrega bien la opción.' }])],
['Listas que suman', 'Pedido perfecto', 'Programa un catálogo y su total.', 'La lista visible y la lista de importes deben cambiar juntas.', programa([
{ t: 'Agrega al pedido', guia: 'Si no hay producto elegido, no hagas nada. Si lo hay, agrega a lstPedido un renglón como 2 x Pluma y suma el importe al total. Los precios están en el diccionario.', form: { titulo: 'Pedido', filas: [[['ComboBox', 'cboProducto', '', { items: ['Cuaderno', 'Pluma', 'Mochila'] }], ['NumericUpDown', 'nudCantidad', '', { value: 1, minimum: 1, maximum: 99 }]], [['Button', 'btnAgregar', 'Agregar']], [['ListBox', 'lstPedido', '']], [['Label', 'lblTotal', 'Total: $0.00']]] },
ini: V`Private ReadOnly precios As New Dictionary(Of String, Decimal) From {
    {"Cuaderno", 38.5D}, {"Pluma", 9D}, {"Mochila", 420D}}
Private total As Decimal = 0D

Private Sub btnAgregar_Click(sender As Object, e As EventArgs) Handles btnAgregar.Click
    Dim nombre As String = cboProducto.SelectedItem.ToString()

End Sub`, sol: V`Private ReadOnly precios As New Dictionary(Of String, Decimal) From {
    {"Cuaderno", 38.5D}, {"Pluma", 9D}, {"Mochila", 420D}}
Private total As Decimal = 0D

Private Sub btnAgregar_Click(sender As Object, e As EventArgs) Handles btnAgregar.Click
    If cboProducto.SelectedIndex = -1 Then Return
    Dim nombre As String = cboProducto.SelectedItem.ToString()
    lstPedido.Items.Add($"{nudCantidad.Value} x {nombre}")
    total += precios(nombre) * nudCantidad.Value
    lblTotal.Text = $"Total: {total:C2}"
End Sub`,
pruebas: [['Sin producto elegido no agrega nada', async a => (await a.click('btnAgregar'), a.items('lstPedido').length === 0)], ['2 plumas agregan el renglón 2 x Pluma', async a => (await a.set({ cboProducto: 1, nudCantidad: 2 }), await a.click('btnAgregar'), a.items('lstPedido')[0]?.startsWith('2 x Pluma'))], ['2 cuadernos y 3 plumas suman $104.00', async a => (await a.set({ cboProducto: 0, nudCantidad: 2 }), await a.click('btnAgregar'), await a.set({ cboProducto: 1, nudCantidad: 3 }), await a.click('btnAgregar'), a.t('lblTotal').includes('$104.00'))]],
pista: 'Empieza con If cboProducto.SelectedIndex = -1 Then Return. El precio es precios(nombre).', e: 'El diccionario relaciona cada nombre con su precio, sin una cadena de If.' },
{ t: 'Quita del pedido', guia: 'Quita el renglón elegido de lstPedido y su importe de la lista importes. Después muestra el total nuevo. Si no hay selección, no hagas nada.', form: { titulo: 'Pedido', filas: [[['ListBox', 'lstPedido', '', { items: ['2 x Cuaderno', '3 x Pluma', '1 x Mochila'] }]], [['Button', 'btnQuitar', 'Quitar']], [['Label', 'lblTotal', 'Total: $524.00']]] },
ini: V`Private importes As New List(Of Decimal) From {77D, 27D, 420D}

Private Sub btnQuitar_Click(sender As Object, e As EventArgs) Handles btnQuitar.Click
    Dim i As Integer = lstPedido.SelectedIndex

    lblTotal.Text = $"Total: {importes.Sum():C2}"
End Sub`, sol: V`Private importes As New List(Of Decimal) From {77D, 27D, 420D}

Private Sub btnQuitar_Click(sender As Object, e As EventArgs) Handles btnQuitar.Click
    Dim i As Integer = lstPedido.SelectedIndex
    If i = -1 Then Return
    importes.RemoveAt(i)
    lstPedido.Items.RemoveAt(i)
    lblTotal.Text = $"Total: {importes.Sum():C2}"
End Sub`,
pruebas: [['Sin selección no falla ni quita', async a => (await a.click('btnQuitar'), a.items('lstPedido').length === 3)], ['Quitar el primero deja $447.00', async a => (await a.set({ lstPedido: 0 }), await a.click('btnQuitar'), a.items('lstPedido').length === 2 && a.t('lblTotal').includes('$447.00'))], ['Quitar el último deja $104.00', async a => (await a.set({ lstPedido: 2 }), await a.click('btnQuitar'), a.t('lblTotal').includes('$104.00'))], ['Se pueden quitar todos', async a => { for (let j = 0; j < 3; j++) { await a.set({ lstPedido: 0 }); await a.click('btnQuitar'); } return a.items('lstPedido').length === 0 && a.t('lblTotal').includes('$0.00'); }]],
pista: 'Comprueba i = -1 y usa RemoveAt(i) en las dos listas.', e: 'La posición i de una lista corresponde a la posición i de la otra.' }])],
['Reto final', 'Maestro de listas', 'Ocho preguntas de controles avanzados.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['¿Cuánto vale SelectedIndex cuando no hay selección?', '-1', '0', '1', 'Nothing', 'El 0 es la posición del primer elemento.'],
['Una lista tiene 5 elementos. ¿Cuál es la última posición?', '4', '5', '6', '1', 'Las posiciones empiezan en cero.'],
['¿Qué valor de DropDownStyle impide escribir opciones nuevas?', 'DropDownList', 'DropDown', 'Simple', 'Fixed', 'Así el dato siempre pertenece al catálogo.'],
['¿Qué entrega NumericUpDown.Value?', 'Un Decimal dentro de los límites', 'Un texto que hay que convertir', 'Un Boolean', 'La posición elegida', 'Por eso no hace falta TryParse.'],
['Dos grupos de RadioButton deben ser independientes. ¿Qué haces?', 'Los pones en contenedores distintos', 'Les cambias el color', 'Los nombras igual', 'Usas un solo grupo', 'Los que comparten contenedor se excluyen entre sí.'],
['¿Qué control muestra información en la parte inferior de la ventana?', 'StatusStrip', 'MenuStrip', 'ContextMenuStrip', 'ComboBox', 'Es ideal para avisos que no piden decisión.'],
['Un diccionario relaciona…', 'una clave con un valor', 'dos ventanas', 'un color con un control', 'una lista con un archivo', 'Por ejemplo, el nombre de un producto con su precio.'],
['En 900 reservaciones hay 23 formas de escribir doble. ¿Qué lo habría evitado?', 'Una lista cerrada de opciones', 'Una caja de texto más grande', 'Un mensaje de bienvenida', 'Un botón de otro color', 'Elegir de un catálogo evita las variantes.']])]]
});
})();
