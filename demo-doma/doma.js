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

  const products = new Map([
    ['program', 'Программа «Понятный домашний уход» · 990 ₽, пример цены'],
    ['kit', 'Набор «Базовый уход» · демонстрационный состав'],
  ]);
  const basket = new Set();
  const cart = get('cart');
  function renderCart() {
    cart.hidden = basket.size === 0;
    get('items').replaceChildren(...Array.from(basket, (key) => {
      const row = document.createElement('li');
      row.textContent = products.get(key);
      return row;
    }));
  }
  for (const key of products.keys()) {
    get(key).addEventListener('click', () => {
      basket.add(key);
      get('status').textContent = '';
      renderCart();
      cart.focus();
    });
  }
  get('clear').addEventListener('click', () => {
    basket.clear();
    renderCart();
    get('status').textContent = 'Демокорзина очищена.';
    get('program').focus();
  });
  get('checkout').addEventListener('click', () => {
    const hasCourse = basket.has('program');
    basket.clear();
    renderCart();
    get('status').textContent = 'Демозаказ подтверждён.';
    if (hasCourse) {
      get('course').hidden = false;
      get('course').focus();
    } else {
      get('kit').focus();
    }
  });
  get('done').addEventListener('click', () => {
    get('done').disabled = true;
    get('complete').textContent = 'День 1 отмечен как пройденный.';
  });
})();
