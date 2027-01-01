// Статистика по неделям: общий график, квадратики по каждому делу, вода и еда.
let start = monday(dayKey());
const counted = k => k >= firstKey() && k <= dayKey();

function percent(mon) {
  const days = week(mon).filter(counted), list = habits();
  if (!days.length || !list.length) return null;
  let n = 0;
  days.forEach(k => list.forEach(h => { if (marked(state.days[k], h.kind, h.name)) n++; }));
  return Math.round(100 * n / (days.length * list.length));
}
const bars = items => `<div class="bars">${items.map(x => `<div class="bar"><small>${x.top}</small>
  <div class="track"><i style="height:${x.h}%"></i></div><small>${x.label}</small></div>`).join('')}</div>`;

function draw() {
  const days = week(start), thisWeek = monday(dayKey()), first = monday(firstKey());
  const weeks = [5, 4, 3, 2, 1, 0].map(i => shiftKey(thisWeek, -7 * i)).filter(m => m >= first);
  const goal = state.settings.goalMl, meals = state.settings.meals.length;
  const rows = (kind, title) => {
    const list = state.settings[kind];
    if (!list.length) return '';
    return `<h2>${title}</h2>` + list.map(s => {
      const total = days.filter(counted).length;
      const n = days.filter(k => counted(k) && marked(state.days[k], kind, s.name)).length;
      return `<div class="card"><div class="head"><b>${esc(s.name)}</b><span>${total ? `${n} из ${total}` : ''}</span></div>
        <div class="week">${days.map(k => `<i class="${marked(state.days[k], kind, s.name) ? 'on' : counted(k) ? '' : 'none'}"></i>`).join('')}</div></div>`;
    }).join('');
  };
  $('view').innerHTML = `
    <div class="card"><div class="head"><b>Всё вместе по неделям</b></div>
      ${bars(weeks.map(m => { const p = percent(m) || 0; return { top: p + '%', h: p, label: short(m) }; }))}</div>
    <div class="row nav"><button class="small" id="prev" ${start <= first ? 'disabled' : ''}>←</button>
      <b>${short(days[0])} – ${short(days[6])}</b>
      <button class="small" id="next" ${start >= thisWeek ? 'disabled' : ''}>→</button></div>
    <div class="week names">${WD.map(w => `<span>${w}</span>`).join('')}</div>
    ${GROUPS.map(([k, t]) => rows(k, t)).join('')}
    <h2>Вода, мл</h2><div class="card">${bars(days.map((k, i) => { const w = (state.days[k] || {}).water || 0; return { top: w || '', h: Math.min(100, 100 * w / goal), label: WD[i] }; }))}</div>
    <h2>Еда, приёмов</h2><div class="card">${bars(days.map((k, i) => { const e = eatenIn(state.days[k]); return { top: e || '', h: meals ? Math.min(100, 100 * e / meals) : 0, label: WD[i] }; }))}</div>
    <a class="block orange center" href="../past/"><b>Отметить прошлый день</b></a>
    <button class="block sea center" id="csv"><b>Скачать таблицу</b>все дни</button>`;
  $('prev').onclick = () => { start = shiftKey(start, -7); draw(); };
  $('next').onclick = () => { start = shiftKey(start, 7); draw(); };
  $('csv').onclick = download;
}

// Таблица: строка на каждый день, 1 — сделано, 0 — нет.
function csvText() {
  const list = habits(), title = Object.fromEntries(GROUPS);
  const cell = v => `"${String(v).replace(/"/g, '""')}"`;
  const rows = [['Дата', ...list.map(h => `${title[h.kind]}: ${h.name}`), 'Вода, мл', 'Еда, приёмов', 'Перекусы']];
  for (let k = firstKey(); k <= dayKey(); k = shiftKey(k, 1)) {
    const d = state.days[k];
    rows.push([k, ...list.map(h => marked(d, h.kind, h.name) ? 1 : 0), (d && d.water) || 0, eatenIn(d), (d && d.snacks) || 0]);
  }
  return '\ufeff' + rows.map(r => r.map(cell).join(',')).join('\r\n');
}
function download() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csvText()], { type: 'text/csv;charset=utf-8' }));
  a.download = `moy-den-${dayKey()}.csv`;
  document.body.append(a); a.click(); a.remove();
}
draw();
