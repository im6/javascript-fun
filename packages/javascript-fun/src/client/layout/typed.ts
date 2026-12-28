import Typed from 'typed.js';
import { leftNavText } from '../../config';

const leftNavTextColors = [
  ['#7bd0ff', '#F38181'],
  ['#e8ec8b', '#57cc9d'],
  ['#EAFFD0', '#a7e5e4'],
  ['#ffb077', '#b0cadb'],
];

const text = document.querySelector<HTMLElement>('[data-typed-text]');
const prefix = document.querySelector<HTMLElement>('[data-typed-prefix]');

if (text && prefix) {
  text.textContent = '';

  // eslint-disable-next-line no-new
  new Typed(text, {
    strings: leftNavText,
    typeSpeed: 70,
    backSpeed: 40,
    smartBackspace: false,
    loop: true,
    preStringTyped: (index, typed) => {
      const [color, prefixColor] =
        leftNavTextColors[index % leftNavTextColors.length];
      text.style.color = color;
      typed.cursor.style.color = color;
      prefix.style.color = prefixColor;
    },
  });
}
