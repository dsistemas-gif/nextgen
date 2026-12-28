(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '5.4', unidad: 'Unidad V. Arquitecturas avanzadas', tema: 'Computación en la nube', titulo: '¿Rentar o comprar?',
  intro: 'La nube no siempre es más barata, ni comprar siempre es más seguro. Haz las cuentas para tres clientes.',
  logro: 'Repartes responsabilidades en la nube y comparas costos con datos.',
  niveles: [
    ['¿A quién le toca?', 'Contrato claro', 'Reparte nueve responsabilidades.', 'Compara IaaS, PaaS y SaaS.', clasificar(['Siempre el cliente|En los tres modelos', 'Siempre el proveedor|En los tres modelos', 'Depende|Cambia según el modelo'], [
      ['Decidir quién entra a los datos', 0, 'La primera fila de la figura es tuya en todos los modelos.'], ['Cambiar un disco dañado del centro de datos', 1, 'El equipo físico es suyo.'], ['Actualizar el sistema operativo', 2, 'En IaaS te toca a ti. En PaaS y SaaS, al proveedor.'], ['Enfriar los servidores', 1, 'Pertenece al edificio.'], ['Usar contraseñas fuertes', 0, 'Tus cuentas son tu responsabilidad.'],
      ['Corregir errores de la aplicación', 2, 'En SaaS le toca al proveedor. En los demás, a ti.'], ['Vigilar la entrada al edificio', 1, 'Es seguridad física.'], ['Clasificar qué datos son confidenciales', 0, 'Solo tú conoces su valor.'], ['Instalar el entorno para ejecutar programas', 2, 'En PaaS ya viene incluido.']])],
    ['Haz las cuentas', 'Contador de la nube', 'Aconseja a tres clientes.', 'Precios de ejemplo: un servidor propio cuesta 1 500 pesos al mes con todo incluido. En la nube, 4 pesos por hora.', (() => {
      const caso = (t, nota, base, hB, pico, hP, max, sol, e) => ({ t, nota, e, sol, g: [['d', 'Dónde', [['p', 'Servidores propios', '1 500 pesos al mes cada uno'], ['n', 'Nube', '4 pesos por hora cada uno']]], ['m', 'Cantidad', [['b', 'Para la demanda normal', base + (base === 1 ? ' servidor' : ' servidores')], ['x', 'Para la demanda máxima', pico + (pico === 1 ? ' servidor' : ' servidores')], ['e', 'Elástica', 'Se ajusta cada hora']]]], ver: ({ d, m }) => { if (d === 'p' && m === 'e') return { filas: [['Posible', 'No', false, 'Un servidor comprado se paga aunque esté apagado.']] }; const s = m === 'b' ? base : pico, c = d === 'p' ? s * 1500 : 4 * (m === 'e' ? base * hB + pico * hP : s * 720), ok = m !== 'b' || base >= pico; return { filas: [['Atiende la demanda máxima', ok ? 'Sí' : 'No', ok, 'El sistema se caerá el día más importante.'], ['Costo mensual', c.toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos', c <= max, 'La meta es ' + max.toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos o menos.']] }; } });
      return simular([
        caso('Boletos Marimba', 'Usa 1 servidor durante 710 horas y 17 durante las 10 horas de venta. Meta: 5 000 pesos al mes.', 1, 710, 17, 10, 5000, { d: 'n', m: 'e' }, '4 × (710 + 170) = 3 520 pesos. Comprar para el pico costaría 25 500.'),
        caso('Laboratorio con carga constante', 'Usa 10 servidores las 720 horas del mes. Meta: 20 000 pesos.', 10, 720, 10, 0, 20000, { d: 'p', m: 'x' }, 'Propios: 15 000 pesos. En la nube: 28 800. Con uso constante puede convenir comprar.'),
        caso('Taller que trabaja 8 horas, 22 días', 'Usa 1 servidor solo 176 horas al mes. Meta: 1 000 pesos.', 1, 176, 1, 0, 1000, { d: 'n', m: 'e' }, '4 × 176 = 704 pesos, si alguien lo apaga al salir.')]); })()],
    ['Reto final', 'Nube despejada', 'Seis preguntas del subtema.', 'Ten a la mano una calculadora.', cuestionario([
      ['Un edificio usa 900 kW y sus equipos de cómputo 600. ¿Cuál es el PUE?', '1.5', '0.67', '300', '1.0', '900 ÷ 600 = 1.5. Cerca de 1 es mejor.'],
      ['¿Cuánta falla permite un 99.9% en un mes de 30 días?', 'Unos 43 minutos', 'Unos 4 segundos', 'Unas 7 horas', 'Un día', '43 200 minutos × 0.001 = 43.2.'],
      ['Usar un correo web es un ejemplo de:', 'SaaS', 'IaaS', 'PaaS', 'Un hipervisor', 'Solo usas la aplicación.'],
      ['¿Qué comparten los contenedores de un mismo servidor?', 'El núcleo del sistema operativo', 'Las contraseñas', 'La pantalla', 'Nada', 'Por eso son más ligeros que una máquina virtual.'],
      ['¿Qué suele inflar la factura de la nube?', 'Máquinas olvidadas encendidas', 'El color del sitio', 'La cantidad de letras', 'El clima', 'Se previene con alertas de gasto.'],
      ['¿Qué es la elasticidad?', 'Agregar o quitar recursos según la demanda', 'Comprar cables largos', 'Tener un solo servidor', 'Guardar todo en papel', 'Es la gran ventaja con demanda variable.']])]] });
})();
