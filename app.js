(() => {
  const cards = [...document.querySelectorAll('.product-card')];
  const filters = [...document.querySelectorAll('.filter-chip')];
  const search = document.querySelector('#search');
  const noResults = document.querySelector('#no-results');
  const dialog = document.querySelector('#product-dialog');
  const dialogImage = document.querySelector('#dialog-image');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogCategory = document.querySelector('#dialog-category');
  const sizeQuery = document.querySelector('#size-query');
  const whatsappLink = document.querySelector('#dialog-whatsapp');
  let activeCategory = 'all';
  let selectedName = '';

  function filterCards() {
    const query = search.value.trim().toLocaleLowerCase('pt-BR');
    let visibleCount = 0;
    cards.forEach((card) => {
      const categoryMatches = activeCategory === 'all' || card.dataset.category === activeCategory;
      const textMatches = !query || `${card.dataset.search} ${card.dataset.name}`.toLocaleLowerCase('pt-BR').includes(query);
      const isVisible = categoryMatches && textMatches;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
    noResults.hidden = visibleCount !== 0;
  }

  filters.forEach((button) => button.addEventListener('click', () => {
    activeCategory = button.dataset.category;
    filters.forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle('is-active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    filterCards();
  }));
  search.addEventListener('input', filterCards);

  function updateWhatsapp() {
    const size = sizeQuery.value.trim();
    const sizeText = size ? ` no tamanho ${size}` : '';
    const message = `Oi, vi a referência “${selectedName}” na vitrine da Outlet Fashion e queria consultar se há uma opção disponível${sizeText}. Pode me confirmar cores, caimento e valor?`;
    whatsappLink.href = `https://wa.me/5524992003575?text=${encodeURIComponent(message)}`;
  }

  function showProduct(card) {
    const image = card.querySelector('img');
    selectedName = card.dataset.name;
    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    dialogTitle.textContent = selectedName;
    dialogCategory.textContent = card.querySelector('.product-category').textContent;
    sizeQuery.value = '';
    updateWhatsapp();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    sizeQuery.focus({preventScroll:true});
  }

  cards.forEach((card) => {
    card.querySelector('.product-image-button').addEventListener('click', () => showProduct(card));
    card.querySelector('.round-arrow').addEventListener('click', () => showProduct(card));
  });
  sizeQuery.addEventListener('input', updateWhatsapp);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
