import { debounce } from '../util';

const button = document.querySelector<HTMLButtonElement>('[data-back-to-top]');

if (button) {
  const updateVisibility = () => {
    button.hidden = window.scrollY <= 100;
  };

  updateVisibility();
  window.addEventListener('scroll', debounce(updateVisibility, 500, false));
  button.addEventListener('click', () => {
    window.scrollTo(0, 0);
    button.hidden = true;
  });
}
