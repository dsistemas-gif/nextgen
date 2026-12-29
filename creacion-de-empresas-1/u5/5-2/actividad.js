(() => {
const { actividad, clasificar, cuestionario, encontrar, ficha } = DIN;
actividad({ id: '5.2', unidad: 'Unidad V. Gerencia y procesos', tema: 'Organización empresarial', titulo: 'Quién hace qué',
  intro: 'Cuando todo es de todos, nadie lo hace. Reparte funciones y arregla organigramas con problemas.',
  logro: 'Asignas cada función a un área y detectas fallas de autoridad y de carga.',
  niveles: [
  ['¿A quién le toca?', 'Funciones claras', 'Clasifica diez tareas.', '¿Qué área debe responder por la tarea?', clasificar(['Operaciones|Producir y entregar', 'Ventas|Conseguir y atender clientes', 'Finanzas|Cuidar el dinero', 'Personas|Integrar al equipo'], [
    ['Programar cuántas bolsas hornear', 0, 'Es planear la producción.'], ['Dar seguimiento a una cotización', 1, 'Acerca una compra.'], ['Pagar a proveedores en fecha', 2, 'Cuida el efectivo y el crédito.'], ['Organizar la primera semana de alguien nuevo', 3, 'Es la inducción.'], ['Revisar que el peso sea correcto', 0, 'Es control de calidad del proceso.'], ['Visitar cinco tiendas nuevas', 1, 'Busca clientes.'], ['Comparar gasto real y presupuesto', 2, 'Es control financiero.'], ['Detectar qué curso hace falta', 3, 'Es capacitación.'], ['Dar mantenimiento al horno', 0, 'Mantiene la capacidad.'], ['Preguntar por qué un cliente dejó de comprar', 1, 'Ayuda a conservar clientes.']])],
  ['Organigrama en apuros', 'Estructura sana', 'Encuentra seis fallas en dos empresas.', 'Toca lo que causará problemas.', encontrar([
    { t: 'Clínica dental, quién reporta a quién', bien: 'Esta línea es clara.', html: ficha([['Puesto', 'Reporta a'], ['Dirección', 'Junta de socios'], ['Recepción', 'a:Cuatro dentistas a la vez'], ['Asistente dental', 'Coordinación clínica'], ['Compras', 'b:Nadie, cada quien compra lo suyo'], ['Contabilidad', 'Dirección'], ['Limpieza', 'c:Quien esté libre']]),
      fallas: { a: { n: 'Sin unidad de mando', e: 'Recibirá prioridades que se contradicen.' }, b: { n: 'Función sin responsable', e: 'Habrá compras repetidas y faltantes.' }, c: { n: 'Autoridad ambigua', e: 'Si reporta a cualquiera, nadie revisa.' } } },
    { t: 'Taller de muebles, reparto del trabajo', bien: 'Este reparto funciona.', html: ficha([['Persona', 'Tareas'], ['Luz', 'Diseño y trato con clientes'], ['Iván', 'a:Corte, armado, pintura, entregas, cobro y publicidad'], ['Sara', 'Pintura y acabados'], ['Teo', 'b:Autoriza los pagos y también revisa que estén bien'], ['Procedimiento de corte', 'c:Lo escribió un asesor que nunca visitó el taller'], ['Junta semanal', '15 minutos con pendientes y responsables']]),
      fallas: { a: { n: 'Carga desequilibrada', e: 'Todo se detendrá cuando Iván falte.' }, b: { n: 'Sin separación de funciones', e: 'Quien autoriza no debe ser el único que revisa.' }, c: { n: 'Procedimiento ajeno', e: 'Lo escribe quien hace el trabajo, con ayuda de quien supervisa.' } } }])],
  ['Reto final', 'Empresa ordenada', 'Seis preguntas del subtema.', 'Piensa en quién decide y quién ejecuta.', cuestionario([
    ['¿Qué estructura agrupa por especialidad?', 'Funcional', 'Divisional', 'Matricial', 'Regional', 'Reúne ventas con ventas y finanzas con finanzas.'],
    ['¿Cuál es el riesgo de la matricial?', 'Tener dos jefes', 'No tener jefes', 'Vender poco', 'Usar papel', 'Exige acuerdos constantes entre ambas líneas.'],
    ['Una marca con división México y división Chile es:', 'Divisional', 'Funcional', 'Matricial', 'Informal', 'Agrupa por región.'],
    ['¿Qué muestra un organigrama?', 'Puestos y líneas de autoridad', 'Las ventas', 'Los sueldos', 'El valor de las personas', 'Indica a quién se reporta.'],
    ['En un negocio de dos personas, una puede:', 'Cubrir varias funciones si están definidas', 'No tener funciones', 'Evitar todo registro', 'Tener solo un título', 'Lo que importa es que cada función tenga nombre.'],
    ['Un buen procedimiento es:', 'Breve y escrito por quien hace el trabajo', 'Muy largo', 'Secreto', 'Igual para toda empresa', 'Así se usa de verdad.']])]] });
})();
