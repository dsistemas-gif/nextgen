(() => {
const { actividad, clasificar, cuestionario, encontrar, lineas } = DIN;
actividad({ id: '6.1', unidad: 'Unidad VI. Seguridad y salud', tema: 'Seguridad laboral', titulo: 'Ojos de seguridad',
  intro: 'El cable estuvo ahí tres meses y nadie lo vio hasta que alguien cayó. Entrena tu mirada.',
  logro: 'Distingues peligro, riesgo y daño, y detectas condiciones inseguras.',
  niveles: [
    ['Tres palabras', 'Mirada precisa', 'Clasifica nueve frases.', 'El peligro existe. El riesgo se estima. El daño ya ocurrió.', clasificar(['Peligro|Puede causar daño', 'Riesgo|Probabilidad y gravedad', 'Daño|Ya ocurrió'], [
      ['Cable atravesado en el pasillo', 0, 'Es la fuente.'], ['Es muy probable tropezar y fracturarse', 1, 'Combina probabilidad y gravedad.'], ['Muñeca fracturada', 2, 'Es la consecuencia.'], ['Solvente sin tapa', 0, 'Es un peligro químico.'], ['Quemadura en la mano', 2, 'Es una lesión.'],
      ['Baja probabilidad de incendio, con gravedad alta', 1, 'Es una estimación.'], ['Máquina sin guarda', 0, 'Es un peligro mecánico.'], ['Pérdida de audición', 2, 'Es una enfermedad provocada por ruido.'], ['Posible caída desde tres metros, casi segura si llueve', 1, 'Estima qué tan probable es.']])],
    ['Recorrido', 'Inspector', 'Encuentra ocho fallas en dos lugares.', 'Toca cada renglón que represente un peligro.', encontrar([
      { t: 'Oficina de Nube Norte', bien: 'Eso está en orden.', html: lineas(['Extintor con revisión vigente', 'a:Extensión eléctrica con cinta en lugar de cubierta', 'Salida de emergencia señalada', 'b:Cajas apiladas frente a la salida', 'Botiquín completo y a la vista', 'c:Seis aparatos en un solo contacto', 'Pasillo libre de cables', 'd:Persona de pie en una silla con ruedas para alcanzar un archivo']),
        fallas: { a: { n: 'Cable dañado', e: 'Puede causar descarga o incendio. Se retira de uso.' }, b: { n: 'Salida bloqueada', e: 'En una emergencia cada segundo cuenta.' }, c: { n: 'Contacto sobrecargado', e: 'Se calienta y puede incendiarse.' }, d: { n: 'Silla como escalera', e: 'Rueda y provoca una caída. Se usa una escalera.' } } },
      { t: 'Bodega de un cliente', bien: 'Es una práctica segura.', html: lineas(['Ruta peatonal pintada en el piso', 'a:Montacargas conducido por alguien sin capacitación', 'b:Botella de refresco con un líquido limpiador sin etiqueta', 'Cajas pesadas en los estantes bajos', 'c:Sierra sin guarda', 'Lámparas limpias y encendidas', 'd:Aceite derramado sin señalar', 'Guantes de la talla de cada persona']),
        fallas: { a: { n: 'Operación sin capacitación', e: 'Solo lo maneja personal autorizado.' }, b: { n: 'Químico sin identificar', e: 'Alguien podría beberlo. Se usa el envase etiquetado.' }, c: { n: 'Máquina sin guarda', e: 'La protección física evita cortes.' }, d: { n: 'Piso resbaloso', e: 'Se señala y se limpia de inmediato.' } } } ])],
    ['Reto final', 'Vigía', 'Cinco preguntas del subtema.', 'Recuerda los tipos de peligro.', cuestionario([
      ['Tropiezas y no te lesionas. ¿Qué es?', 'Un incidente', 'Un accidente', 'Una enfermedad', 'Nada', 'Debe reportarse porque avisa.'],
      ['¿Qué tipo de peligro es el exceso de trabajo?', 'Psicosocial', 'Biológico', 'Químico', 'Eléctrico', 'No se ve, pero está en cualquier empresa.'],
      ['¿Quién tiene la responsabilidad principal de la seguridad?', 'El patrón', 'La persona lesionada', 'El cliente', 'Nadie', 'Todos participan, pero el patrón responde.'],
      ['¿Qué norma es voluntaria?', 'ISO 45001', 'NOM-035-STPS', 'NOM-017-STPS', 'La LFT', 'Las NOM de la STPS son obligatorias.'],
      ['¿Para qué se investiga un accidente?', 'Para evitar que se repita', 'Para castigar a alguien', 'Para llenar archivo', 'Para ocultarlo', 'Se busca la causa de fondo.']])]] });
})();
