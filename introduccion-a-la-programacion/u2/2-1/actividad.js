/* Actividad 2.1 Cajas con etiqueta. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '2.1', unidad: "Unidad II. Fundamentos de la programación en Visual Basic", tema: "Variables y tipos de datos", titulo: "Cajas con etiqueta",
intro: 'Cada dato necesita la caja correcta. Elige tipos, predice conversiones y lee números sin que el programa se detenga.',
logro: 'Eliges el tipo de dato con criterio y conviertes con seguridad lo que escribe una persona.',
niveles: [
['La caja correcta', 'Etiquetador experto', 'Asigna un tipo a cada dato.', 'Pregunta qué valores son posibles y qué harás con ellos.', clasificar(['Integer|Enteros', 'Decimal|Decimales exactos', 'Double|Decimales aproximados', 'String|Texto', 'Boolean|Sí o no', 'Date|Fecha y hora'], [['Piezas en almacén', 0, 'Se cuentan y no tienen fracciones.'], ['Precio de un cuaderno', 1, 'El dinero exige exactitud en base diez.'], ['Temperatura de un sensor', 2, 'Una medida física ya es aproximada.'], ['Número de teléfono', 3, 'Identifica, no se suma, y puede iniciar con 0 o con +.'], ['¿El pedido está pagado?', 4, 'Solo hay dos respuestas.'], ['Entrega de un proyecto', 5, 'Date permite restar días y comparar.'], ['Código postal 06700', 3, 'Como número perdería el cero inicial.'], ['Saldo de una cuenta', 1, 'Es dinero: Decimal.'], ['Número de asistentes', 0, 'No hay medio asistente.'], ['¿Es socio?', 4, 'Verdadero o falso.']])],
['Predice la conversión', 'Balanza exacta', 'Calcula lo que guarda cada variable.', 'Resuelve a mano antes de contestar.', calcular([
['A la mitad exacta', consulta('Dim n As Integer = CInt(2.5)'), '¿Cuánto vale n?', 2, 'Cuando está justo a la mitad, busca el número par.', 'CInt redondea al par más cercano: 2.', 0], ['La mitad siguiente', consulta('Dim n As Integer = CInt(3.5)'), '¿Cuánto vale n?', 4, 'Los dos vecinos son 3 y 4. ¿Cuál es par?', 'El par más cercano es 4.', 0], ['Cortar hacia abajo', consulta('Dim n As Double = Math.Floor(7.9)'), '¿Cuánto vale n?', 7, 'Floor significa piso.', 'Math.Floor da el entero que está debajo: 7.', 0], ['Regla de facturación', consulta('Dim t As Decimal\nt = Math.Round(10.125D, 2, MidpointRounding.AwayFromZero)'), '¿Cuánto vale t?', 10.13, 'AwayFromZero se aleja del cero en la mitad exacta.', '10.125 está a la mitad y se aleja del cero: 10.13.', 0.001]])],
['Lectura segura', 'Puerta vigilada', 'Programa dos lecturas confiables.', 'Primero el tipo, después el rango y al final el cálculo.', programa([
{ t: 'Lee un precio sin fallar', guia: 'El programa se detiene si escriben texto. Usa Decimal.TryParse. Si el texto no es un número, o si no es mayor que cero, muestra Precio no válido. Si es correcto, muestra Precio: y el valor en moneda.', form: { titulo: 'Alta de producto', filas: [[['Label', 'lblPrecio', 'Precio:'], ['TextBox', 'txtPrecio', '']], [['Button', 'btnLeer', 'Aceptar']], [['Label', 'lblAviso', '']]] },
ini: V`Private Sub btnLeer_Click(sender As Object, e As EventArgs) Handles btnLeer.Click
    Dim precio As Decimal = CDec(txtPrecio.Text)
    lblAviso.Text = $"Precio: {precio:C2}"
End Sub`, sol: V`Private Sub btnLeer_Click(sender As Object, e As EventArgs) Handles btnLeer.Click
    Dim precio As Decimal
    If Decimal.TryParse(txtPrecio.Text, precio) AndAlso precio > 0D Then
        lblAviso.Text = $"Precio: {precio:C2}"
    Else
        lblAviso.Text = "Precio no válido"
    End If
End Sub`,
pruebas: [['38.5 muestra Precio: $38.50', async a => (await a.set({ txtPrecio: '38.5' }), await a.click('btnLeer'), a.t('lblAviso') === 'Precio: $38.50')], ['doce muestra Precio no válido', async a => (await a.set({ txtPrecio: 'doce' }), await a.click('btnLeer'), /no válido/i.test(a.t('lblAviso')))], ['-3 muestra Precio no válido', async a => (await a.set({ txtPrecio: '-3' }), await a.click('btnLeer'), /no válido/i.test(a.t('lblAviso')))], ['La caja vacía muestra Precio no válido', async a => (await a.click('btnLeer'), /no válido/i.test(a.t('lblAviso')))]],
pista: 'If Decimal.TryParse(txtPrecio.Text, precio) AndAlso precio > 0D Then', e: 'CDec produce una excepción con doce. TryParse responde False y tú decides qué hacer.' },
{ t: 'Declara con el tipo adecuado', guia: 'Presiona Ejecutar: Option Strict señala los errores uno por uno. Corrige los tipos hasta que compile. El teléfono debe conservar el cero y el total debe ser 77.00.', form: { titulo: 'Ficha', filas: [[['Button', 'btnFicha', 'Ver ficha']], [['Label', 'lblTelefono', '']], [['Label', 'lblTotal', '']]] },
ini: V`Private Sub btnFicha_Click(sender As Object, e As EventArgs) Handles btnFicha.Click
    Dim telefono As Integer = "0155501234"
    Dim precio As Decimal = 38.5
    Dim piezas As Integer = "2"
    lblTelefono.Text = telefono
    lblTotal.Text = $"{precio * piezas:N2}"
End Sub`, sol: V`Private Sub btnFicha_Click(sender As Object, e As EventArgs) Handles btnFicha.Click
    Dim telefono As String = "0155501234"
    Dim precio As Decimal = 38.5D
    Dim piezas As Integer = 2
    lblTelefono.Text = telefono
    lblTotal.Text = $"{precio * piezas:N2}"
End Sub`,
pruebas: [['El teléfono conserva el cero inicial', async a => (await a.click('btnFicha'), a.t('lblTelefono') === '0155501234')], ['El total es 77.00', async a => (await a.click('btnFicha'), a.t('lblTotal') === '77.00')], ['El precio sigue siendo Decimal', async (a, s) => /precio\s+As\s+Decimal/i.test(s)]],
pista: 'telefono es String. El literal decimal lleva la letra D: 38.5D. piezas va sin comillas.', e: 'Option Strict convirtió tres fallas futuras en avisos mientras escribes.' }])],
['Reto final', 'Maestro de tipos', 'Ocho preguntas de variables.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['¿Por qué 0.1 + 0.2 = 0.3 da False con Double?', 'Double guarda aproximaciones en base dos', 'La computadora no sabe sumar', 'Falta declarar una constante', 'El signo = solo asigna', '0.1 no tiene escritura exacta en base dos y queda un residuo diminuto.'],
['¿Qué tipo conviene para el dinero?', 'Decimal', 'Double', 'Integer', 'String', 'Trabaja en base diez y representa los centavos con exactitud.'],
['¿Qué declara Const IVA As Decimal = 0.16D?', 'Un valor que no cambia durante la ejecución', 'Una variable que se reinicia cada día', 'Un texto con el porcentaje', 'Una función que calcula el IVA', 'Si la tasa se modifica, se corrige en un solo lugar.'],
['¿Qué gana un proyecto con Option Strict On?', 'Avisa de conversiones peligrosas al escribir', 'Se ejecuta sin necesidad de compilar', 'Permite usar variables sin tipo', 'Traduce los mensajes al español', 'Los errores aparecen en tu escritorio y no frente al cliente.'],
['Declaras una variable dentro de un If. ¿Dónde existe?', 'Solo dentro de ese If', 'En todo el formulario', 'En todos los proyectos', 'En el procedimiento siguiente', 'Se llama ámbito. Usa siempre el más pequeño posible.'],
['CInt("doce") produce…', 'una excepción', 'el número 12', 'el número 0', 'el valor False', 'Para lo que escribe una persona conviene Integer.TryParse.'],
['¿Cuál es el mayor valor de un Integer?', 'Unos 2,147 millones', 'Unos 32 mil', '255', 'No tiene límite', 'Exactamente 2,147,483,647. Después ocurre un desbordamiento.'],
['¿Qué tipo darías a un código postal?', 'String', 'Integer', 'Double', 'Boolean', 'Nadie suma códigos postales y algunos empiezan con cero.']])]]
});
})();
