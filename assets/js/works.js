(() => {
  const filters = document.querySelector('.works-filters');
  const more = document.querySelector('.works-more');
  if (!filters || !more) return;

  const limit = 6;
  const buttons = filters.querySelectorAll('button');
  const works = Array.from(document.querySelectorAll('.works .work'), (article) => {
    const authors = article.querySelector('.work-authors').textContent.split(',');
    const lead = article.hasAttribute('data-co-first') || authors.some((author, index) =>
      author.replace(/[*†]/g, '').trim() === 'Weijia Fan' &&
      (index === 0 || author.includes('*'))
    );
    return { article, role: lead ? 'lead' : 'collaboration' };
  });

  function matches(work, filter) {
    return filter === 'all' || work.role === filter;
  }

  let selected = 'all';
  let expanded = false;
  function render() {
    let count = 0;
    for (const work of works) {
      const visible = matches(work, selected);
      if (visible) count++;
      work.article.hidden = !visible || (!expanded && count > limit);
    }
    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option.dataset.filter === selected));
    }
    more.hidden = count <= limit;
    more.setAttribute('aria-expanded', String(expanded));
    more.textContent = expanded ? 'Show fewer' : `Show all ${count} works`;
  }

  for (const button of buttons) {
    const filter = button.dataset.filter;
    button.textContent += ` (${works.filter(work => matches(work, filter)).length})`;
    button.addEventListener('click', () => {
      selected = filter;
      expanded = false;
      render();
    });
  }
  more.addEventListener('click', () => {
    expanded = !expanded;
    render();
    if (!expanded) filters.scrollIntoView({ block: 'start' });
  });
  filters.hidden = false;
  render();
})();
