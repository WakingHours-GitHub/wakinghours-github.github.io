(() => {
  const panel = document.getElementById('news-panel');
  const button = document.getElementById('news-nav');
  const list = panel?.querySelector('.news-list');
  if (!list || !button) return;

  function atEnd() {
    return panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 1;
  }

  function updateButton() {
    button.hidden = panel.scrollHeight <= panel.clientHeight;
    button.textContent = atEnd() ? 'Back to top ↑' : 'Scroll ↓';
  }

  function fitNews() {
    const fifth = list.children[4];
    panel.style.maxHeight = list.children.length > 5
      ? `${Math.ceil(fifth.getBoundingClientRect().bottom - list.getBoundingClientRect().top)}px`
      : 'none';
    updateButton();
  }

  button.addEventListener('click', () => {
    panel.scrollTo({
      top: atEnd() ? 0 : panel.scrollTop + panel.clientHeight - 24,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  });

  panel.addEventListener('scroll', updateButton);
  if ('ResizeObserver' in window) {
    new ResizeObserver(fitNews).observe(list);
  }
  fitNews();
})();
