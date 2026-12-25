{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const play = v => v.play()?.catch(() => {});

// Videos play silently while they are on screen
const eye = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? play(e.target) : e.target.pause()), { threshold: .5 });
const previews = $$('.kinds video, #grid video');
previews.forEach(v => {
  const fit = () => v.videoWidth && v.style.setProperty('--ar', v.videoWidth / v.videoHeight);
  fit(); v.addEventListener('loadedmetadata', fit);
  if (!calm) eye.observe(v);
});

// Intro
const intro = $('#intro video');
if (intro) {
  $('#sound').addEventListener('click', e => { intro.muted = !intro.muted; e.currentTarget.setAttribute('aria-pressed', !intro.muted); play(intro); });
  new IntersectionObserver(([e]) => e.isIntersecting ? play(intro) : intro.pause()).observe(intro);
}

// Player on the work pages
const box = $('dialog'), show = $('#show');
if (box) {
  $$('#grid a').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const film = a.querySelector('video'), m = document.createElement(film ? 'video' : 'img');
    if (film) m.controls = m.playsInline = true; else m.alt = a.dataset.title;
    m.src = a.href; $('dialog p').textContent = a.dataset.title; show.replaceChildren(m);
    previews.forEach(v => v.pause()); box.showModal(); if (film) play(m);
  }));
  $('dialog button').addEventListener('click', () => box.close());
  box.addEventListener('close', () => { show.firstChild?.pause?.(); show.replaceChildren(); if (!calm) previews.forEach(v => { eye.unobserve(v); eye.observe(v); }); });
}

// Small interactions, off for visitors who prefer less motion
if (!calm) {
  // The About line lights up word by word
  const line = $('#about h1');
  if (line) line.innerHTML = line.innerHTML.split(' ').map(w => `<i>${w}</i>`).join(' ');
  const words = $$('#about h1 i');
  const onScroll = () => {
    if (intro) { const p = Math.min(1, Math.max(0, scrollY / innerHeight)); intro.style.clipPath = `inset(0 ${p * 7}% ${p * 5}% round ${p * 48}px)`; }
    if (!line) return;
    const b = line.getBoundingClientRect(), end = document.documentElement.scrollHeight - innerHeight - scrollY < 4;
    const p = end ? 2 : (innerHeight * .92 - b.top) / (innerHeight * .42);
    words.forEach((w, i) => w.style.setProperty('--o', Math.min(1, Math.max(.25, p * (words.length + 3) - i))));
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
}
}
