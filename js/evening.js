const must = () => state.settings.evening.filter(s => s.must);
function start() { runSteps('evening', must(), finish); }
function finish() {
  clearInterval(timerId);
  $('view').innerHTML = `<div class="step">${icon('star', 144)}<b>Всё, можно падать</b></div>
    <button class="block soft center" id="more">Есть силы на желательное</button>
    <button class="block sea center" id="again">Начать заново</button>`;
  $('more').onclick = extras;
  $('again').onclick = () => { resetRun('evening'); start(); };
}
function extras() {
  const done = today().done.evening, list = state.settings.evening.filter(s => !s.must);
  $('view').innerHTML = '<p class="note">Что сделала, то и отметь. Без долгов.</p>' + list.map((s, i) =>
    `<button class="block ${done.includes(s.name) ? 'orange' : ''}" data-i="${i}">${icon(s.icon)}<b>${esc(s.name)}</b></button>`).join('');
  $('view').querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    const n = list[b.dataset.i].name, at = done.indexOf(n);
    at < 0 ? done.push(n) : done.splice(at, 1); save(); extras();
  });
}
start();
