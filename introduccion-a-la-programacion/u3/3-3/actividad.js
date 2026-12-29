/* Actividad 3.3 Teclas y clics. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '3.3', unidad: "Unidad III. Interfaces gráficas de usuario", tema: "Manejo de eventos de ratón y teclado", titulo: "Teclas y clics",
intro: 'Cada tecla y cada movimiento del ratón producen avisos. Aprende su orden y decide qué dejar pasar.',
logro: 'Conoces el orden de los eventos de entrada y filtras la captura sin confiar solo en el teclado.',
niveles: [
['El orden de los avisos', 'Cronista de eventos', 'Ordena teclado y ratón.', 'Elige el evento que sigue.', ordenar([
['Presionas y sueltas la tecla A en una caja de texto', 'El dedo baja', 'El dedo sube y todo termina', 'Primero la tecla física, luego el carácter y al final se suelta.', [['KeyDown', 'Se presionó una tecla física.'], ['KeyPress', 'La tecla produjo el carácter a.'], ['TextChanged', 'El carácter entró y el texto cambió.'], ['KeyUp', 'La tecla se soltó.']]],
['Haces clic en un botón con el ratón', 'El puntero está sobre el botón', 'El botón del ratón quedó libre', 'Click ocurre antes de MouseUp.', [['MouseDown', 'Se presionó el botón del ratón.'], ['Click', 'La acción principal.'], ['MouseClick', 'Agrega posición y botón usado.'], ['MouseUp', 'Se soltó.']]]])],
['¿Qué evento necesitas?', 'Oído fino', 'Elige el evento para cada tarea.', 'Pregúntate si te importa la tecla, el carácter o el puntero.', clasificar(['KeyDown|Tecla física', 'KeyPress|Carácter', 'MouseMove|Puntero en movimiento', 'MouseClick|Clic con posición'], [['Mover una figura con las flechas', 0, 'Las flechas no producen carácter.'], ['Aceptar solo dígitos en una caja', 1, 'e.KeyChar trae el carácter y e.Handled lo descarta.'], ['Dibujar mientras se arrastra', 2, 'Ocurre muchas veces por segundo.'], ['Saber si el clic fue con el botón derecho', 3, 'e.Button lo indica.'], ['Abrir la ayuda con F1', 0, 'Las teclas de función solo llegan a KeyDown y KeyUp.'], ['Convertir a mayúsculas lo que se escribe', 1, 'Interesa el carácter.'], ['Detectar Ctrl+N', 0, 'e.Control y e.KeyCode informan la combinación.'], ['Marcar un punto en un mapa', 3, 'e.X y e.Y dan la posición.']])],
['Teclas en vivo', 'Guardián del teclado', 'Programa un detector y un filtro.', 'Después de ejecutar, haz clic en la caja y escribe para ver tus eventos.', programa([
{ t: 'Detector de teclas', guia: 'En KeyDown muestra en lblTecla el nombre de la tecla con e.KeyCode.ToString(). Si presionan F2, borra la caja y muestra Caja limpia.', form: { titulo: 'Detector', filas: [[['TextBox', 'txtPrueba', '']], [['Label', 'lblTecla', 'Presiona una tecla']]] },
ini: V`Private Sub Detectar(sender As Object, e As KeyEventArgs) Handles txtPrueba.KeyDown
    lblTecla.Text = "Una tecla"
End Sub`, sol: V`Private Sub Detectar(sender As Object, e As KeyEventArgs) Handles txtPrueba.KeyDown
    If e.KeyCode = Keys.F2 Then
        txtPrueba.Clear()
        lblTecla.Text = "Caja limpia"
    Else
        lblTecla.Text = e.KeyCode.ToString()
    End If
End Sub`,
pruebas: [['Al presionar A muestra A', async a => (await a.dispara(a.g('txtPrueba'), 'keydown', { keycode: 'A' }), a.t('lblTecla') === 'A')], ['La flecha izquierda muestra Left', async a => (await a.dispara(a.g('txtPrueba'), 'keydown', { keycode: 'Left' }), a.t('lblTecla') === 'Left')], ['F2 limpia la caja y avisa', async a => (await a.set({ txtPrueba: 'abc' }), await a.dispara(a.g('txtPrueba'), 'keydown', { keycode: 'F2' }), a.t('txtPrueba') === '' && a.t('lblTecla') === 'Caja limpia')]],
pista: 'Compara e.KeyCode = Keys.F2. En otro caso asigna e.KeyCode.ToString().', e: 'Las flechas aparecen porque KeyDown informa teclas físicas, no caracteres.' },
{ t: 'Teléfono: solo diez dígitos', guia: 'En KeyPress descarta lo que no sea dígito ni tecla de control. Como el texto se puede pegar, btnGuardar debe comprobar que haya diez caracteres y que todos sean dígitos.', form: { titulo: 'Contacto', filas: [[['Label', 'lblTelefono', 'Teléfono:'], ['TextBox', 'txtTelefono', '']], [['Button', 'btnGuardar', 'Guardar']], [['Label', 'lblAviso', '']]] },
ini: V`Private Sub SoloDigitos(sender As Object, e As KeyPressEventArgs) Handles txtTelefono.KeyPress

End Sub

Private Sub btnGuardar_Click(sender As Object, e As EventArgs) Handles btnGuardar.Click
    lblAviso.Text = "Guardado"
End Sub`, sol: V`Private Sub SoloDigitos(sender As Object, e As KeyPressEventArgs) Handles txtTelefono.KeyPress
    If Not Char.IsDigit(e.KeyChar) AndAlso Not Char.IsControl(e.KeyChar) Then
        e.Handled = True
    End If
End Sub

Private Sub btnGuardar_Click(sender As Object, e As EventArgs) Handles btnGuardar.Click
    Dim valido As Boolean = txtTelefono.Text.Length = 10
    For Each c As Char In txtTelefono.Text
        If Not Char.IsDigit(c) Then valido = False
    Next
    lblAviso.Text = If(valido, "Guardado", "Escribe diez dígitos")
End Sub`,
pruebas: [['La tecla 5 pasa', async a => await a.tecla('txtTelefono', '5')], ['La tecla x se descarta', async a => !(await a.tecla('txtTelefono', 'x'))], ['La tecla de retroceso pasa', async a => await a.tecla('txtTelefono', '\b')], ['Con 5512345678 guarda', async a => (await a.set({ txtTelefono: '5512345678' }), await a.click('btnGuardar'), a.t('lblAviso') === 'Guardado')], ['Si pegan 55-1234-56, no guarda', async a => (await a.set({ txtTelefono: '55-1234-56' }), await a.click('btnGuardar'), a.t('lblAviso') !== 'Guardado')], ['Con cinco dígitos no guarda', async a => (await a.set({ txtTelefono: '55123' }), await a.click('btnGuardar'), a.t('lblAviso') !== 'Guardado')]],
pista: 'e.Handled = True descarta el carácter. En Guardar, revisa Length = 10 y recorre el texto con For Each y Char.IsDigit.', e: 'Filtrar teclas es una comodidad. La comprobación definitiva se hace al guardar.' }])],
['Reto final', 'Intérprete de señales', 'Ocho preguntas de ratón y teclado.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['¿Qué evento no se produce con la tecla F5?', 'KeyPress', 'KeyDown', 'KeyUp', 'Ninguno se omite', 'F5 no genera un carácter.'],
['¿Qué logra e.Handled = True en KeyPress?', 'Descarta el carácter', 'Repite el carácter', 'Cierra la ventana', 'Lo cambia a mayúscula', 'Le dice al control que el aviso ya fue atendido.'],
['Tu filtro acepta solo números y aun así apareció una letra. ¿Cómo entró?', 'Se pegó el texto', 'La tecla estaba dañada', 'Falló el monitor', 'El filtro se cansó', 'Pegar con el menú no pasa por el filtro de teclas. Hay que validar al guardar.'],
['¿Para qué sirve KeyPreview = True?', 'Para que el formulario reciba las teclas primero', 'Para mostrar un teclado en pantalla', 'Para bloquear el teclado', 'Para grabar lo que se escribe', 'Permite atajos que funcionan en toda la ventana.'],
['¿Por qué el manejador de MouseMove debe ser breve?', 'Ocurre muchas veces por segundo', 'Solo se ejecuta una vez', 'No puede usar variables', 'Funciona en otro equipo', 'Un manejador lento haría que la ventana se atrase.'],
['¿Qué propiedad detecta que Ctrl está presionada en KeyDown?', 'e.Control', 'e.KeyChar', 'e.X', 'e.Handled', 'Se combina con e.KeyCode para reconocer atajos.'],
['Una función solo se activa arrastrando con el ratón. ¿Qué problema tiene?', 'Excluye a quien usa solo el teclado', 'Gasta más energía', 'No compila', 'Cambia el idioma', 'Toda acción debe tener un camino con el teclado.'],
['800 capturas al día con 3 clics de 1.5 segundos suman…', 'una hora', 'seis minutos', 'veinte minutos', 'tres horas', '800 × 3 × 1.5 = 3,600 segundos.']])]]
});
})();
