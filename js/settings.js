const S = state.settings;
function stepList(kind, title) {
  return `<h2>${title}</h2>` + S[kind].map((s, i) => `<div class="item" data-k="${kind}" data-i="${i}">
    <input class="name" data-f="name" value="${esc(s.name)}" aria-label="Название шага">
    <div class="line">${icon(s.icon, 32)}
      <select data-f="icon" aria-label="Картинка">${Object.keys(ICONS).map(k => `<option value="${k}" ${k === s.icon ? 'selected' : ''}>${ICON_NAMES[k]}</option>`).join('')}</select>
      ${kind === 'day' ? '' : `<input type="number" min="1" data-f="min" value="${s.min}" aria-label="Минут"> мин
      <label><input type="checkbox" data-f="must" ${s.must ? 'checked' : ''}> обязательно</label>`}
      ${kind === 'morning' && !s.must ? `<label>важность <input type="number" min="1" data-f="pri" value="${s.pri || 9}"></label>` : ''}
      <button class="small" data-a="up" aria-label="Выше">↑</button><button class="small" data-a="down" aria-label="Ниже">↓</button><button class="small" data-a="del">Убрать</button>
    </div></div>`).join('') + `<button class="block soft center" data-add="${kind}">+ Добавить шаг</button>`;
}
function draw() {
  $('view').innerHTML = `
    <label class="field">Выход из дома<input type="time" id="exit" value="${esc(S.exitTime)}"></label>
    <label class="field">Чашка, мл<input type="number" min="50" id="cup" value="${S.cupMl}"></label>
    <label class="field">Вода за день, мл<input type="number" min="250" id="goal" value="${S.goalMl}"></label>
    <label class="field">Еда (через запятую)<input id="meals" value="${esc(S.meals.join(', '))}"></label>
    ${stepList('morning', 'Утро')}${stepList('day', 'День')}${stepList('evening', 'Вечер')}
    <p class="note">Порядок в списке: порядок на экране. Утром в план первыми попадают дополнительные шаги с важностью 1, потом 2 и дальше.</p>
    <button class="block center" id="reset">Вернуть начальные настройки</button>`;
  $('exit').onchange = e => { if (e.target.value) S.exitTime = e.target.value; save(); };
  $('cup').onchange = e => { S.cupMl = Math.max(50, +e.target.value || 250); save(); };
  $('goal').onchange = e => { S.goalMl = Math.max(250, +e.target.value || 2000); save(); };
  $('meals').onchange = e => { S.meals = e.target.value.split(',').map(x => x.trim()).filter(Boolean); save(); };
  $('reset').onclick = () => { if (confirm('Заменить все настройки начальными?')) { Object.assign(S, clone(DEFAULTS)); save(); draw(); } };
  document.querySelectorAll('.item').forEach(el => {
    const list = S[el.dataset.k], i = +el.dataset.i;
    el.querySelectorAll('[data-f]').forEach(input => input.onchange = () => {
      const f = input.dataset.f;
      const old = list[i].name;
      list[i][f] = f === 'must' ? input.checked : f === 'min' || f === 'pri' ? Math.max(1, +input.value || 1) : input.value.trim() || list[i][f];
      if (f === 'name') Object.values(state.days).forEach(d => [d.done, d.kept, d.later].forEach(x => {
        if (x && x[el.dataset.k]) x[el.dataset.k] = x[el.dataset.k].map(n => n === old ? list[i].name : n);
      }));
      save(); draw();
    });
    el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a;
      if (a === 'del') { if (!confirm(`Убрать «${list[i].name}»?`)) return; list.splice(i, 1); }
      else { const j = i + (a === 'up' ? -1 : 1); if (j < 0 || j >= list.length) return; [list[i], list[j]] = [list[j], list[i]]; }
      save(); draw();
    });
  });
  document.querySelectorAll('[data-add]').forEach(b => b.onclick = () => {
    S[b.dataset.add].push({ name: 'Новый шаг', min: 5, must: false, icon: 'star' }); save(); draw();
  });
}
draw();
