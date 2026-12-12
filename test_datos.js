// node test_datos.js → comprueba que todas las preguntas están bien formadas
const fs = require("fs");
const TEMAS = new Function(fs.readFileSync(__dirname + "/datos.js", "utf8") + "; return TEMAS;")();
const assert = require("assert");
let n = 0, ids = new Set();
for (const t of TEMAS) {
  assert(!ids.has(t.id), "id repetido " + t.id); ids.add(t.id);
  assert(t.teoria.length && t.teoria.every(c => c.length === 3 && c.every(Boolean)), "teoría " + t.id);
  for (const q of t.q) {
    n++;
    assert(q.length === 4 && q[1].length === 3 && new Set(q[1]).size === 3 && [0, 1, 2].includes(q[2]) && q[3], "pregunta mal: " + q[0]);
  }
}
console.log(`OK · ${TEMAS.length} temas · ${TEMAS.reduce((a, t) => a + t.teoria.length, 0)} fichas · ${n} preguntas`);
