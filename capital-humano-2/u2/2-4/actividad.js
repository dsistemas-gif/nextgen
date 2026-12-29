(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '2.4', unidad: 'Unidad II. Consideraciones éticas, sociales y legales', tema: 'Leyes de igualdad', titulo: '¿Qué ley te protege?',
  intro: 'Tres personas llegan a tu asesoría con un problema. Encuentra la norma y el primer paso.',
  logro: 'Ubicas las normas mexicanas de igualdad y sabes cómo actuar ante una violación.',
  niveles: [
    ['Caso y norma', 'Biblioteca legal', 'Relaciona ocho situaciones.', 'Elige la norma que lo trata de forma más directa.', clasificar(['Constitución|Principios', 'Ley Federal del Trabajo|Obligaciones del patrón', 'Convenio 190 OIT|Violencia y acoso', 'NMX-R-025|Voluntaria'], [
      ['Todas las personas son iguales ante la ley', 0, 'Los artículos 1 y 4 fijan el principio.'], ['Salario igual para trabajo igual en la empresa', 1, 'Lo ordena el artículo 86.'], ['Obtener un certificado de igualdad laboral', 3, 'La empresa lo solicita si quiere.'], ['Definición internacional de violencia laboral', 2, 'Es el tema central del convenio.'],
      ['Prohibido pedir certificado de no embarazo', 1, 'Está en el artículo 133.'], ['Protocolo de la empresa contra el acoso', 1, 'Es una obligación del artículo 132.'], ['Auditoría voluntaria de prácticas de igualdad', 3, 'Va más allá del mínimo legal.'], ['Prohibición general de discriminar por origen o género', 0, 'Está en el artículo 1.']])],
    ['Asesoría', 'Defensa de derechos', 'Atiende tres casos.', 'Identifica el problema y el primer paso.', decidir([
      ['Embarazo y renuncia', 'A una enfermera le piden firmar su renuncia una semana después de avisar que está embarazada.', [['¿Qué ocurre?', [['Posible despido por embarazo', '', 'Está prohibido por la LFT', 1], ['Una reestructura normal', '', 'Solo se elimina su puesto', 0]]], ['Primer paso', [['No firmar, guardar pruebas y pedir asesoría gratuita', '', 'Conserva sus derechos', 1], ['Firmar para evitar problemas', '', 'Dificulta su defensa', 0]]]], 'La Procuraduría de la Defensa del Trabajo orienta sin costo.'],
      ['Ascenso a cambio de una cita', 'Lo pide el jefe directo.', [['Conducta', [['Hostigamiento sexual', '', 'Hay subordinación', 1], ['Un asunto privado', '', 'Ocurre por su poder en el trabajo', 0]]], ['La empresa debe', [['Activar el protocolo y proteger a la persona', '', 'Detiene el riesgo', 1], ['Sentarlos a conversar', '', 'La expone ante quien tiene poder', 0]]]], 'En el hostigamiento hay una relación de subordinación.'],
      ['Mismo trabajo, distinto sueldo', 'Ella gana 24 000 pesos y él 27 000 con igual puesto, jornada y eficiencia.', [['¿Hay justificación?', [['No, si las condiciones son iguales', '', 'Se aplica el artículo 86', 1], ['Sí, él lo pidió', '', 'Pedir no cambia el trabajo', 0]]], ['Corrección', [['Subir el sueldo de ella y revisar otros puestos', '', 'Cierra la brecha', 1], ['Bajar el sueldo de él', '', 'Afecta derechos y no repara', 0]]]], 'A trabajo igual corresponde salario igual.']])],
    ['Reto final', 'Asesor de confianza', 'Cinco preguntas del subtema.', 'Recuerda qué norma dice qué.', cuestionario([
      ['¿Qué artículo de la LFT enumera prohibiciones al patrón?', 'El 133', 'El 1', 'El 86', 'El 500', 'El 132 enumera sus obligaciones.'],
      ['¿Qué distingue al hostigamiento del acoso?', 'La relación de subordinación', 'El horario', 'La edad', 'El lugar', 'En el acoso no hay subordinación, pero sí abuso de poder.'],
      ['¿Es obligatoria la NMX-R-025?', 'No, es voluntaria', 'Sí, para todas', 'Solo en bancos', 'Solo en escuelas', 'Certifica buenas prácticas.'],
      ['¿Qué hace primero RH ante una denuncia?', 'Proteger, documentar e investigar', 'Buscar culpables en el pasillo', 'Publicar los nombres', 'Pedir pruebas y esperar', 'La seguridad de la persona va primero.'],
      ['¿Ante quién se presenta una queja por discriminación?', 'CONAPRED', 'INEGI', 'INFONAVIT', 'SAT', 'Es el Consejo Nacional para Prevenir la Discriminación.']])]] });
})();
