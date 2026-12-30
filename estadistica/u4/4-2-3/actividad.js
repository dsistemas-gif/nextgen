(() => {
const { actividad, clasificar, cuestionario, rejilla, plano, curva, tramo, seguido, explorar, capturar, pnorm } = DIN;
const D10 = [41, 44, 46, 48, 49, 51, 52, 54, 57, 60];
const Dk = (X, m, s) => { let D = 0, q = null; X.forEach((x, i) => { const F = pnorm(x, m, s), a = (i + 1) / X.length - F, b = F - i / X.length; if (a > D) { D = a; q = [x, F, (i + 1) / X.length]; } if (b > D) { D = b; q = [x, F, i / X.length]; } }); return { D, q }; };
const ls = z => z > 5 ? -z * z / 2 - Math.log(z * 2.5066283 * (1 + 1 / (z * z))) : Math.log(pnorm(-z));
const A2 = (X, m, s) => { const n = X.length, Z = X.map(x => (x - m) / s); return -n - Z.reduce((t, z, i) => t + (2 * i + 1) * (ls(-z) + ls(Z[n - 1 - i])), 0) / n; };
const escal = (X, m, s, a, b) => { const { q } = Dk(X, m, s), n = X.length, p = []; let y = 0, x0 = a; X.forEach((x, i) => { p.push(tramo([x0, y], [x, y], '#8b8d92', { w: 2.5 }), tramo([x, y], [x, (i + 1) / n], '#8b8d92', { w: 2.5 })); y = (i + 1) / n; x0 = x; }); p.push(tramo([x0, 1], [b, 1], '#8b8d92', { w: 2.5 }), curva(x => pnorm(x, m, s), '#2b2b2e'), tramo([q[0], q[1]], [q[0], q[2]], '#e30613', { w: 5 })); return plano([a, b, 0, 1.08], p, { igual: false, paso: [b - a > 40 ? 10 : 5, .25] }); };
const fin2 = k => [...D10.slice(0, 8), 57 + k, 60 + k];
let xa = 0; while (xa < 40 && A2(fin2(xa), 50, 6) <= 2.492) xa++;
actividad({ id: '4.2.3', unidad: 'Unidad IV. Pruebas de bondad de ajuste y pruebas no paramétricas', tema: 'Pruebas de Kolmogorov-Smirnov y de Anderson-Darling', titulo: 'Escalera contra curva',
  intro: 'Los datos suben por escalones. El modelo, por una rampa.',
  logro: 'Mides la distancia entre datos y modelo, y distingues qué ve cada prueba.',
  niveles: [
    ['Acerca la curva', 'Ajuste fino', 'Mueve la curva teórica y después un dato.', 'Gris: la escalera de los datos. Negro: la curva normal. Rojo: la distancia máxima D.', explorar([
      { t: 'Mueve la curva normal hasta que D sea de 0.08 o menos', c: [['m', 'Media', 40, 60, 1, 44], ['s', 'Desviación', 2, 12, 1, 3]], ver: v => escal(D10, v.m, v.s, 30, 70) + rejilla(['Media', 'Desviación', 'D'], [[v.m, v.s, Dk(D10, v.m, v.s).D.toFixed(3)]]), meta: v => Dk(D10, v.m, v.s).D <= .08 ? '' : Math.abs(v.m - 50) > 1 ? 'La curva está corrida. Mueve la media.' : 'El centro va bien. Ajusta la desviación.', sol: { m: 50, s: 6 }, e: 'La curva pasa por en medio de los escalones.' },
      { t: 'Aleja los dos datos mayores hasta que Anderson-Darling rechace el modelo', nota: 'Modelo fijo: media 50 y desviación 6. Valores críticos: D = 0.409 y A^2 = 2.492. Busca la distancia más pequeña.', c: [['x', 'Unidades que se alejan', 0, 40, 1, 0]], ver: v => escal(fin2(v.x), 50, 6, 30, 105) + rejilla(['Prueba', 'Valor', 'Crítico', 'Decisión'], [['D', Dk(fin2(v.x), 50, 6).D.toFixed(3), '0.409', Dk(fin2(v.x), 50, 6).D > .409 ? 'Rechaza' : 'No rechaza'], ['A^2', A2(fin2(v.x), 50, 6).toFixed(2), '2.492', A2(fin2(v.x), 50, 6) > 2.492 ? 'Rechaza' : 'No rechaza']]), meta: v => v.x === xa ? '' : v.x < xa ? 'Anderson-Darling todavía no rechaza.' : 'Ya rechazaba con una distancia menor.', sol: { x: xa }, e: 'D casi no se movió, porque dos datos pesan 2 de 10. Anderson-Darling da más peso a los extremos.' }])],
    ['Calcula la distancia', 'Medida exacta', 'Resuelve seis ejercicios.', 'Con α = 0.05 y n grande, el crítico de D es 1.36/√n.', capturar([
      { t: 'Hay 20 datos. ¿Cuánto sube la escalera en cada uno?', c: [['Escalón', .05]], pista: '1/20.', e: 'Cada dato aporta 0.05.' },
      { t: 'Datos: 3, 5, 8, 9. ¿Cuánto vale la escalera en x = 6?', c: [['F_n(6) =', .5]], pista: 'Cuenta cuántos datos son 6 o menos.', e: 'Dos de cuatro: 0.5.' },
      { t: 'Tercer dato de 5, con F(x) = 0.48. Calcula las dos distancias', c: [['Arriba', .12], ['Abajo', .08]], pista: '3/5 - 0.48 y 0.48 - 2/5.', e: '0.60 - 0.48 = 0.12 y 0.48 - 0.40 = 0.08.' },
      { t: 'Las distancias son 0.07, 0.11, 0.18, 0.09 y 0.14. ¿Cuánto vale D?', c: [['D =', .18]], pista: 'Es la mayor.', e: 'D solo mira la distancia más grande.' },
      { t: 'n = 400. Calcula el valor crítico aproximado', c: [['Crítico', .068]], pista: '1.36/20.', e: 'Con más datos se exige más parecido.' },
      { t: 'El segundo dato de 8 tiene z = 0, así que F(x) = 0.5. ¿Qué distancia hay por arriba de la escalera, con (i - 1)/n?', c: [['Distancia', .375]], pista: '0.5 - 1/8.', e: '0.5 - 0.125 = 0.375.' }])],
    ['¿Cuál prueba lo ve?', 'Doble vigilancia', 'Clasifica ocho frases y responde seis preguntas.', 'Compara lo que mira cada prueba.', seguido(clasificar(['Kolmogorov-Smirnov', 'Anderson-Darling'], [
      ['Solo mira la distancia vertical mayor', 0, 'Esa distancia es D.'], ['Suma las diferencias de toda la curva', 1, 'Por eso aprovecha más información.'], ['Da más peso a los extremos', 1, 'Vigila las colas.'], ['Su estadístico va de 0 a 1', 0, 'Es una diferencia de proporciones.'], ['Conviene para estudiar fallas raras o riesgos', 1, 'Lo importante está en las colas.'], ['Se puede leer directamente en el dibujo', 0, 'Es el tramo rojo.'], ['Su estadístico se llama A^2', 1, 'Lleva la inicial de Anderson.'], ['Con media y desviación estimadas usa la corrección de Lilliefors', 0, 'Sin ella casi nunca rechaza.']]), cuestionario([
      ['La escalera de los datos se llama', 'Distribución empírica', 'Histograma', 'Error estándar', 'Regresión', 'Es la proporción acumulada observada.'],
      ['Se rechaza el modelo cuando D es', 'Mayor que el crítico', 'Menor que el crítico', 'Igual a cero', 'Negativo', 'Una distancia grande indica mal ajuste.'],
      ['Con solo 5 datos, no rechazar', 'Dice muy poco', 'Prueba que son normales', 'Prueba que no lo son', 'Es imposible', 'La prueba tiene poca potencia.'],
      ['¿Qué ventaja tiene sobre ji-cuadrada?', 'No hay que agrupar los datos', 'Sirve para colores', 'No usa datos', 'Siempre rechaza', 'Trabaja con cada valor.'],
      ['La tabla clásica de D exige que μ y σ', 'Se conozcan de antemano', 'Se calculen con los datos', 'Sean cero', 'Sean iguales', 'Si se estiman, se usa Lilliefors.'],
      ['Para una variable nominal se usa', 'Ji-cuadrada', 'D', 'A^2', 'z', 'Sin orden no hay escalera.']]))]] });
})();
