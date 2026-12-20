// Payback check: node test/sim.js [spins]
// Runs the engine straight out of index.html, with lake casts dropped at random times.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const m = { exports: {} };
new Function('module', html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1])(m);
const E = m.exports, N = +process.argv[2] || 2e6, R = Math.random;

const lakes = 4000, per = {}, kinds = {};
for (const casts of [3, 4, 5]) {
  let sum = 0;
  for (let i = 0; i < lakes; i++) {
    const L = new E.Lake(casts, R);
    while (L.state !== 'done') {
      for (let t = 1 + R() * 5; t > 0; t -= .02) L.step(.02);
      L.drop();
      while (L.state !== 'show') L.step(.02);
      kinds[L.caught.k] = (kinds[L.caught.k] || 0) + 1;
      L.next();
    }
    sum += L.total;
  }
  per[casts] = sum / lakes;
}
let base = 0, nite = 0, fish = 0, hits = 0, nF = 0, nM = 0;
const lake = r => { if (r.lures >= 3) { fish += per[Math.min(5, r.lures)]; nF++; } };
for (let i = 0; i < N; i++) {
  const r = E.spin(false, R);
  base += r.pay / 20; if (r.pay) hits++; lake(r);
  if (r.moons >= 3) { nM++; for (let k = 0; k < E.NIGHT_SPINS; k++) { const q = E.spin(true, R); nite += q.pay / 20; lake(q); } }
}
const pc = x => (100 * x / N).toFixed(1) + '%';
console.log('lines', pc(base), '| night spins', pc(nite), '| fishing', pc(fish), '| TOTAL', pc(base + nite + fish));
console.log('hit rate', pc(hits), '| fishing 1 in', (N / nF).toFixed(0), '| night 1 in', (N / nM).toFixed(0));
console.log('avg lake prize (x bet)', per, kinds);
