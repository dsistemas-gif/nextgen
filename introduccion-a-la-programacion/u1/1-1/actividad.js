/* Actividad 1.1 Explorador del IDE. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '1.1', unidad: "Unidad I. Introducción a Visual Basic", tema: "Introducción al entorno de Visual Basic", titulo: "Explorador del IDE",
intro: 'Recorre el taller de quien programa: reconoce sus ventanas, sigue el viaje de tu código y ejecuta tu primer programa sin instalar nada.',
logro: 'Reconoces las ventanas del IDE, distingues compilar de ejecutar y ya corriste tu primer programa.',
niveles: [
['Cada ventana en su lugar', 'Guía del taller', 'Decide qué ventana necesitas.', 'Lee la necesidad y elige la ventana de Visual Studio que la resuelve.', clasificar(['Cuadro de herramientas|Piezas para arrastrar', 'Propiedades|Características del control elegido', 'Editor de código|Donde escribes las respuestas', 'Explorador de soluciones|Archivos del proyecto', 'Lista de errores|Fallas de escritura'], [
['Colocar un botón nuevo en la ventana', 0, 'Los controles se arrastran desde el Cuadro de herramientas.'], ['Cambiar el texto de un botón ya colocado', 1, 'Text se modifica en la ventana Propiedades, que se abre con F4.'], ['Escribir qué ocurre al hacer clic', 2, 'La respuesta a un evento se programa en el editor.'], ['Abrir Form1.vb', 3, 'El Explorador muestra todos los archivos de la solución.'], ['Saber por qué el proyecto no compila', 4, 'Un doble clic en el error te lleva a su línea.'], ['Asignar el nombre btnGuardar a un control', 1, 'La propiedad (Name) está en la ventana Propiedades.'], ['Revisar si el proyecto incluye una imagen', 3, 'La imagen aparece como un archivo más del proyecto.'], ['Agregar una etiqueta al formulario', 0, 'Label es una de las piezas del Cuadro de herramientas.']])],
['Del código al procesador', 'Traductor en acción', 'Ordena dos procesos.', 'Elige siempre el paso que sigue.', ordenar([
['¿Cómo llega tu código a ejecutarse?', 'Tienes una idea', 'La persona ve el resultado', 'Primero se escribe, luego se compila y al final se ejecuta.', [['Escribes el código en Form1.vb', 'El código fuente es lo único que tú redactas.'], ['El compilador revisa la escritura', 'Si hay errores, aquí se detiene y los muestra.'], ['Se guarda el lenguaje intermedio en un .dll o .exe', 'Todavía no son instrucciones del procesador.'], ['El motor de .NET traduce las partes que se usan', 'Es la compilación JIT, justo a tiempo.'], ['El procesador ejecuta las instrucciones', 'Ahora sí, tu botón responde.']]],
['¿Cómo encuentras un error con el depurador?', 'El total sale mal', 'La causa quedó corregida', 'Antes de avanzar paso a paso hay que detener el programa.', [['Colocas un punto de interrupción con F9', 'Marca la línea donde quieres detenerte.'], ['Inicias el programa con F5', 'Corre con normalidad hasta llegar a la marca.'], ['Revisas los valores al detenerse', 'La línea marcada aún no se ejecuta.'], ['Avanzas una línea con F10', 'Comparas lo que esperabas con lo que ocurrió.'], ['Corriges y vuelves a probar', 'Repite la misma prueba que mostró la falla.']]]])],
['Tu primer programa', 'Hola, INSUCO', 'Escribe y ejecuta dos programas.', 'Cambia el código, presiona Ejecutar y usa la ventana. Aquí no puedes descomponer nada.', programa([
{ t: 'Haz que la ventana salude', guia: 'Escribe dentro del procedimiento la línea que muestra ¡Hola, mundo! en la etiqueta lblSaludo. Recuerda el punto y el signo igual.', form: { titulo: 'HolaInsuco', filas: [[['Button', 'btnSaludar', 'Saludar']], [['Label', 'lblSaludo', '']]] },
ini: V`Private Sub btnSaludar_Click(sender As Object, e As EventArgs) Handles btnSaludar.Click
    ' Escribe aquí tu instrucción

End Sub`, sol: V`Private Sub btnSaludar_Click(sender As Object, e As EventArgs) Handles btnSaludar.Click
    lblSaludo.Text = "¡Hola, mundo!"
End Sub`,
pruebas: [['Antes del clic no hay saludo', async a => a.t('lblSaludo') === ''], ['Al presionar Saludar aparece ¡Hola, mundo!', async a => (await a.click('btnSaludar'), /^¡?hola,? mundo!?$/i.test(a.t('lblSaludo').trim()))]],
pista: 'La forma es control.Propiedad = "texto". Aquí: lblSaludo.Text = "¡Hola, mundo!"', e: 'Asignaste un texto a la propiedad Text de una etiqueta cuando ocurrió un clic. Eso es programar por eventos.' },
{ t: 'Encuentra el error del envío', guia: 'El total debe ser 150 y aparece 1005. Corrige los dos errores: un valor equivocado y una operación que une textos.', form: { titulo: 'Envío', filas: [[['Button', 'btnTotal', 'Calcular total']], [['Label', 'lblTotal', '']]] },
ini: V`Private Sub btnTotal_Click(sender As Object, e As EventArgs) Handles btnTotal.Click
    Dim precio As String = "100"
    Dim envio As String = "5"
    Dim total As String = precio & envio
    lblTotal.Text = total
End Sub`, sol: V`Private Sub btnTotal_Click(sender As Object, e As EventArgs) Handles btnTotal.Click
    Dim precio As Integer = 100
    Dim envio As Integer = 50
    Dim total As Integer = precio + envio
    lblTotal.Text = total.ToString()
End Sub`,
pruebas: [['El total muestra 150', async a => (await a.click('btnTotal'), /^\$?150(\.00)?$/.test(a.t('lblTotal')))], ['El programa suma con el operador +', async (a, s) => /\+/.test(s)], ['Los datos se guardan como números', async (a, s) => /As (Integer|Decimal|Double)/i.test(s)]],
pista: 'Declara precio y envio como Integer sin comillas, usa + y muestra total.ToString().', e: 'Había un error de tipo y otro de dato. El compilador no podía verlos porque el código estaba bien escrito.' }])],
['Reto final', 'Mapa completo', 'Ocho preguntas sobre el entorno.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['¿Qué reúne un IDE?', 'Editor, diseñador, compilador y depurador', 'Procesador, memoria y disco', 'Hojas de cálculo y gráficas', 'Correo, calendario y tareas', 'Es un entorno de desarrollo integrado: junta las herramientas para programar.'],
['¿Qué archivo no debes modificar a mano?', 'Form1.Designer.vb', 'Form1.vb', 'Un módulo tuyo', 'Tus notas', 'El diseñador lo vuelve a generar y tus cambios podrían perderse.'],
['¿Cuál es la situación de Visual Basic hoy?', 'Es estable y no recibirá sintaxis nueva', 'Dejó de funcionar en 2002', 'Solo sirve para sitios web', 'Se cambió por Ruby', 'Microsoft lo mantiene estable y sigue recibiendo las mejoras de .NET.'],
['¿En qué sistema se ejecuta una ventana de Windows Forms?', 'Windows', 'Android', 'Cualquier navegador', 'iPadOS', 'Windows Forms solo funciona en Windows.'],
['¿Qué contiene la carpeta bin?', 'El resultado de compilar', 'El código que escribiste', 'El respaldo del proyecto', 'La licencia de Windows', 'Se regenera al compilar. Quien entrega solo bin no entrega el código.'],
['Un punto de interrupción detiene el programa…', 'antes de ejecutar esa línea', 'después de cerrar la ventana', 'cuando hay un error de escritura', 'al terminar el procedimiento', 'Por eso, al detenerse, la variable de esa línea aún no cambia.'],
['¿Qué hace la compilación JIT?', 'Traduce a instrucciones del procesador al ejecutar', 'Corrige la ortografía de los comentarios', 'Dibuja los controles en la ventana', 'Sube el programa a internet', 'JIT significa justo a tiempo: traduce lo que se necesita cuando se necesita.'],
['El proyecto compila, pero el total está mal. ¿Qué usas primero?', 'El depurador', 'El instalador', 'La impresora', 'El Cuadro de herramientas', 'Es un error de lógica: hay que observar los valores mientras corre.']])]]
});
})();
