// Optional search and topic filter; every paper is already in the HTML without it.
(() => {
  const box = document.querySelector('.filters');
  const q = document.getElementById('q');
  const chips = [...box.querySelectorAll('button')];
  const cards = [...document.querySelectorAll('.card')];
  box.hidden = false;
  let topic = '';
  const apply = () => {
    const term = q.value.trim().toLowerCase();
    for (const c of cards) {
      c.hidden = (topic && !c.dataset.topics.split('|').includes(topic)) || (term && !c.textContent.toLowerCase().includes(term));
    }
  };
  q.addEventListener('input', apply);
  for (const b of chips) {
    b.addEventListener('click', () => {
      topic = topic === b.dataset.t ? '' : b.dataset.t;
      for (const x of chips) x.setAttribute('aria-pressed', String(x.dataset.t === topic));
      apply();
    });
  }
})();
