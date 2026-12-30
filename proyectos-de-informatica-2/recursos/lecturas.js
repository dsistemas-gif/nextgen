// 100 000 lecturas ficticias para el subtema 5.2. MongoDB 8.0
// Uso: mongosh "mongodb://localhost/rueda" lecturas.js
// Reemplaza la colección lectura de la base en uso.
db.lectura.drop();
let lote = [];
for (let i = 1; i <= 100000; i++) {
  lote.push({ _id: i, bici: NumberInt(i * 7919 % 800 + 1), tipo: ["gps", "bateria", "candado"][i % 3],
    nivel: NumberInt(i * 13 % 101), fecha: new Date(Date.UTC(2026, 9, 1) + i * 8000) });
  if (lote.length === 10000) { db.lectura.insertMany(lote, { ordered: false }); lote = []; }
}
print("lecturas: " + db.lectura.countDocuments());   // 100000
