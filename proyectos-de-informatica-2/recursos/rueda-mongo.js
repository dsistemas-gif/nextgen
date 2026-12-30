// Rueda Libre en documentos (datos ficticios). MongoDB 8.0
// Uso: mongosh "mongodb://localhost/rueda" rueda-mongo.js
// Reemplaza las colecciones viaje y estacion de la base en uso.
db.viaje.drop();
db.viaje.insertMany([
{_id:5001,usuario:{id:1,nombre:'Dana Ríos'},bici:201,origen:'Parque Norte',destino:'Mercado Viejo',minutos:22,costo:12},
{_id:5002,usuario:{id:2,nombre:'Omar Peña'},bici:203,origen:'Universidad',destino:'Plaza Central',minutos:45,costo:35,incidencias:['batería baja']},
{_id:5003,usuario:{id:1,nombre:'Dana Ríos'},bici:202,origen:'Mercado Viejo',destino:'Parque Norte',minutos:25,costo:12},
{_id:5004,usuario:{id:4,nombre:'Teo Mena'},bici:206,origen:'Plaza Central',destino:'Universidad',minutos:18,costo:28,calificacion:5},
{_id:5005,usuario:{id:3,nombre:'Lucía Vera'},bici:201,origen:'Mercado Viejo',destino:'Plaza Central',minutos:35,costo:18,calificacion:3,incidencias:['cadena','asiento']},
{_id:5006,usuario:{id:5,nombre:'Nora Paz'},bici:203,origen:'Plaza Central',destino:'Estadio',minutos:60,costo:42,calificacion:4},
{_id:5007,usuario:{id:2,nombre:'Omar Peña'},bici:202,origen:'Parque Norte',destino:'Mercado Viejo',minutos:15,costo:12}]);
db.estacion.drop();
db.estacion.insertMany([{_id:'Parque Norte',zona:'Norte'},{_id:'Universidad',zona:'Norte'},{_id:'Mercado Viejo',zona:'Centro'},{_id:'Plaza Central',zona:'Centro'},{_id:'Estadio',zona:'Sur'}]);
print("viajes: " + db.viaje.countDocuments() + ", estaciones: " + db.estacion.countDocuments());   // 7 y 5
