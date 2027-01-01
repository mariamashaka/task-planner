(function () {
  const s = state.settings, d = today();
  const must = s.evening.filter(x => x.must), done = must.filter(x => d.done.evening.includes(x.name)).length;
  const dayDone = s.day.filter(x => d.done.day.includes(x.name)).length;
  const eaten = s.meals.filter(m => d.meals[m]).length;
  const tile = (href, cls, ic, title, sub) => `<a class="block ${cls}" href="${href}">${icon(ic, 56)}<div><b>${title}</b>${sub}</div></a>`;
  $('view').innerHTML =
    tile('morning/', 'orange', 'sun', 'Утро', `выход в ${esc(s.exitTime)}`) +
    tile('day/', '', 'chart', 'День', `сделано ${dayDone} из ${s.day.length}`) +
    tile('evening/', 'sea', 'moon', 'Вечер', `сделано ${done} из ${must.length}`) +
    tile('food-water/', 'soft', 'drop', 'Еда и вода', `${d.water} из ${s.goalMl} мл · еда ${eaten} из ${s.meals.length}`) +
    tile('stats/', '', 'star', 'Статистика', 'недели, графики, выгрузка') +
    tile('settings/', '', 'gear', 'Настройки', 'шаги, время, чашка');
})();
