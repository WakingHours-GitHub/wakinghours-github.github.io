(() => {
  const modal = document.getElementById('image-modal');
  const preview = document.getElementById('modal-img');

  document.querySelectorAll('.image-wall img').forEach((photo) => {
    photo.addEventListener('click', () => {
      preview.src = photo.src;
      preview.alt = photo.alt;
      modal.style.display = 'flex';
    });
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal || event.target.matches('.close')) {
      modal.style.display = 'none';
    }
  });
})();
