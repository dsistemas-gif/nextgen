(() => {
const { actividad, clasificar, cuestionario, ordenar } = BD;
actividad({ id: '6.2', unidad: 'Unidad VI. Diseño físico e implementación', tema: 'Implementación en un SGBD', titulo: 'Puesta en marcha',
  intro: 'Del script al servidor, sin saltarse pasos. Después descubre a qué SGBD pertenece cada instrucción.',
  logro: 'Implementas y verificas una base, y reconoces diferencias entre SGBD.',
  niveles: [
    ['Instala en orden', 'Buen arranque', 'Ordena dos procedimientos.', 'Elige lo que sigue.', ordenar([
      ['Poner en marcha la base escolar', 'Servidor recién instalado', 'Base en producción', 'No puedes cargar datos en tablas que no existen.', [['Crear la base con utf8mb4', 'Admite acentos, eñes y emojis.'], ['Crear el usuario de la aplicación', 'Nunca se usa root.'], ['Ejecutar el script de tablas', 'Primero las tablas referidas.'], ['Cargar los datos', 'Desde un archivo revisado.'], ['Verificar cantidades, huérfanos y acentos', 'Sin verificación no hay entrega.'], ['Pasar a producción', 'Con respaldo y documentación.']]],
      ['Script de tablas de la veterinaria', 'Base vacía', 'Esquema completo', 'Cada tabla necesita que ya existan las que menciona.', [['CREATE TABLE dueno', 'No depende de nadie.'], ['CREATE TABLE mascota', 'Menciona a dueno.'], ['CREATE TABLE consulta', 'Menciona a mascota.'], ['CREATE TABLE receta', 'Menciona a consulta.']]]])],
    ['¿De quién es esta instrucción?', 'Políglota', 'Clasifica nueve elementos.', 'Elige el SGBD al que pertenece.', clasificar(['MySQL|', 'PostgreSQL|', 'Oracle|'], [
      ['id INT AUTO_INCREMENT', 0, 'En los otros se usa IDENTITY.'], ['nombre VARCHAR2(80)', 2, 'VARCHAR2 es propio de Oracle.'], ['Puerto habitual 5432', 1, 'MySQL usa 3306 y Oracle 1521.'], ['pgAdmin', 1, 'Es su herramienta gráfica más conocida.'], ['mysqldump', 0, 'Genera respaldos lógicos.'],
      ['SQL Developer', 2, 'Herramienta gráfica de Oracle.'], ['pg_dump', 1, 'Respalda bases PostgreSQL.'], ['Motor InnoDB', 0, 'Es su motor de almacenamiento habitual.'], ['Puerto habitual 1521', 2, 'Es el del listener de Oracle.']])],
    ['Reto final', 'En producción', 'Seis preguntas del subtema.', 'Piensa como quien entrega el sistema.', cuestionario([
      ['Muñoz aparece como MuÃ±oz. ¿Qué ocurre casi siempre?', 'Se lee con una codificación distinta', 'Se borraron los datos', 'Hay un virus', 'Falta un índice', 'Los bytes suelen estar bien y se interpretan mal.'],
      ['Cargaste 1 250 filas y hay 1 248. ¿Qué haces primero?', 'Revisar los avisos de la carga', 'Inventar las dos que faltan', 'Quitar UNIQUE', 'Ignorarlo', 'Los avisos dicen qué filas se rechazaron y por qué.'],
      ['¿Por qué la app no debe conectarse como root?', 'Un ataque tendría control total', 'Root es más lento', 'Root no puede leer', 'Es más caro', 'Se aplica el mínimo privilegio.'],
      ['¿Qué datos van en el entorno de pruebas?', 'Ficticios o anonimizados', 'Los reales, tal cual', 'Ninguno', 'Las contraseñas', 'En pruebas entra más gente y hay menos protección.'],
      ['¿Qué formato de fecha evita confusiones al cargar?', 'AAAA-MM-DD', 'DD/MM/AA', 'MM/DD/AA', 'Texto libre', '03/04/2025 puede leerse de dos maneras.'],
      ['¿Qué versión eliges para un proyecto nuevo?', 'Una con soporte vigente', 'La más antigua', 'Una beta', 'Da igual', 'Las versiones sin soporte ya no reciben correcciones de seguridad.']])]] });
})();
