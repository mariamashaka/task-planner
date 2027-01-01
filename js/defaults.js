// Только начальное заполнение: всё меняется на странице «Настройки».
const DEFAULTS = {
  exitTime: '07:20',
  morning: [
    { name: 'Упражнения', min: 20, must: false, pri: 3, icon: 'sport' },
    { name: 'Помыться', min: 15, must: false, pri: 1, icon: 'shower' },
    { name: 'Умыться', min: 3, must: true, icon: 'wash' },
    { name: 'Почистить зубы', min: 3, must: true, icon: 'tooth' },
    { name: 'Одеться', min: 4, must: true, icon: 'shirt' },
    { name: 'Поесть', min: 15, must: false, pri: 2, icon: 'bowl' }
  ],
  evening: [
    { name: 'Проверить окна и двери', min: 3, must: true, icon: 'door' },
    { name: 'Снять линзы', min: 3, must: true, icon: 'lens' },
    { name: 'Умыться', min: 3, must: true, icon: 'wash' },
    { name: 'Почистить зубы', min: 3, must: true, icon: 'tooth' },
    { name: 'Переодеться', min: 3, must: true, icon: 'shirt' },
    { name: 'Собраться на завтра', min: 10, must: true, icon: 'bag' },
    { name: 'Снять серёжки', min: 1, must: false, icon: 'earring' },
    { name: 'Упражнения или танцы', min: 10, must: false, icon: 'sport' },
    { name: 'Прибраться', min: 10, must: false, icon: 'broom' },
    { name: 'Постирать на завтра', min: 5, must: false, icon: 'sock' }
  ],
  day: [
    { name: 'Йога', icon: 'yoga' },
    { name: 'Duolingo', icon: 'talk' },
    { name: 'Дата-аналитика', icon: 'chart' }, { name: 'Учёба по медицине', icon: 'book' }
  ],
  cupMl: 250,
  goalMl: 2000,
  meals: ['Завтрак', 'Обед', 'Ужин']
};
