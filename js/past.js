// Отметить задним числом: вчера и раньше.
let key = shiftKey(dayKey(), -1);
const oldest = shiftKey(dayKey(), -14);
function entry() {
  const d = state.days[key] = Object.assign({ water: 0, meals: {}, snacks: 0, done: {}, later: {} }, state.days[key]);
  GROUPS.forEach(([k]) => { d.done[k] = d.done[k] || []; });
  return d;
}
function draw() {
  const d = state.days[key], { meals, cupMl } = state.settings;
  const btn = (on, attrs, name) => `<button class="block ${on ? 'orange' : ''}" ${attrs} aria-pressed="${on}"><b>${esc(name)}</b><span class="mark">${on ? '✓' : ''}</span></button>`;
  $('view').innerHTML = `
    <div class="row nav"><button class="small" id="prev" ${key <= oldest ? 'disabled' : ''}>←</button>
      <b>${key === shiftKey(dayKey(), -1) ? 'Вчера, ' : ''}${short(key)}</b>
      <button class="small" id="next" ${key >= shiftKey(dayKey(), -1) ? 'disabled' : ''}>→</button></div>
    ${GROUPS.map(([kind, title]) => `<h2>${title}</h2>` + state.settings[kind].map((s, i) => btn(marked(d, kind, s.name), `data-k="${kind}" data-i="${i}"`, s.name)).join('')).join('')}
    <h2>Еда</h2>${meals.map((m, i) => btn(!!(d && d.meals && d.meals[m]), `data-m="${i}"`, m)).join('')}
    <h2>Вода: ${(d && d.water) || 0} мл</h2>
    <div class="row"><button class="small" id="less">− чашка</button><button class="small" id="more">+ чашка</button></div>`;
  $('prev').onclick = () => { key = shiftKey(key, -1); draw(); };
  $('next').onclick = () => { key = shiftKey(key, 1); draw(); };
  $('more').onclick = () => { entry().water += cupMl; save(); draw(); };
  $('less').onclick = () => { const e = entry(); e.water = Math.max(0, e.water - cupMl); save(); draw(); };
  $('view').querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
    const e = entry(), kind = b.dataset.k, name = state.settings[kind][b.dataset.i].name;
    if (marked(e, kind, name)) [e.done, e.kept].forEach(x => { if (x && x[kind]) x[kind] = x[kind].filter(n => n !== name); });
    else e.done[kind].push(name);
    save(); draw();
  });
  $('view').querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
    const e = entry(), m = meals[b.dataset.m]; e.meals[m] = !e.meals[m]; save(); draw();
  });
}
draw();
