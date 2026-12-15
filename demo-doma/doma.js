(() => {
  const section = document.querySelector('#teamo-doma');
  const get = (id) => section.querySelector('#doma-' + id);
  const quiz = get('quiz');
  quiz.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = new FormData(quiz);
    const heading = document.createElement('strong');
    heading.textContent = 'Ваша памятка';
    const list = document.createElement('ul');
    const steps = [
      values.get('goal') === 'shelf'
        ? 'Сначала разложите имеющиеся средства по назначению.'
        : 'Начните со списка базовых средств и выберите только недостающее.',
      'Утро: мягкое очищение по необходимости, увлажнение и защита от солнца.',
      'Вечер: очищение и увлажнение.',
      values.get('pace') === 'short'
        ? 'Поставьте средства рядом в порядке использования.'
        : 'Выделите несколько минут, чтобы проверить инструкции на упаковках.',
    ];
    if (values.get('format') === 'guide') {
      steps.push('Отмечайте, что удаётся делать регулярно. Вопросы о конкретных средствах сохраните для специалиста.');
    }
    for (const step of steps) {
      const item = document.createElement('li');
      item.textContent = step;
      list.append(item);
    }
    get('result').replaceChildren(heading, list);
  });

  get('done').addEventListener('click', () => {
    get('done').disabled = true;
    get('complete').textContent = 'День 1 отмечен как пройденный.';
  });
})();
