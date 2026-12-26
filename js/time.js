const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const fmt = m => { m = ((m % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
const sum = list => list.reduce((a, s) => a + (Number(s.min) || 0), 0);
// Что влезает: обязательное всегда, дополнительное по порядку, пока есть время.
function plan(steps, now, exit) {
  const must = steps.filter(s => s.must);
  let left = exit - now - sum(must);
  const extra = [], skipped = [];
  steps.filter(s => !s.must).sort((a, b) => (a.pri || 9) - (b.pri || 9)).forEach(s => {
    if (s.min <= left) { extra.push(s); left -= s.min; } else skipped.push(s);
  });
  return { list: steps.filter(s => s.must || extra.includes(s)), skipped, late: sum(must) - (exit - now) };
}
