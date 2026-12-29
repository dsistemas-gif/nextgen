(() => {
const { actividad, cuestionario, simular, encontrar, ficha } = DIN;
actividad({ id: '7.3', unidad: 'Unidad VII. Formalización y trámites de empresa', tema: 'Registro y licencias', titulo: 'Permiso concedido',
  intro: 'Una carpeta ordenada evita multas en la semana de apertura. Revisa expedientes y arma los permisos que tocan.',
  logro: 'Identificas qué registros y permisos necesita cada giro.',
  niveles: [
  ['Expediente bajo la lupa', 'Carpeta completa', 'Encuentra seis problemas en dos expedientes.', 'Toca lo que impediría abrir o causaría un conflicto.', encontrar([
    { t: 'Cafetería por abrir el lunes', bien: 'Este documento está en regla.', html: ficha([['Documento', 'Estado'], ['RFC', 'Activo y con constancia'], ['Uso de suelo', 'a:Permite solo casa habitación'], ['Contrato de renta', 'Firmado por tres años'], ['Aviso sanitario', 'b:No hace falta, solo vendemos café y pan'], ['Protección civil', 'c:Venció en 2024'], ['Extintores', 'Revisados este mes']]),
      fallas: { a: { n: 'Uso no permitido', e: 'Impide obtener la licencia. Debió revisarse antes de rentar.' }, b: { n: 'Falta el aviso', e: 'Vender alimentos y bebidas obliga a presentarlo.' }, c: { n: 'Permiso vencido', e: 'Hay que renovarlo antes de abrir.' } } },
    { t: 'Tienda en línea de cosméticos', bien: 'Este punto está bien.', html: ficha([['Punto', 'Situación'], ['Marca', 'a:La registraremos cuando seamos famosos'], ['RFC', 'Con actividad empresarial'], ['Aviso de privacidad', 'b:Copiado de otra tienda, con su nombre'], ['Términos de venta', 'Publicados con costos de envío'], ['Facturas', 'c:Solo si el cliente insiste mucho'], ['Clase de marca', 'Cosméticos, consultada en el buscador del IMPI']]),
      fallas: { a: { n: 'Marca sin proteger', e: 'Otra persona puede registrarla antes.' }, b: { n: 'Aviso ajeno', e: 'Debe decir quién reúne los datos y para qué.' }, c: { n: 'Facturación condicionada', e: 'La factura se entrega cuando el cliente la pide.' } } }])],
  ['Permisos a la medida', 'Giro en regla', 'Arma los permisos de tres negocios.', 'Elige todos los necesarios y ninguno de más.', simular([
    ['Fonda con seis mesas', { uso: 1, lic: 1, civ: 1, san: 1, alc: 0, res: 0 }, 'Vende comida y refrescos. No vende alcohol.'], ['Bar con botanas', { uso: 1, lic: 1, civ: 1, san: 1, alc: 1, res: 0 }, 'Vende cerveza y prepara alimentos.'], ['Taller mecánico', { uso: 1, lic: 1, civ: 1, san: 0, alc: 0, res: 1 }, 'Cambia aceite, filtros y baterías.']].map(([t, R, nota]) => {
      const N = { uso: ['Uso de suelo', 'El predio debe permitir el giro'], lic: ['Licencia de funcionamiento', 'Para operar el local'], civ: ['Protección civil', 'Salidas y extintores'], san: ['Aviso sanitario', 'Para alimentos y bebidas'], alc: ['Licencia de alcoholes', 'Para vender bebidas alcohólicas'], res: ['Manejo de residuos', 'Para aceites y sustancias peligrosas'] };
      return { t, nota: nota + ' Los nombres cambian según el municipio.', e: 'Necesita: ' + Object.keys(N).filter(k => R[k]).map(k => N[k][0].toLowerCase()).join(', ') + '.', sol: { p: Object.keys(N).filter(k => R[k]) }, g: [['p', 'Permisos', Object.keys(N).map(k => [k, N[k][0], N[k][1]]), true]],
        ver: s => { const falta = Object.keys(N).filter(k => R[k] && !s.p.includes(k)), sobra = s.p.filter(k => !R[k]); return { filas: [['Elegidos', String(s.p.length)], ['Faltan', falta.length ? String(falta.length) : 'Ninguno', !falta.length, 'Falta al menos un permiso. Piensa en el local, la seguridad y lo que vende.'], ['No corresponden', sobra.length ? String(sobra.length) : 'Ninguno', !sobra.length, 'Uno de los elegidos no corresponde a este giro.']] }; } }; }))],
  ['Reto final', 'Permiso concedido', 'Seis preguntas del subtema.', 'Cifras de enero de 2027.', cuestionario([
    ['¿Cuánto dura el registro de una marca?', '10 años renovables', '1 año', '5 años sin renovar', 'Para siempre', 'Se renueva por periodos iguales.'],
    ['Con ingresos de 30 000 y una tasa de 1.10%, el ISR es:', '330 pesos', '3 300 pesos', '33 pesos', '1 100 pesos', '30 000 × 0.011 = 330.'],
    ['En RESICO de personas físicas el impuesto se calcula sobre:', 'Lo cobrado, sin restar gastos', 'La utilidad', 'El capital', 'Los sueldos', 'La tasa es baja, pero los gastos no se restan.'],
    ['¿Hasta qué ingreso anual admite RESICO a personas físicas en 2027?', '5 millones de pesos', '500 mil pesos', '50 millones', 'Sin límite', 'También hay requisitos y excepciones.'],
    ['Una marca se registra por:', 'Clases de productos o servicios', 'Colores', 'Municipios', 'Número de empleados', 'La protección cubre las clases solicitadas.'],
    ['¿Qué se revisa antes de rentar?', 'El uso de suelo', 'El menú', 'El uniforme', 'La música', 'Sin uso permitido no habrá licencia.']])]] });
})();
