/* Actividad 1.4 Cabina de eventos. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '1.4', unidad: "Unidad I. Introducción a Visual Basic", tema: "Introducción a la programación orientada a eventos", titulo: "Cabina de eventos",
intro: 'Los programas con ventanas esperan, reciben avisos y responden. Toma el mando de la cola de mensajes.',
logro: 'Explicas el ciclo de mensajes, usas el estado y evitas manejadores que congelan la ventana.',
niveles: [
['La vida de una ventana', 'Línea de tiempo', 'Ordena el ciclo de vida y el de mensajes.', 'Elige siempre lo que ocurre después.', ordenar([
['¿Qué eventos vive un formulario?', 'Se crea la ventana', 'La ventana ya no existe', 'Load ocurre antes de mostrarse; FormClosing, antes de cerrarse.', [['Load', 'Se cargan listas y valores iniciales.'], ['Shown', 'La ventana ya se ve.'], ['Click, TextChanged y otros', 'La persona trabaja y el programa responde.'], ['FormClosing', 'Todavía se puede cancelar el cierre.'], ['FormClosed', 'Se liberan los recursos.']]],
['¿Cómo atiende Windows un clic?', 'Alguien hace clic', 'El programa espera el siguiente aviso', 'El aviso primero se forma en la cola.', [['El suceso entra en la cola', 'Se forma detrás de los que llegaron antes.'], ['El ciclo toma el primero de la cola', 'Atiende uno a la vez.'], ['Busca el manejador conectado', 'Si no hay, continúa con el siguiente.'], ['Ejecuta el manejador completo', 'Nada más ocurre mientras tanto.'], ['Regresa a la cola', 'Por eso los manejadores deben ser breves.']]]])],
['Un aviso a la vez', 'Cabina de control', 'Calcula tiempos de espera.', 'Los manejadores se ejecutan completos, uno detrás de otro, en un solo hilo.', calcular([
['Tres avisos en la fila', tabla([['Clic en Guardar', '2 s'], ['Clic en Sumar', '3 s'], ['Tecla F1', '1 s']]) + '<p>Los tres llegan al mismo tiempo, en ese orden.</p>', '¿Cuántos segundos pasan hasta que termina F1?', 6, 'Suma la duración de los que van delante y la suya.', '2 + 3 + 1 = 6 segundos. F1 dura uno, pero esperó cinco.', 0],
['El clic impaciente', '<p>Un manejador tarda 30 segundos. A los 5 segundos presionas Cancelar.</p>', '¿Cuántos segundos después de presionar Cancelar se atiende tu clic?', 25, 'El clic espera hasta que el primer manejador termine.', '30 − 5 = 25 segundos. Windows muestra No responde, aunque el programa trabaja.', 0],
['La variable olvidadiza', consulta('Private Sub btnContar_Click(...) Handles btnContar.Click\n    Dim veces As Integer = 0\n    veces += 1\n    lblVeces.Text = $"Clics: {veces}"\nEnd Sub'), 'Después de 8 clics, ¿qué número muestra la etiqueta?', 1, '¿Dónde está declarada la variable?', 'Nace en cero con cada clic. Muestra siempre 1.', 0],
['La variable que recuerda', consulta('Private veces As Integer = 0\n\nPrivate Sub btnContar_Click(...) Handles btnContar.Click\n    veces += 1\n    If veces = 5 Then veces = 0\nEnd Sub'), 'Después de 12 clics, ¿cuánto vale veces?', 2, 'Cada cinco clics vuelve a cero.', 'Vuelve a cero en los clics 5 y 10. Quedan dos: vale 2.', 0]])],
['Programas con memoria', 'Guardián del estado', 'Programa un contador y un cierre seguro.', 'El estado vive fuera de los procedimientos.', programa([
{ t: 'Contador que sí recuerda', guia: 'La etiqueta siempre dice Clics: 1. Mueve la declaración para que recuerde y haz que Reiniciar regrese a Clics: 0.', form: { titulo: 'Contador', filas: [[['Button', 'btnContar', 'Contar'], ['Button', 'btnReiniciar', 'Reiniciar']], [['Label', 'lblVeces', 'Clics: 0']]] },
ini: V`Private Sub btnContar_Click(sender As Object, e As EventArgs) Handles btnContar.Click
    Dim veces As Integer = 0
    veces += 1
    lblVeces.Text = $"Clics: {veces}"
End Sub

Private Sub btnReiniciar_Click(sender As Object, e As EventArgs) Handles btnReiniciar.Click

End Sub`, sol: V`Private veces As Integer = 0

Private Sub btnContar_Click(sender As Object, e As EventArgs) Handles btnContar.Click
    veces += 1
    lblVeces.Text = $"Clics: {veces}"
End Sub

Private Sub btnReiniciar_Click(sender As Object, e As EventArgs) Handles btnReiniciar.Click
    veces = 0
    lblVeces.Text = $"Clics: {veces}"
End Sub`,
pruebas: [['Tres clics muestran Clics: 3', async a => (await a.click('btnContar', 'btnContar', 'btnContar'), a.t('lblVeces') === 'Clics: 3')], ['Reiniciar muestra Clics: 0', async a => (await a.click('btnContar', 'btnReiniciar'), a.t('lblVeces') === 'Clics: 0')], ['Después de reiniciar cuenta desde 1', async a => (await a.click('btnContar', 'btnContar', 'btnReiniciar', 'btnContar'), a.t('lblVeces') === 'Clics: 1')]],
pista: 'Escribe Private veces As Integer = 0 en la primera línea, fuera de los Sub. Reiniciar asigna cero y actualiza la etiqueta.', e: 'La variable del formulario vive mientras la ventana exista. Es el estado del programa.' },
{ t: 'No pierdas la nota', guia: 'Si hay cambios sin guardar, pregunta al cerrar con un mensaje de Sí y No. Si responden No, cancela el cierre. Prueba a cerrar la ventana con la X.', form: { titulo: 'Nota', filas: [[['TextBox', 'txtNota', '']], [['Button', 'btnGuardar', 'Guardar']]] },
ini: V`Private hayCambios As Boolean = False

Private Sub txtNota_TextChanged(sender As Object, e As EventArgs) Handles txtNota.TextChanged
    hayCambios = True
End Sub

Private Sub btnGuardar_Click(sender As Object, e As EventArgs) Handles btnGuardar.Click

End Sub

Private Sub Nota_FormClosing(sender As Object, e As FormClosingEventArgs) Handles Me.FormClosing

End Sub`, sol: V`Private hayCambios As Boolean = False

Private Sub txtNota_TextChanged(sender As Object, e As EventArgs) Handles txtNota.TextChanged
    hayCambios = True
End Sub

Private Sub btnGuardar_Click(sender As Object, e As EventArgs) Handles btnGuardar.Click
    hayCambios = False
End Sub

Private Sub Nota_FormClosing(sender As Object, e As FormClosingEventArgs) Handles Me.FormClosing
    If hayCambios Then
        Dim r = MessageBox.Show("Hay cambios sin guardar. ¿Salir de todos modos?", "Nota",
                                MessageBoxButtons.YesNo, MessageBoxIcon.Warning)
        If r = DialogResult.No Then e.Cancel = True
    End If
End Sub`,
pruebas: [['Sin cambios, se cierra sin preguntar', async a => (await a.cierra()) && a.mensajes.length === 0], ['Con cambios, pregunta', async a => (await a.set({ txtNota: 'pan' }), await a.cierra(), a.mensajes.length === 1)], ['Si responden No, la ventana sigue abierta', async a => (a.responde = 'No', await a.set({ txtNota: 'pan' }), !(await a.cierra()))], ['Después de guardar ya no pregunta', async a => (await a.set({ txtNota: 'pan' }), await a.click('btnGuardar'), await a.cierra(), a.mensajes.length === 0 && a.cerrada)]],
pista: 'Dentro de FormClosing: If hayCambios Then, guarda la respuesta de MessageBox.Show(…, MessageBoxButtons.YesNo) y, si es DialogResult.No, usa e.Cancel = True.', e: 'Tres eventos comparten una variable de estado. El parámetro e permite responderle al sistema.' }])],
['Reto final', 'Piloto de eventos', 'Ocho preguntas del ciclo de mensajes.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['En un programa orientado a eventos, ¿quién decide el orden?', 'La persona y el sistema', 'El compilador', 'La primera línea del archivo', 'El diseñador de la ventana', 'El programa ofrece respuestas; los sucesos deciden cuándo se usan.'],
['Windows dice No responde durante un cálculo largo. ¿Qué pasa?', 'El hilo de la interfaz está ocupado', 'El programa ya se cerró', 'Se borró el manejador', 'Falta memoria en disco', 'El programa hace lo que se le pidió y no puede atender la cola.'],
['¿Dónde se declara una variable que recuerda entre clics?', 'En el formulario, fuera de los procedimientos', 'Dentro del manejador del clic', 'En la ventana Propiedades', 'Dentro de un If', 'Dentro del manejador nacería de nuevo cada vez.'],
['¿Qué evento permite cancelar el cierre?', 'FormClosing', 'FormClosed', 'Load', 'Shown', 'Con e.Cancel = True la ventana permanece abierta.'],
['¿Pueden dos manejadores de la ventana ejecutarse a la vez?', 'No, uno espera a que termine el otro', 'Sí, siempre que sean botones', 'Sí, si tienen el mismo nombre', 'No, porque solo puede haber uno', 'Comparten el hilo de la interfaz.'],
['¿Dónde conviene llenar una lista inicial?', 'En Load', 'En FormClosed', 'En MouseMove', 'En cada TextChanged', 'Load ocurre una vez, antes de mostrar la ventana.'],
['¿Qué situación se parece más a este estilo?', 'Un mesero atento a varias mesas', 'Una receta que se sigue en orden', 'Un libro que se lee completo', 'Una carrera de cien metros', 'Permanece atento y responde a quien lo llame.'],
['Una tarea tarda 20 segundos. ¿Qué conviene?', 'Usar Async y Await', 'Repetirla en MouseMove', 'Pedir que no toquen la ventana', 'Ocultar el formulario', 'Así la ventana sigue atendiendo mientras la tarea termina.']])]]
});
})();
