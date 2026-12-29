(() => {
const { actividad, clasificar, cuestionario, simular, barra, esc } = DIN;
actividad({ id: '2.4', unidad: 'Unidad II. Entorno económico y empresarial', tema: 'Localización y dimensión de la empresa', titulo: 'El mejor lugar',
  intro: 'Encuentra el mejor lugar. Cambia los pesos de cada criterio y mira cómo cambia el ganador.',
  logro: 'Comparas ubicaciones con criterios claros y revisas el uso de suelo.',
  niveles: [
  ['Matriz de ubicación', 'Buen lugar', 'Resuelve tres casos.', 'Elige qué criterio pesa más y el local que gana.', simular([
    ['Papelería escolar', 'Vive de estudiantes que pasan caminando.', { flujo: 'Paso de estudiantes', renta: 'Renta accesible', bodega: 'Espacio de bodega' }, { A: ['Frente a la escuela', 9, 4, 4], B: ['Plaza lejana', 5, 6, 6], C: ['Bodega industrial', 1, 9, 9] }, 'flujo', 'A', 'Sin paso de estudiantes no hay ventas, aunque la renta sea baja.'],
    ['Almacén de tienda en línea', 'Nadie visita el lugar. Guarda y envía paquetes.', { flujo: 'Paso de peatones', renta: 'Renta accesible', bodega: 'Espacio y acceso de camiones' }, { A: ['Centro', 10, 2, 3], B: ['Barrio', 6, 7, 5], C: ['Parque industrial', 1, 7, 10] }, 'bodega', 'C', 'Un almacén necesita espacio y salida para camiones.'],
    ['Consultorio que empieza', 'Atiende solo con cita y su efectivo es muy limitado.', { flujo: 'Paso de peatones', renta: 'Renta accesible', bodega: 'Espacio' }, { A: ['Torre médica', 8, 2, 5], B: ['Casa adaptada con uso permitido', 5, 9, 6], C: ['Plaza', 9, 3, 6] }, 'renta', 'B', 'Con citas, el paso de peatones importa menos que una renta que pueda pagar.']].map(([t, nota, C, L, pc, ps, e]) => {
      const K = Object.keys(C), tot = (l, w) => K.reduce((a, k, i) => a + L[l][i + 1] * (k === w ? .6 : .2), 0);
      return { t, nota, e, sol: { w: pc, l: ps }, g: [['w', 'Criterio con 60% del peso', K.map(k => [k, C[k], 'Los otros dos pesan 20%'])], ['l', 'Local elegido', Object.keys(L).map(l => [l, L[l][0], K.map((k, i) => L[l][i + 1]).join(' / ')])]],
        ver: s => { const T = Object.keys(L).map(l => [l, tot(l, s.w)]), m = Math.max(...T.map(x => x[1])); return { html: T.map(([l, v]) => barra(esc(L[l][0]), v, 10, v.toFixed(1), v < m)).join(''), filas: [['Criterio principal', C[s.w], s.w === pc, 'Piensa de dónde vienen sus ventas o qué lo puede quebrar.'], ['Local', L[s.l][0], tot(s.l, s.w) === m, 'Otro local obtiene más puntos con esos pesos.']] }; } }; }))],
  ['¿Macro o micro?', 'Ubicación precisa', 'Clasifica ocho preguntas.', '¿La pregunta elige la región o el punto exacto?', clasificar(['Macrolocalización|Región o ciudad', 'Microlocalización|Predio o local'], [
    ['¿Qué ciudad tiene más demanda?', 0, 'Compara regiones.'], ['¿El predio permite el giro?', 1, 'Se revisa el uso de suelo de un predio.'], ['¿Hay estacionamiento?', 1, 'Es un detalle del lugar.'], ['¿Qué estado tiene mejores carreteras?', 0, 'Es infraestructura regional.'], ['¿Cuánto cuesta la renta de esta esquina?', 1, 'Es un local concreto.'], ['¿Dónde se produce el insumo principal?', 0, 'Orienta la elección de la región.'], ['¿La banqueta es accesible?', 1, 'Se observa en el sitio.'], ['¿Qué región tiene agua suficiente?', 0, 'Es un recurso regional.']])],
  ['Reto final', 'Punto exacto', 'Seis preguntas del subtema.', 'Usa la matriz de puntos.', cuestionario([
    ['Peso 25% y calificación 8. ¿Cuántos puntos aporta?', '2.0', '3.3', '20', '0.8', '8 × 0.25 = 2.'],
    ['¿Cuánto deben sumar los pesos?', '100%', '10%', '50%', 'Lo que salga', 'Así los totales son comparables.'],
    ['¿Qué confirmas antes de firmar la renta?', 'El uso de suelo', 'El color', 'La música', 'El nombre del vecino', 'Sin uso permitido no hay licencia.'],
    ['Dos locales difieren por una décima. ¿Qué haces?', 'Revisar pesos y visitar otra vez', 'Elegir sin pensar', 'Rentar los dos', 'Cerrar', 'La diferencia es demasiado pequeña.'],
    ['¿Por qué varias zapaterías se juntan?', 'Atraen a clientes que quieren comparar', 'Por obligación', 'Para subir la renta', 'Por error', 'La zona se vuelve destino de compra.'],
    ['¿Qué pesa más en un almacén en línea?', 'Espacio y salida de envíos', 'Vitrina', 'Peatones', 'Terraza', 'Nadie compra en el sitio.']])]] });
})();
