import {debounce} from './timing.js';

const RANDOM_LIMIT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';

const filtersBlock = document.querySelector('.img-filters');
const filtersForm = filtersBlock.querySelector('.img-filters__form');

function getRandomPictures(pictures) {
  const shuffledPictures = [...pictures];
  const limit = Math.min(RANDOM_LIMIT, shuffledPictures.length);

  for (let i = 0; i < limit; i++) {
    const j = i + Math.floor(Math.random() * (shuffledPictures.length - i));
    [shuffledPictures[i], shuffledPictures[j]] = [shuffledPictures[j], shuffledPictures[i]];
  }

  return shuffledPictures.slice(0, limit);
}

const sorters = {
  'filter-default': (pictures) => pictures,
  'filter-random': getRandomPictures,
  'filter-discussed': (pictures) => [...pictures]
    .sort((firstPicture, secondPicture) => secondPicture.comments.length - firstPicture.comments.length),
};

function setupSorting(pictures, render) {
  const renderDebounced = debounce((sorterId) => render(sorters[sorterId](pictures)), RENDER_DELAY);

  filtersBlock.classList.remove('img-filters--inactive');

  filtersForm.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button || button.classList.contains(ACTIVE_CLASS)) {
      return;
    }

    filtersForm.querySelector(`.${ACTIVE_CLASS}`).classList.remove(ACTIVE_CLASS);
    button.classList.add(ACTIVE_CLASS);
    renderDebounced(button.id);
  });
}

export {setupSorting};
