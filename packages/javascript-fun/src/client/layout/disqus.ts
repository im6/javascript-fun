const loadDisqus = () => {
  const d = document;
  const s = d.createElement('script');
  s.src = 'https://nyjs.disqus.com/embed.js';
  s.setAttribute('data-timestamp', Date.now().toString());
  (d.head || d.body).appendChild(s);
};

const triggerBtn = document.querySelector('[data-comments-toggle]');
if (triggerBtn) {
  triggerBtn.addEventListener(
    'click',
    () => {
      loadDisqus();
      triggerBtn.remove();
    },
    { once: true }
  );
}
