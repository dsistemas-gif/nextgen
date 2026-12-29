/* Actividad 1.3 El juego de las propiedades. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '1.3', unidad: "Unidad I. Introducción a Visual Basic", tema: "Propiedades y eventos", titulo: "El juego de las propiedades",
intro: 'Las propiedades describen, los métodos actúan y los eventos avisan. Aprende a distinguirlos y a conectarlos.',
logro: 'Distingues los tres tipos de miembros y conectas eventos con sus manejadores.',
niveles: [
['¿Describe, actúa o avisa?', 'Clasificador de miembros', 'Separa propiedades, métodos y eventos.', 'Pregúntate si es un dato, una acción o una señal.', clasificar(['Propiedad|Dato que lo describe', 'Método|Acción que sabe hacer', 'Evento|Aviso de que algo ocurrió'], [['BackColor', 0, 'Es el color de fondo, una característica.'], ['Focus()', 1, 'Pide el foco del teclado. Los paréntesis son una buena señal.'], ['TextChanged', 2, 'Avisa que el texto cambió.'], ['Enabled', 0, 'Indica si el control responde.'], ['Clear()', 1, 'Vacía la caja.'], ['Click', 2, 'Avisa que presionaron el control.'], ['Visible', 0, 'Vale True o False.'], ['Load', 2, 'Avisa que el formulario se prepara para mostrarse.'], ['Close()', 1, 'Cierra la ventana.'], ['MaxLength', 0, 'Es el límite de caracteres.']])],
['Cables sueltos', 'Electricista de eventos', 'Encuentra conexiones equivocadas.', 'Toca cada renglón que impide que el formulario funcione como se describe.', encontrar([
{ t: 'Guardar debe guardar y Limpiar debe vaciar la caja', html: lineas(['a:Private Sub btnGuardar_Click(sender As Object, e As EventArgs)', '    lblAviso.Text = "Guardado"', 'End Sub', ' ', 'Private Sub Vaciar(sender As Object, e As EventArgs) _', 'b:    Handles btnGuardar.Click', '    txtNota.Clear()', 'End Sub']), fallas: { a: { n: 'Falta Handles', e: 'El nombre btnGuardar_Click no conecta nada. Hay que escribir Handles btnGuardar.Click.' }, b: { n: 'Escucha al botón equivocado', e: 'Debe decir Handles btnLimpiar.Click. Así como está, Guardar borra la nota.' } }, bien: 'Ese renglón es correcto. Recuerda que el nombre del procedimiento es solo una costumbre.' },
{ t: 'Pagar debe activarse cuando hay un total y evitar el doble cobro', html: lineas(['Private Sub Revisar(sender As Object, e As EventArgs) _', 'a:    Handles txtTotal.Click', 'b:    btnPagar.Enabled = txtTotal.Text = ""', 'End Sub', ' ', 'Private Sub Pagar(sender As Object, e As EventArgs) _', '    Handles btnPagar.Click', 'c:    btnPagar.Enabled = True', '    RegistrarPago()', 'End Sub']), fallas: { a: { n: 'El evento no es el adecuado', e: 'Click ocurre al presionar la caja. Para reaccionar mientras se escribe se usa TextChanged.' }, b: { n: 'La condición está al revés', e: 'Habilita Pagar cuando la caja está vacía. Debe comparar con <> "".' }, c: { n: 'No evita el doble clic', e: 'La primera acción debe ser btnPagar.Enabled = False.' } }, bien: 'Ese renglón cumple su función.' }])],
['Propiedades en movimiento', 'Mando a distancia', 'Programa un contador y un manejador compartido.', 'Cambia propiedades mientras el programa corre.', programa([
{ t: 'Contador de caracteres', guia: 'Cada vez que cambie txtComentario, lblCuenta debe mostrar cuántos caracteres quedan de 20. Enviar solo se habilita si hay texto y no se pasa del límite.', form: { titulo: 'Comentario', filas: [[['TextBox', 'txtComentario', '']], [['Label', 'lblCuenta', 'Quedan 20']], [['Button', 'btnEnviar', 'Enviar', { p: { enabled: false } }]]] },
ini: V`Private Sub ContarLetras(sender As Object, e As EventArgs) Handles txtComentario.TextChanged
    Dim restantes As Integer = 20
    lblCuenta.Text = $"Quedan {restantes}"
End Sub`, sol: V`Private Sub ContarLetras(sender As Object, e As EventArgs) Handles txtComentario.TextChanged
    Dim restantes As Integer = 20 - txtComentario.Text.Length
    lblCuenta.Text = $"Quedan {restantes}"
    btnEnviar.Enabled = restantes >= 0 AndAlso txtComentario.Text <> ""
End Sub`,
pruebas: [['Con Hola quedan 16', async a => (await a.set({ txtComentario: 'Hola' }), a.t('lblCuenta').includes('16'))], ['Con texto válido, Enviar se habilita', async a => (await a.set({ txtComentario: 'Hola' }), a.v('btnEnviar', 'Enabled') === true)], ['Con 21 caracteres, Enviar se deshabilita', async a => (await a.set({ txtComentario: 'a' }), await a.set({ txtComentario: 'x'.repeat(21) }), a.v('btnEnviar', 'Enabled') === false)], ['Al borrar todo, Enviar se deshabilita', async a => (await a.set({ txtComentario: 'a' }), await a.set({ txtComentario: '' }), a.v('btnEnviar', 'Enabled') === false)]],
pista: 'txtComentario.Text.Length da la cantidad de caracteres. Enabled recibe el resultado de una condición con AndAlso.', e: 'Un evento y tres propiedades evitan un error antes de que ocurra.' },
{ t: 'Un manejador para tres botones', guia: 'Conecta los tres botones al mismo procedimiento con Handles y muestra en lblEleccion el texto del botón que avisó.', form: { titulo: 'Tamaño del café', filas: [[['Button', 'btnChico', 'Chico'], ['Button', 'btnMediano', 'Mediano'], ['Button', 'btnGrande', 'Grande']], [['Label', 'lblEleccion', 'Elige un tamaño']]] },
ini: V`Private Sub Elegir(sender As Object, e As EventArgs) Handles btnChico.Click
    Dim boton As Button = CType(sender, Button)
    lblEleccion.Text = "Chico"
End Sub`, sol: V`Private Sub Elegir(sender As Object, e As EventArgs) _
    Handles btnChico.Click, btnMediano.Click, btnGrande.Click
    Dim boton As Button = CType(sender, Button)
    lblEleccion.Text = boton.Text
End Sub`,
pruebas: [['Mediano responde', async a => (await a.click('btnMediano'), a.t('lblEleccion').includes('Mediano'))], ['Grande responde', async a => (await a.click('btnGrande'), a.t('lblEleccion').includes('Grande'))], ['Chico responde', async a => (await a.click('btnChico'), a.t('lblEleccion').includes('Chico'))], ['Todo se resuelve con un solo Sub', async (a, s) => (s.match(/End Sub/gi) || []).length === 1]],
pista: 'Separa los eventos con comas: Handles btnChico.Click, btnMediano.Click, btnGrande.Click. Luego usa boton.Text.', e: 'sender dice quién avisó. Doce botones no necesitan doce procedimientos.' }])],
['Reto final', 'Maestría en miembros', 'Ocho preguntas de propiedades y eventos.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['¿Qué parte conecta un procedimiento con un evento?', 'La cláusula Handles', 'El nombre del procedimiento', 'La palabra Private', 'El orden en el archivo', 'Puedes llamarlo como quieras: manda Handles.'],
['Borras Handles btnPagar.Click. ¿Qué ocurre?', 'Compila, pero el botón no responde', 'Aparece un error y no compila', 'El botón desaparece', 'Responde dos veces', 'Es un error silencioso, por eso conviene revisarlo primero.'],
['¿Qué informa el parámetro sender?', 'Qué objeto produjo el evento', 'Qué tecla se presionó', 'Cuántos eventos faltan', 'En qué línea va el programa', 'Los detalles, como la tecla, llegan en e.'],
['btnPagar.Enabled = False hace que el botón…', 'se vea, pero no responda', 'desaparezca de la ventana', 'cambie de nombre', 'se borre del proyecto', 'Para ocultarlo se usa Visible.'],
['¿Cuándo ocurre TextChanged?', 'Cada vez que cambia el texto', 'Solo al salir de la caja', 'Solo al presionar Enter', 'Al abrir el formulario por segunda vez', 'También ocurre cuando el código cambia el texto.'],
['CType(sender, Button) sirve para…', 'tratar a sender como botón y usar sus propiedades', 'crear un botón nuevo en la ventana', 'eliminar el botón que avisó', 'cambiar el texto del botón a mayúsculas', 'sender llega como Object, el tipo más general.'],
['El valor que pones en la ventana Propiedades es…', 'el punto de partida al ejecutar', 'un valor imposible de cambiar', 'un comentario del diseñador', 'el valor al cerrar el programa', 'Después tu código puede modificarlo.'],
['Hubo cobros dobles por hacer dos clics. ¿Cuál es la primera línea del manejador?', 'btnCobrar.Enabled = False', 'btnCobrar.Text = "Cobrar"', 'btnCobrar.Focus()', 'btnCobrar.Visible = True', 'Al deshabilitarlo, el segundo clic no encuentra a quién avisar.']])]]
});
})();
