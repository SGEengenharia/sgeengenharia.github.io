// Guarda o idioma escolhido no botão PT/EN
document.querySelectorAll('[data-idioma]').forEach(a => a.addEventListener('click', () => { try { localStorage.setItem('idioma', a.dataset.idioma) } catch {} }));
// Menu no celular
const b = document.querySelector('.abre-menu');
b?.addEventListener('click', () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'));
// Filtro das obras
const f = document.querySelector('.filtros');
f?.addEventListener('click', e => {
  const x = e.target.closest('button'); if (!x) return;
  f.querySelectorAll('button').forEach(k => k.setAttribute('aria-pressed', k === x));
  document.querySelectorAll('[data-grupo]').forEach(c => { c.hidden = x.value !== 'todas' && c.dataset.grupo !== x.value });
});
