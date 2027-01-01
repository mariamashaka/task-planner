// Вечер в двух видах: по шагам (один на экране) или списком (всё видно сразу). Отметки общие.
const must = () => state.settings.evening.filter(s => s.must);
const modeBar = document.createElement('div');
$('view').before(modeBar);

function choose() {
  clearInterval(timerId);
  modeBar.innerHTML = '';
  $('view').innerHTML = `<p class="note">Как сегодня?</p>
    <button class="block orange center" id="steps">${icon('moon', 72)}<b>По шагам</b>по одному делу</button>
    <button class="block soft center" id="list">${icon('star', 72)}<b>Списком</b>всё видно сразу</button>`;
  $('steps').onclick = start;
  $('list').onclick = listView;
}
// кнопка переключения вида над делами
function switcher(label, go) {
  modeBar.innerHTML = `<button class="block soft center" id="switch"><b>${label}</b></button>`;
  $('switch').onclick = go;
}
function start() { switcher('☰ Показать списком', listView); runSteps('evening', must(), finish); }

function listView() {
  clearInterval(timerId);
  switcher('▶ Идти по шагам', start);
  const done = today().done.evening, all = state.settings.evening;
  const row = s => {
    const on = done.includes(s.name);
    return `<button class="block ${on ? 'orange' : ''}" data-i="${all.indexOf(s)}" aria-pressed="${on}">${icon(s.icon)}<b>${esc(s.name)}</b><span class="mark">${on ? '✓' : ''}</span></button>`;
  };
  const part = (title, steps) => steps.length ? `<h2>${title}: ${steps.filter(s => done.includes(s.name)).length} из ${steps.length}</h2>${steps.map(row).join('')}` : '';
  const ready = must().length && must().every(s => done.includes(s.name));
  $('view').innerHTML = (ready ? `<div class="step">${icon('star', 96)}<b>Всё, можно падать</b></div>` : '') +
    part('Обязательное', must()) + part('Желательное', all.filter(s => !s.must));
  $('view').querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    const n = all[b.dataset.i].name, at = done.indexOf(n);
    at < 0 ? done.push(n) : done.splice(at, 1); save(); listView();
  });
}
function finish() {
  clearInterval(timerId);
  $('view').innerHTML = `<div class="step">${icon('star', 144)}<b>Всё, можно падать</b></div>
    <button class="block soft center" id="more">Есть силы на желательное</button>
    <button class="block sea center" id="again">Начать заново</button>`;
  $('more').onclick = listView;
  $('again').onclick = () => { resetRun('evening'); start(); };
}
choose();
