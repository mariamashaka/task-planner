function draw() {
  const day = today(), { cupMl, goalMl, meals } = state.settings;
  const cups = Math.max(1, Math.ceil(goalMl / cupMl)), full = Math.floor(day.water / cupMl);
  $('view').innerHTML = `<div class="block"><div style="width:100%"><b>Вода: ${day.water} мл из ${goalMl}</b>
      <div class="cups">${Array.from({ length: cups }, (_, i) => `<span class="${i < full ? '' : 'empty'}">${icon('drop', 48)}</span>`).join('')}</div></div></div>
    <button class="block orange center" id="drink"><b>Выпила ${cupMl} мл</b></button>
    ${day.water ? '<button class="block soft center" id="undo">Отменить чашку</button>' : ''}
    <h2>Еда</h2>
    ${meals.map((m, i) => `<button class="block ${day.meals[m] ? 'orange' : ''}" data-i="${i}">${icon('bowl', 48)}<div><b>${esc(m)}</b>${day.meals[m] ? 'поела' : 'ещё нет'}</div></button>`).join('')}
    <button class="block soft center" id="snack">Ещё перекус${day.snacks ? `: ${day.snacks}` : ''}</button>`;
  $('drink').onclick = () => { day.water += cupMl; save(); draw(); };
  if ($('undo')) $('undo').onclick = () => { day.water = Math.max(0, day.water - cupMl); save(); draw(); };
  $('snack').onclick = () => { day.snacks++; save(); draw(); };
  $('view').querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    const m = meals[b.dataset.i]; day.meals[m] = !day.meals[m]; save(); draw();
  });
}
draw();
