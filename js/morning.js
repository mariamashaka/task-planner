function home() {
  clearInterval(timerId);
  const { morning, exitTime } = state.settings;
  const d = new Date(), now = d.getHours() * 60 + d.getMinutes(), exit = toMin(exitTime);
  const must = sum(morning.filter(s => s.must)), all = sum(morning);
  // Больше трёх часов до выхода или уже после него: показываем, когда вставать.
  const active = now <= exit + 60 && exit - now <= 180;
  let html = `<div class="block sea"><div><b>Выход в ${esc(exitTime)}</b>${active ? `Сейчас ${fmt(now)}` : 'План на следующее утро'}</div></div>`;
  if (active) {
    const p = plan(morning, now, exit);
    html += p.late > 0
      ? `<div class="block orange"><div><b>Опаздываешь на ${p.late} мин</b>Только обязательное, без телефона</div></div>`
      : `<div class="block"><div><b>До выхода ${exit - now} мин</b>Успеваешь: ${p.list.map(s => esc(s.name.toLowerCase())).join(', ')}</div></div>`;
    html += '<button class="block orange center" id="go"><b>Начать</b></button>';
  } else {
    html += `<div class="block">${icon('sun', 48)}<div><b>Встать в ${fmt(exit - all)}</b>всё успеваешь</div></div>
      <div class="block orange"><div><b>Крайний срок ${fmt(exit - must)}</b>только обязательное</div></div>
      <button class="block soft center" id="go">Всё равно начать</button>`;
  }
  $('view').innerHTML = html;
  $('go').onclick = () => {
    const d2 = new Date(), n = d2.getHours() * 60 + d2.getMinutes();
    const list = active ? plan(morning, n, exit).list : morning;
    runSteps('morning', list, finish);
  };
}
function finish() {
  clearInterval(timerId);
  $('view').innerHTML = `<div class="step">${icon('star', 144)}<b>Всё! Можно выходить</b></div>
    <button class="block soft center" id="again">Начать заново</button>`;
  $('again').onclick = () => { resetRun('morning'); home(); };
}
home();
