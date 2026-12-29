(() => {
const { decidir, actividad, clasificar, cuestionario } = DIN;
actividad({ id: '3.5', unidad: 'Unidad III. Ideas de negocio', tema: 'Lista de verificación para evaluar la viabilidad de la idea de negocio', titulo: '¿Es viable?',
  intro: 'Pasa tu idea por la lista de verificación. Clasifica dudas y pon el semáforo en el color correcto.',
  logro: 'Revisas cinco tipos de viabilidad y respetas los criterios críticos.',
  niveles: [
  ['Cinco viabilidades', 'Lista en mano', 'Clasifica nueve preguntas.', '¿Qué tipo de viabilidad revisa?', clasificar(['Comercial|¿Lo compran?', 'Técnica|¿Se puede hacer bien?', 'Económica|¿Deja dinero?', 'Legal|¿Está permitido?', 'Operativa|¿Hay gente e insumos?'], [
    ['¿Pagarían 45 pesos?', 0, 'Es la disposición del cliente.'], ['¿Sale igual en cada hornada?', 1, 'Es calidad constante.'], ['¿Cubre los costos fijos?', 2, 'Compara ingresos y costos.'], ['¿Necesita permiso sanitario?', 3, 'Es un requisito de ley.'], ['¿Hay proveedor todo el año?', 4, 'Asegura el insumo.'], ['¿Quién cubre las vacaciones?', 4, 'Es disponibilidad de personal.'], ['¿El uso de suelo permite el giro?', 3, 'Lo define la autoridad.'], ['¿Tenemos la máquina adecuada?', 1, 'Es capacidad técnica.'], ['¿Hay suficientes clientes en la zona?', 0, 'Es tamaño de mercado.']])],
  ['Semáforo', 'Buen juicio', 'Dictamina tres ideas.', 'Elige el color y la acción.', decidir([
    ['Fumigar huertos con drones', 'Hay clientes y margen. Nadie tiene autorización para volar ni para aplicar químicos.', [['Color del punto legal', [['Verde', 'La evidencia es contraria.'], ['Amarillo', 'No falta un dato: falta la autorización.'], ['Rojo', 'Es una condición que detiene el proyecto.']], 2], ['Acción', [['Compensar con los puntos verdes', 'Un criterio crítico no se promedia.'], ['Detener y regularizarse', 'Protege a personas y al negocio.']], 1]], 'Lo legal es un criterio crítico.'],
    ['Tostadas que salen quebradizas', 'Dos de cada diez hornadas fallan y no se sabe por qué.', [['Color del punto técnico', [['Amarillo', 'Falta encontrar la causa.'], ['Rojo', 'Ocho de cada diez salen bien.']], 0], ['Acción', [['Abandonar la idea', 'El problema puede resolverse.'], ['Probar diez hornadas midiendo humedad', 'Consigue el dato que falta.']], 1]], 'Un amarillo se resuelve con responsable, fecha y prueba.'],
    ['Cafetería junto a otras tres', 'Las tres tienen fila y un estudio de la zona muestra demanda. El margen está calculado.', [['Color del punto comercial', [['Verde', 'Hay evidencia de demanda.'], ['Rojo', 'La competencia no prueba falta de clientes.']], 0], ['Acción', [['Definir en qué será distinta', 'Con demanda, el reto es diferenciarse.'], ['Descartarla por la competencia', 'Ignora la evidencia.']], 0]], 'La competencia con fila es señal de mercado.']])],
  ['Reto final', 'Despegue seguro', 'Seis preguntas del subtema.', 'Recuerda qué detiene un proyecto.', cuestionario([
    ['¿Qué indica el amarillo?', 'Falta un dato', 'Todo está bien', 'Hay que cerrar', 'Está prohibido', 'Se asigna quién lo consigue y cuándo.'],
    ['¿Qué es un criterio crítico?', 'Una condición que detiene si no se cumple', 'Una queja', 'El precio más alto', 'Una opinión dura', 'No se compensa con otros puntos.'],
    ['Nueve puntos verdes y uno ilegal. ¿Es viable?', 'No, hasta resolverlo', 'Sí, en 90%', 'Sí, si se vende rápido', 'Depende del logotipo', 'Lo ilegal no se promedia.'],
    ['Falla una hornada de cada veinte. ¿Qué porcentaje es?', '5%', '20%', '1%', '50%', '1 ÷ 20 = 0.05.'],
    ['¿Para qué cruzar la lista con otro equipo?', 'Para encontrar evidencia débil', 'Para copiar', 'Para competir', 'Para tardar más', 'Otra mirada ve lo que tú no ves.'],
    ['Dos rojos en la lista piden:', 'Rediseñar la idea', 'Más publicidad', 'Subir el precio', 'Ignorarlos', 'La evidencia contradice el diseño actual.']])]] });
})();
