/* Actividad 1.2 Taller de controles. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '1.2', unidad: "Unidad I. Introducción a Visual Basic", tema: "Controles básicos: botones, etiquetas y cajas de texto", titulo: "Taller de controles",
intro: 'Tres piezas arman casi cualquier formulario. Elige bien cada una, ponles nombres claros y haz que respondan.',
logro: 'Eliges el control adecuado, lo nombras con claridad y conviertes texto en números sin detener el programa.',
niveles: [
['Elige la pieza', 'Buen ojo', 'Asigna un control a cada necesidad.', 'Piensa si la persona lee, escribe o actúa.', clasificar(['Label|Muestra', 'TextBox|Recibe', 'Button|Actúa'], [['Mostrar el total a pagar', 0, 'La persona lo lee y no debe cambiarlo.'], ['Escribir el nombre del cliente', 1, 'Recibe texto del teclado.'], ['Guardar el registro', 2, 'Inicia una acción.'], ['Rotular el campo Teléfono', 0, 'Un rótulo explica qué se pide.'], ['Capturar un comentario de varios renglones', 1, 'Con Multiline en True admite varios renglones.'], ['Limpiar el formulario', 2, 'Es un verbo: algo ocurrirá.'], ['Avisar que falta un dato, junto al campo', 0, 'Es un mensaje de solo lectura.'], ['Cancelar la captura', 2, 'La persona decide salir.']])],
['Revisión de nombres', 'Nombres claros', 'Encuentra lo que confunde.', 'Toca cada nombre o texto que dificulta entender el formulario. Lo que está bien no lo toques.', encontrar([
{ t: 'Formulario de registro de clientes', html: ficha([['Control', 'Nombre en el código', 'Texto en pantalla'], ['Label', 'lblNombre', 'Nombre:'], ['TextBox', 'a:TextBox7', '(vacío)'], ['TextBox', 'txtCorreo', '(vacío)'], ['Button', 'b:Button1', 'Guardar'], ['Button', 'btnCancelar', 'c:OK']]), fallas: { a: { n: 'TextBox7 no dice qué guarda', e: 'txtNombre indica el tipo de control y su función.' }, b: { n: 'Button1 no dice qué hace', e: 'btnGuardar se entiende sin abrir el diseñador.' }, c: { n: 'El texto contradice al botón', e: 'Un botón que cancela debe decir Cancelar. OK haría creer que acepta.' } }, bien: 'Ese dato es claro: dice el tipo o la función.' },
{ t: 'Calculadora de propinas', html: ficha([['Control', 'Nombre en el código', 'Texto en pantalla'], ['Label', 'lblCuenta', 'a:Dato 1'], ['TextBox', 'txtCuenta', '(vacío)'], ['Label', 'lblPropina', 'Propina en %:'], ['TextBox', 'b:btnPropina', '(vacío)'], ['Button', 'btnCalcular', 'c:Presione aquí'], ['Label', 'd:x', '$0.00']]), fallas: { a: { n: 'Dato 1 no explica qué escribir', e: 'Cuenta total: es un rótulo que se entiende solo.' }, b: { n: 'El prefijo miente', e: 'btn anuncia un botón y es una caja de texto. Debe ser txtPropina.' }, c: { n: 'El botón no dice qué ocurrirá', e: 'Usa un verbo: Calcular.' }, d: { n: 'x no significa nada', e: 'lblTotal dice que es una etiqueta y qué muestra.' } }, bien: 'Esa parte se entiende bien.' }])],
['Formularios que responden', 'Primera aplicación', 'Programa un saludo y un cálculo.', 'Lee lo que escribe la persona, compruébalo y responde.', programa([
{ t: 'El saludo personalizado', guia: 'Si la caja tiene un nombre, lblSaludo debe decir ¡Hola, seguido del nombre. Si está vacía o solo tiene espacios, debe pedirlo con el texto Escribe tu nombre.', form: { titulo: 'Mi primera aplicación', filas: [[['Label', 'lblNombre', 'Tu nombre:'], ['TextBox', 'txtNombre', '']], [['Button', 'btnSaludar', 'Saludar']], [['Label', 'lblSaludo', '']]] },
ini: V`Private Sub btnSaludar_Click(sender As Object, e As EventArgs) Handles btnSaludar.Click
    Dim nombre As String = txtNombre.Text.Trim()
    lblSaludo.Text = "¡Hola!"
End Sub`, sol: V`Private Sub btnSaludar_Click(sender As Object, e As EventArgs) Handles btnSaludar.Click
    Dim nombre As String = txtNombre.Text.Trim()
    If nombre = "" Then
        lblSaludo.Text = "Escribe tu nombre"
        txtNombre.Focus()
    Else
        lblSaludo.Text = $"¡Hola, {nombre}!"
    End If
End Sub`,
pruebas: [['Con Marta responde ¡Hola, Marta!', async a => (await a.set({ txtNombre: 'Marta' }), await a.click('btnSaludar'), /hola.*marta/i.test(a.t('lblSaludo')))], ['Con la caja vacía pide el nombre', async a => (await a.click('btnSaludar'), /escribe tu nombre/i.test(a.t('lblSaludo')))], ['Con solo espacios también lo pide', async a => (await a.set({ txtNombre: '   ' }), await a.click('btnSaludar'), /escribe tu nombre/i.test(a.t('lblSaludo')))]],
pista: 'Usa If nombre = "" Then … Else … End If. Une el nombre con interpolación: $"¡Hola, {nombre}!"', e: 'Trim quita los espacios de los extremos. Así, tres espacios cuentan como caja vacía.' },
{ t: 'Precio con IVA', guia: 'Convierte txtPrecio con Decimal.TryParse. Si es un número, muestra el precio con 16% de IVA en formato de moneda. Si no lo es, muestra Escribe un precio.', form: { titulo: 'Precio final', filas: [[['Label', 'lblPrecio', 'Precio:'], ['TextBox', 'txtPrecio', '']], [['Button', 'btnCalcular', 'Calcular']], [['Label', 'lblTotal', '']]] },
ini: V`Private Sub btnCalcular_Click(sender As Object, e As EventArgs) Handles btnCalcular.Click
    Dim precio As Decimal
    lblTotal.Text = $"{precio * 1.16D:C2}"
End Sub`, sol: V`Private Sub btnCalcular_Click(sender As Object, e As EventArgs) Handles btnCalcular.Click
    Dim precio As Decimal
    If Decimal.TryParse(txtPrecio.Text, precio) Then
        lblTotal.Text = $"{precio * 1.16D:C2}"
    Else
        lblTotal.Text = "Escribe un precio"
    End If
End Sub`,
pruebas: [['100 muestra $116.00', async a => (await a.set({ txtPrecio: '100' }), await a.click('btnCalcular'), a.t('lblTotal').includes('$116.00'))], ['45.50 muestra $52.78', async a => (await a.set({ txtPrecio: '45.50' }), await a.click('btnCalcular'), a.t('lblTotal').includes('$52.78'))], ['doce no detiene el programa y pide un precio', async a => (await a.set({ txtPrecio: 'doce' }), await a.click('btnCalcular'), /escribe un precio/i.test(a.t('lblTotal')))]],
pista: 'If Decimal.TryParse(txtPrecio.Text, precio) Then. La función responde True o False y guarda el número en precio.', e: 'TryParse hace dos cosas: informa si pudo convertir y entrega el número.' }])],
['Reto final', 'Constructor de formularios', 'Ocho preguntas de controles.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['txtEdad muestra 25. ¿Qué entrega txtEdad.Text?', 'La cadena "25"', 'El entero 25', 'El decimal 25.0', 'El valor True', 'Text siempre es String, aunque parezca un número.'],
['Si unes "25" con "5" usando &, obtienes…', '"255"', '30', '"30"', 'un error al compilar', 'El operador & une textos, no suma.'],
['¿Qué prefijo corresponde a una caja de texto?', 'txt', 'btn', 'lbl', 'frm', 'txt viene de TextBox. Ayuda a saber qué es sin ir al diseñador.'],
['¿Qué texto conviene a un botón?', 'Un verbo que diga qué ocurrirá', 'El nombre de la variable', 'Un número consecutivo', 'El nombre del programador', 'Guardar, Calcular o Limpiar anuncian la acción.'],
['PlaceholderText sirve para…', 'mostrar una pista que desaparece al escribir', 'guardar el texto en un archivo', 'traducir el texto a otro idioma', 'convertir el texto en número', 'No sustituye a la etiqueta, porque deja de verse cuando hay datos.'],
['Alguien escribe doce y presiona Calcular. ¿Qué hace Decimal.TryParse?', 'Devuelve False y el programa sigue', 'Devuelve 12', 'Cierra la ventana', 'Borra la caja de texto', 'Por eso se prefiere para lo que escribe una persona.'],
['¿Qué muestra $"{1234.5D:C2}" en un equipo configurado en español de México?', '$1,234.50', '1234.5', '1234.5 C2', '$1,235', 'C2 da formato de moneda con dos decimales.'],
['¿Qué propiedad define el recorrido de la tecla Tab?', 'TabIndex', 'Text', 'Visible', 'MaxLength', 'Un orden equivocado hace perder tiempo en cada captura.']])]]
});
})();
