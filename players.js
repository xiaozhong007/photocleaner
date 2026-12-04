const films = Array.from(document.querySelectorAll('.film video'));
const overviewLink = document.querySelector('.actions a[href="#overview"]');
const overview = document.querySelector('#overview video');

films.forEach((film) => {
  film.addEventListener('play', () => {
    films.filter((otherFilm) => otherFilm !== film).forEach((otherFilm) => otherFilm.pause());
  });
});

overviewLink?.addEventListener('click', () => {
  overview.play().catch((error) => {
    if (error.name !== 'NotAllowedError' && error.name !== 'AbortError') {
      console.error(error);
    }
  });
});
