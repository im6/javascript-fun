const storageKey = 'color-mode';
const { dataset } = document.body;
const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const savedColorMode = localStorage.getItem(storageKey);
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedColorMode === 'dark' || (savedColorMode === null && prefersDark)) {
  dataset.colorMode = 'dark';
}

toggle?.addEventListener('click', () => {
  dataset.colorMode = dataset.colorMode === 'dark' ? 'light' : 'dark';
  localStorage.setItem(storageKey, dataset.colorMode);
});
