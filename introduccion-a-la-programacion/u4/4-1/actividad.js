/* Actividad 4.1 Archivo abierto. Libro Introducción a la Programación, INSUCO NEXT GEN */
(() => {
const { clasificar, cuestionario, ordenar, simular, calcular, encontrar, ficha, lineas, sql, tabla, consulta, actividad } = BD, { programa } = VB, V = String.raw;
actividad({ id: '4.1', unidad: "Unidad IV. Manejo de datos", tema: "Manejo de archivos de texto", titulo: "Archivo abierto",
intro: 'Los datos deben sobrevivir al programa. Lee, escribe y revisa archivos sin confiar a ciegas en su contenido.',
logro: 'Eliges la operación correcta, detectas renglones dañados y los informas en lugar de ocultarlos.',
niveles: [
['La instrucción correcta', 'Archivista', 'Elige la operación de File.', 'Fíjate si se reemplaza, se agrega o se lee.', clasificar(['WriteAllText|Reemplaza todo', 'AppendAllText|Agrega al final', 'ReadAllLines|Lee todos los renglones', 'ReadLines|Lee de uno en uno', 'Exists|Pregunta si está'], [['Registrar una venta más en la bitácora', 1, 'Conserva lo anterior.'], ['Guardar de nuevo la configuración completa', 0, 'El contenido viejo ya no sirve.'], ['Recorrer un archivo de 4 GB', 3, 'No lo carga completo en memoria.'], ['Obtener un arreglo con los 30 renglones de un menú', 2, 'Es pequeño y se usa como arreglo.'], ['Evitar una falla la primera vez que se abre el programa', 4, 'Todavía no existe el archivo.'], ['Añadir un error a errores.log', 1, 'Una bitácora crece.'], ['Crear un archivo nuevo con el texto de una nota', 0, 'Lo crea o lo reemplaza sin preguntar.']])],
['Renglones dañados', 'Lupa de datos', 'Encuentra lo que rompe la lectura.', 'El formato correcto es nombre,precio,existencia. Toca los renglones con problemas.', encontrar([
{ t: 'productos.csv', html: lineas(['Cuaderno,38.50,24', 'a:Papel, carta,95.00,10', 'Pluma,9.00,90', 'b:Mochila,cuatrocientos,5', 'c:Marcador,22.00', 'Calculadora,310.00,8']), fallas: { a: { n: 'Hay una coma dentro del nombre', e: 'Se leen cuatro campos. El nombre va entre comillas dobles o sin la coma.' }, b: { n: 'El precio es texto', e: 'TryParse responde False y el renglón se cuenta como dañado.' }, c: { n: 'Falta la existencia', e: 'Split entrega dos campos; leer el tercero detendría el programa.' } }, bien: 'Ese renglón tiene tres campos y dos números válidos.' },
{ t: 'Código que guarda ventas', html: lineas(['a:Dim ruta = "C:\\Users\\Ana\\Desktop\\ventas.csv"', 'Try', 'b:    File.WriteAllText(ruta, venta)', 'Catch ex As IOException', 'c:', 'End Try']).replace('data-h="c"', 'data-h="c" style="min-height:1.6em"'), fallas: { a: { n: 'La ruta solo existe en el equipo de Ana', e: 'Constrúyela con Environment.GetFolderPath y Path.Combine.' }, b: { n: 'Borra las ventas anteriores', e: 'Para agregar una venta se usa AppendAllText.' }, c: { n: 'El Catch está vacío', e: 'Esconde el problema: la persona cree que guardó.' } }, bien: 'Esa línea está bien.' }])],
['Lee el archivo', 'Lector confiable', 'Programa dos lecturas.', 'El simulador incluye un archivo de prueba. Puedes ver su contenido.', programa([
{ t: 'Carga el catálogo', guia: 'Lee productos.csv y agrega a lstProductos solo los nombres de los renglones correctos: tres campos y un precio numérico. En lblEstado informa cuántos cargaste y cuántos tenían error, por ejemplo 3 productos, 2 con error.', archivos: { 'productos.csv': 'Cuaderno,38.50,24\nPluma,9.00,90\nMochila,cuatrocientos,5\nMarcador,22.00\nCalculadora,310.00,8\n' }, form: { titulo: 'Catálogo', filas: [[['Button', 'btnCargar', 'Cargar']], [['ListBox', 'lstProductos', '']], [['Label', 'lblEstado', '']]] },
ini: V`Private Sub btnCargar_Click(sender As Object, e As EventArgs) Handles btnCargar.Click
    lstProductos.Items.Clear()
    Dim malos As Integer = 0
    For Each renglon In File.ReadAllLines("productos.csv")
        Dim campos = renglon.Split(","c)
        lstProductos.Items.Add(campos(0))
    Next
    lblEstado.Text = $"{lstProductos.Items.Count} productos, {malos} con error"
End Sub`, sol: V`Private Sub btnCargar_Click(sender As Object, e As EventArgs) Handles btnCargar.Click
    lstProductos.Items.Clear()
    Dim malos As Integer = 0
    For Each renglon In File.ReadAllLines("productos.csv")
        Dim campos = renglon.Split(","c)
        Dim precio As Decimal
        If campos.Length = 3 AndAlso Decimal.TryParse(campos(1), precio) Then
            lstProductos.Items.Add(campos(0))
        Else
            malos += 1
        End If
    Next
    lblEstado.Text = $"{lstProductos.Items.Count} productos, {malos} con error"
End Sub`,
pruebas: [['Carga los tres productos correctos', async a => (await a.click('btnCargar'), a.items('lstProductos').join() === 'Cuaderno,Pluma,Calculadora')], ['Informa 3 productos, 2 con error', async a => (await a.click('btnCargar'), /\b3\D+\b2\b/.test(a.t('lblEstado')))], ['Con otro archivo también cuenta bien', async a => (a.archivos['productos.csv'] = 'Regla,12,4\nmal\n', await a.click('btnCargar'), a.items('lstProductos').join() === 'Regla' && /\b1\D+\b1\b/.test(a.t('lblEstado')))]],
pista: 'If campos.Length = 3 AndAlso Decimal.TryParse(campos(1), precio) Then agrega; en otro caso, malos += 1.', e: 'Los renglones dañados se cuentan y se informan. Nadie descubre semanas después que faltaban datos.' },
{ t: 'Atiende la falla', guia: 'El archivo todavía no existe y el programa se detiene. Usa Try y Catch con FileNotFoundException para mostrar Todavía no hay ventas, y Finally para volver a habilitar el botón.', form: { titulo: 'Ventas', filas: [[['Button', 'btnAbrir', 'Abrir ventas']], [['Label', 'lblEstado', '']]] },
ini: V`Private Sub btnAbrir_Click(sender As Object, e As EventArgs) Handles btnAbrir.Click
    btnAbrir.Enabled = False
    Dim renglones = File.ReadAllLines("ventas.csv")
    lblEstado.Text = $"{renglones.Length} ventas"
    btnAbrir.Enabled = True
End Sub`, sol: V`Private Sub btnAbrir_Click(sender As Object, e As EventArgs) Handles btnAbrir.Click
    btnAbrir.Enabled = False
    Try
        Dim renglones = File.ReadAllLines("ventas.csv")
        lblEstado.Text = $"{renglones.Length} ventas"
    Catch ex As FileNotFoundException
        lblEstado.Text = "Todavía no hay ventas"
    Finally
        btnAbrir.Enabled = True
    End Try
End Sub`,
pruebas: [['Sin archivo avisa Todavía no hay ventas', async a => (await a.click('btnAbrir'), /todavía no hay ventas/i.test(a.t('lblEstado')))], ['El botón vuelve a quedar habilitado', async a => (await a.click('btnAbrir'), a.v('btnAbrir', 'Enabled') === true)], ['Con dos ventas muestra 2 ventas', async a => (a.archivos['ventas.csv'] = 'a,1\nb,2\n', await a.click('btnAbrir'), a.t('lblEstado') === '2 ventas' && a.v('btnAbrir', 'Enabled'))]],
pista: 'Try … Catch ex As FileNotFoundException … Finally … End Try. La línea que habilita el botón va en Finally.', e: 'Finally se ejecuta siempre. El botón nunca se queda bloqueado.' }])],
['Reto final', 'Custodio de archivos', 'Ocho preguntas de archivos.', 'Contesta y lee la explicación de cada respuesta.', cuestionario([
['¿Qué hace File.WriteAllText si el archivo ya existe?', 'Lo reemplaza sin preguntar', 'Agrega al final', 'Produce siempre un error', 'Crea una copia', 'Para agregar se usa AppendAllText.'],
['¿Qué ventaja tiene Path.Combine?', 'Une las partes de una ruta de forma correcta', 'Junta dos archivos en uno', 'Comprime la carpeta', 'Busca virus en la ruta', 'Evita olvidar o duplicar la diagonal inversa.'],
['En un CSV, un nombre que contiene coma…', 'se escribe entre comillas dobles', 'se borra por completo', 'se escribe en mayúsculas', 'se guarda en otro archivo', 'Así la coma no se confunde con un separador.'],
['¿Cuándo se ejecuta Finally?', 'Siempre, con error o sin él', 'Solo si hubo un error', 'Solo si no hubo error', 'Al cerrar el programa', 'Por eso ahí se liberan o restablecen las cosas.'],
['¿Cuál es el peligro de un Catch vacío?', 'Oculta la falla y se pierden datos', 'Hace más lento el programa', 'Impide compilar', 'Repite la operación sin fin', 'La persona cree que todo salió bien.'],
['¿Por qué se guardan los números con InvariantCulture?', 'Para que el punto decimal no dependa del equipo', 'Para que ocupen menos espacio', 'Para mostrarlos en color', 'Para convertirlos en texto secreto', 'En otros países el separador decimal es la coma.'],
['Cada venta reescribe todo el archivo y se va la luz. ¿Qué se arriesga?', 'Todas las ventas', 'Solo la última venta', 'Nada', 'El programa instalado', 'Agregar un renglón limita el daño a una venta.'],
['¿Cuándo conviene pasar de archivos a una base de datos?', 'Cuando varias personas modifican datos relacionados', 'Cuando hay una nota de texto', 'Cuando se usa un solo renglón', 'Cuando no hay computadora', 'El gestor coordina usuarios y hace cumplir reglas.']])]]
});
})();
