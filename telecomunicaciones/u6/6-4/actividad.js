/* Actividad 6.4 · Doctor de capas */
(({ actividad, clasificar, cuestionario, ordenar, simular, tabla }) => {
const PB = { luz: 'Luz del puerto', ip: 'Dirección IP', gw: 'Puerta de enlace', ext: 'Dirección externa', dns: 'Nombre de un sitio' };
const pac = (t, r, capa, e) => ({ t, nota: 'Lee las pruebas de abajo hacia arriba. La primera que falla señala la capa.', previo: tabla(Object.entries(PB).map(([k, n]) => [n, r[k][1], r[k][0]])), e, sol: { c: capa }, g: [['c', '¿Dónde está la falla?', [['1', 'Capa 1, física'], ['2', 'Capa 2 o DHCP', 'No llega al servicio que asigna direcciones'], ['3', 'Capa 3, salida a internet'], ['7', 'Capa 7, resolución de nombres']]]], ver: s => ({ filas: [['¿Explica todas las pruebas?', s.c == capa ? 'Sí' : 'No', s.c == capa, 'Fíjate en la primera prueba que falla y en las que sí funcionan.']] }) });
const si = x => [true, x], no = x => [false, x];
actividad({ id: "6.4", unidad: "Unidad VI. Introducción a redes de telecomunicaciones", tema: "Modelos de referencia (OSI, TCP/IP)", titulo: "Doctor de capas",
  intro: "Pon el estetoscopio en cada capa: envuelve un mensaje, coloca protocolos y encuentra dónde está la enfermedad.",
  logro: "Encapsulas, relacionas protocolos con capas y diagnosticas de abajo hacia arriba.",
  niveles: [
['Envuelve el mensaje','Cartero de capas','Ordena dos recorridos.','Al enviar, cada capa agrega su sobre. Al recibir, se abren en orden inverso.',ordenar([
['Enviar un mensaje','Escribes en el navegador.','Los bits salen por el cable.','Baja por las capas.',[['La aplicación crea el mensaje HTTP','Capa 7.'],['TCP agrega puertos y número de secuencia','Capa 4: segmento.'],['IP agrega direcciones de origen y destino','Capa 3: paquete.'],['Ethernet agrega direcciones MAC y CRC','Capa 2: trama.'],['La tarjeta convierte los bits en señal','Capa 1.']]],
['Diagnosticar de abajo hacia arriba','No abre una página.','Sabes qué capa falla.','Comprueba primero lo que sostiene a lo demás.',[['Revisar la luz del puerto','Capa 1.'],['Comprobar que haya una dirección IP válida','Capas 2 y 3.'],['Probar la puerta de enlace','Capa 3, dentro de la red.'],['Probar una dirección externa','Capa 3, fuera de la red.'],['Resolver un nombre','Capa 7: DNS.']]]])],
['Cada protocolo en su capa','Anatomista de protocolos','Ubica ocho protocolos.','Pregunta si une vecinos, redes, programas o servicios.',clasificar(['Física y enlace|Capas 1 y 2','Red|Capa 3','Transporte|Capa 4','Aplicación|Capas 5 a 7'],[
['IP',1,'Lleva paquetes entre redes distintas.'],['Ethernet',0,'Entrega tramas entre vecinos.'],['TCP',2,'Asegura y ordena entre programas.'],['DNS',3,'Traduce nombres a direcciones.'],['Wi-Fi',0,'Define señal y tramas locales.'],['UDP',2,'Es ligero y sin confirmación.'],['HTTP',3,'Pide y entrega páginas.'],['ICMP, el que usa ping',1,'Acompaña a IP para avisos y pruebas.']])],
['Atiende a los pacientes','Doctor de capas','Diagnostica cuatro equipos.','Verde: funciona. Rojo: falla.',simular([
pac('Aula 3',{luz:no('Apagada'),ip:no('No tiene'),gw:no('Sin respuesta'),ext:no('Sin respuesta'),dns:no('Falla')},'1','Sin luz no hay enlace: cable suelto, puerto apagado o conector dañado.'),
pac('Biblioteca',{luz:si('Encendida'),ip:no('169.254.10.8'),gw:no('Sin respuesta'),ext:no('Sin respuesta'),dns:no('Falla')},'2','169.254 es una dirección que el equipo se asignó solo. No llega a DHCP.'),
pac('Dirección',{luz:si('Encendida'),ip:si('192.168.1.20'),gw:si('Responde'),ext:no('Sin respuesta'),dns:no('Falla')},'3','La red local está bien. Falla la salida: enrutador u operador.'),
pac('Taller',{luz:si('Encendida'),ip:si('192.168.1.31'),gw:si('Responde'),ext:si('Responde'),dns:no('Falla')},'7','Hay internet, pero no se traducen los nombres: DNS.')])],
['Reto final','Jefe de diagnóstico','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['La unidad de la capa de enlace se llama:','Trama','Paquete','Segmento','Mensaje','Lleva direcciones MAC y CRC.'],
['Un enrutador toma decisiones con:','La dirección IP','La dirección MAC de la aplicación','El color del cable','La contraseña','Trabaja en la capa 3.'],
['Puedes hacer ping a 8.8.8.8, pero no abrir sitios por nombre. Falla:','DNS','El cable','La tarjeta de red','La dirección IP','Las capas inferiores funcionan.'],
['Un sensor envía 12 bytes con 58 de sobres. Conviene:','Reunir varias lecturas en una trama','Agregar más encabezados','Usar otra capa física','Enviar más seguido','Se aprovecha solo 17%.'],
['¿Qué modelo se usa en la práctica en internet?','TCP/IP','OSI con sus protocolos originales','Shannon','Kerckhoffs','OSI se conserva como lenguaje para describir funciones.'],
['QUIC no encaja bien en una sola capa porque:','Reúne funciones de transporte y cifrado sobre UDP','Es un cable','Trabaja sin bits','Es una antena','Los modelos son mapas, no el territorio.']])]
] });
})(TEL);
