// Gera o site em docs/. Uso: node build.mjs
import { mkdirSync, writeFileSync, rmSync, cpSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { createHash } from 'node:crypto';
import * as C from './src/conteudo.mjs';
import { fatia, desenho } from './src/desenhos.mjs';

const S = C.site, L = ['pt', 'en'], OUT = 'docs/';
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rotas = { inicio: { pt: '', en: 'en/' }, servicos: { pt: 'servicos/', en: 'en/services/' }, obras: { pt: 'obras/', en: 'en/projects/' }, sobre: { pt: 'sobre/', en: 'en/about/' }, contato: { pt: 'contato/', en: 'en/contact/' } };
C.obras.forEach((o, i) => rotas['obra' + i] = { pt: rotas.obras.pt + o.slug.pt + '/', en: rotas.obras.en + o.slug.en + '/' });

rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT);
cpSync('src/img', OUT + 'img', { recursive: true }); cpSync('src/fontes', OUT + 'fontes', { recursive: true });
for (const a of ['estilo.css', 'site.js']) cpSync('src/' + a, OUT + a);
const versao = createHash('md5').update(readFileSync('src/estilo.css')).update(readFileSync('src/site.js')).digest('hex').slice(0, 8);

function pagina(chave, l, titulo, desc, corpo, extra = '') {
  const rota = rotas[chave][l], r = '../'.repeat(rota.split('/').length - 1) || './', t = C.ui[l], o = l === 'pt' ? 'en' : 'pt';
  const link = k => r + rotas[k][l] || './';
  const nomeAba = chave === 'inicio' ? titulo : `${titulo} | SGE Engenharia`;
  const atual = chave.startsWith('obra') ? 'obras' : chave;
  const menu = Object.keys(rotas).slice(0, 5).map((k, i) => `<a href="${link(k)}"${k === atual ? ' aria-current="page"' : ''}>${t.menu[i]}</a>`).join('');
  const troca = x => x === l ? `<span aria-current="true">${x.toUpperCase()}</span>` : `<a href="${r + rotas[chave][x]}" hreflang="${x}" lang="${x}" data-idioma="${x}" aria-label="${t.outro}">${x.toUpperCase()}</a>`;
  // Só a página inicial em português redireciona, e nunca buscadores: assim o Google indexa os dois idiomas.
  const detecta = chave === 'inicio' && l === 'pt' ? `<script>try{var i=localStorage.getItem('idioma');if(!i&&!/bot|crawl|spider|slurp|preview/i.test(navigator.userAgent))i=/^pt/i.test(navigator.language)?'pt':'en';if(i==='en')location.replace('en/')}catch(e){}</script>` : '';
  const html = `<!DOCTYPE html>
<html lang="${l === 'pt' ? 'pt-BR' : 'en'}"><head><meta charset="utf-8">${detecta}
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(nomeAba)}</title><meta name="description" content="${e(desc)}">
<link rel="canonical" href="${S.url}/${rota}">${L.map(x => `<link rel="alternate" hreflang="${x}" href="${S.url}/${rotas[chave][x]}">`).join('')}
<meta property="og:title" content="${e(nomeAba)}"><meta property="og:description" content="${e(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${S.url}/${rota}"><meta property="og:image" content="${S.url}/img/social.jpg"><meta property="og:locale" content="${l === 'pt' ? 'pt_BR' : 'en_US'}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}img/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${r}img/favicon.png"><meta name="theme-color" content="#151c45">
<link rel="preload" href="${r}fontes/montserrat-Bold.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${r}estilo.css?${versao}">${extra}</head><body>
<a class="pular" href="#conteudo">${t.pular}</a>
<header class="topo"><a class="marca" href="${link('inicio')}"><picture><source media="(max-width:500px)" srcset="${r}img/simbolo.svg" width="96" height="60"><img src="${r}img/logo.svg" alt="SGE Engenharia" width="260" height="43"></picture></a><button class="abre-menu" aria-expanded="false" aria-controls="menu">${t.abrirMenu}</button><nav id="menu">${menu}</nav><div class="idioma">${troca('pt')}${troca('en')}</div></header>
<main id="conteudo">${corpo(r, link, t)}</main>
<footer class="rodape"><div class="miolo"><img src="${r}img/logo-branca.svg" alt="" width="240" height="40"><p>${S.razao}<br>CNPJ ${S.cnpj}<br>${t.paises}</p><p><a href="mailto:${S.email}">${S.email}</a><br>${S.fones.map(f => `<a href="tel:${f.tel}">${f.ver}</a>`).join('<br>')}<br><a href="${S.linkedin}">LinkedIn</a><br><a href="${S.instagram}">Instagram</a></p></div></footer>
<script src="${r}site.js?${versao}" defer></script></body></html>`;
  const arq = OUT + rota + 'index.html'; mkdirSync(dirname(arq), { recursive: true }); writeFileSync(arq, html);
}
const foto = (r, n, alt, cls = '', tam = '100vw', cedo = false) => `<img src="${r}img/${n}.webp" srcset="${r}img/${n}-p.webp 800w, ${r}img/${n}.webp 1500w" sizes="${tam}" alt="${e(alt)}"${cls ? ` class="${cls}"` : ''}${cedo ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
const cartao = (o, i, l, r) => `<a class="obra" href="${r + rotas['obra' + i][l]}" data-grupo="${o.grupo}"><div class="quadro">${o.fotos ? foto(r, o.fotos[0], o[l].alt[0], '', '(max-width:760px) 100vw, 610px') : desenho(o.desenho, e(o[l].alt[0]))}</div><h3>${o[l].t}</h3><p>${o[l].r}</p><small>${o.local[l]}, ${o.periodo}</small></a>`;
const cabeca = (h, p) => `<div class="faixa cabeca"><div class="miolo"><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</div></div>`;
const chamada = (l, link, t) => `<section class="faixa escuro"><div class="miolo chamada"><div><h2>${C.inicio[l].contatoT}</h2><p>${C.inicio[l].contatoP}</p></div><a class="botao" href="${link('contato')}">${t.falar}</a></div></section>`;

for (const l of L) {
  const I = C.inicio[l], V = C.servicos[l], B = C.sobre[l], K = C.contato[l], O = C.obrasPag[l];
  const ld = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'SGE Engenharia', legalName: S.razao, url: S.url, logo: S.url + '/img/favicon.png', image: S.url + '/img/social.jpg', email: S.email, telephone: S.fones.map(f => f.tel), sameAs: [S.linkedin, S.instagram], areaServed: ['BR', 'PT'], description: I.desc })}</script>`;
  pagina('inicio', l, I.titulo, I.desc, (r, link, t) => `<section class="heroi escuro"><div><h1>${I.h1}</h1><p>${I.lead}</p><span class="acoes"><a class="botao" href="${link('obras')}">${t.verObras}</a><a class="botao vaza" href="${link('contato')}">${t.falar}</a></span></div>${foto(r, 'capa-1', I.heroiAlt, '', '(max-width:760px) 100vw, 62vw', true)}</section>
<section class="chao"><h2><span>${I.chaoT}</span></h2><div class="fatias">${C.chao[l].map(([a, b], i) => `<article>${fatia(i)}<div class="txt"><h3>${a}</h3><p>${b}</p></div></article>`).join('')}</div></section>
<section class="faixa"><div class="miolo"><div class="linha-titulo"><h2>${I.obrasT}</h2><a href="${link('obras')}">${t.todas}</a></div><div class="grade">${[0, 1, 3, 8].map(i => cartao(C.obras[i], i, l, r)).join('')}</div></div></section>${chamada(l, link, t)}`, ld);
  pagina('servicos', l, V.titulo, V.desc, (r, link, t) => `${cabeca(V.h1, V.lead)}<div class="faixa"><div class="miolo">${V.grupos.map(([a, b, c]) => `<section class="grupo"><div><h2>${a}</h2><p>${b}</p></div><ul>${c.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div></div>${chamada(l, link, t)}`);
  pagina('obras', l, O.titulo, O.desc, (r, link, t) => `${cabeca(O.h1, O.lead)}<div class="faixa"><div class="miolo"><div class="filtros">${Object.entries(t.filtros).map(([k, v]) => `<button value="${k}" aria-pressed="${k === 'todas'}">${v}</button>`).join('')}</div><div class="grade">${C.obras.map((o, i) => cartao(o, i, l, r).replace(/(<\/?)h3/g, '$1h2').replace('<h2>', '<h2 style="font-size:20px;margin:16px 0 6px">')).join('')}</div></div></div>${chamada(l, link, t)}`);
  C.obras.forEach((o, i) => { const x = o[l], p = (i + 1) % C.obras.length;
    pagina('obra' + i, l, x.t, `${x.r} ${o.local[l]}, ${o.periodo}.`, (r, link, t) => `<div class="faixa cabeca"><div class="miolo"><h1>${x.t}</h1><p>${x.r}</p><dl class="ficha">${[['local', o.local[l]], ['periodo', o.periodo], ['tipo', o.tipo[l]], ['papel', o.papel[l]]].map(([k, v]) => `<div><dt>${t[k]}</dt><dd>${v}</dd></div>`).join('')}</dl></div></div>
<div class="faixa"><div class="miolo"><div class="relato"><section><h2>${t.situacao}</h2><p>${x.s}</p></section><section><h2>${t.feito}</h2><p>${x.f}</p></section></div>${o.fotos ? `<div class="fotos${o.fotos.length < 2 ? (o.arquivo ? ' unica pequena' : ' unica') : ''}">${o.fotos.map((n, k) => foto(r, n, x.alt[k], '', '(max-width:760px) 100vw, 610px')).join('')}</div>${o.arquivo ? `<p class="nota">${t.arquivo}, ${o.arquivo}.</p>` : ''}${o.ilustrativa ? `<p class="nota">${t.ilustrativa}</p>` : ''}` : `<div style="margin-top:56px">${desenho(o.desenho, e(x.alt[0]))}<p class="nota">${t.ilustracao}</p></div>`}</div></div>
<div class="faixa" style="padding-top:0"><div class="miolo proxima"><div><span>${t.proxima}</span><br><a href="${r + rotas['obra' + p][l]}">${C.obras[p][l].t}</a></div><a class="botao" style="color:#fff;font-size:16px;font-weight:600" href="${link('contato')}">${t.falar}</a></div></div>`); });
  pagina('sobre', l, B.titulo, B.desc, r => `${cabeca(B.h1, B.lead)}<div class="faixa"><div class="miolo"><div class="duas">${B.p.map(p => `<p>${p}</p>`).join('')}</div></div></div><section class="faixa" style="padding-top:0"><div class="miolo"><h2>${B.areasT}</h2><div class="areas">${B.areas.map(([h, f, alt, ps]) => `<section>${foto(r, f, alt, '', '(max-width:760px) 100vw, 480px')}<div><h3>${h}</h3>${ps.map(p => `<p>${p}</p>`).join('')}</div></section>`).join('')}</div></div></section><section class="faixa cabeca"><div class="miolo"><h2>${B.modoT}</h2><div class="duas">${B.modo.map(p => `<p>${p}</p>`).join('')}</div></div></section><section class="faixa"><div class="miolo"><h2>${B.formT}</h2><ol class="tempo">${B.form.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p style="margin-top:28px">${B.abms}</p></div></section><section class="faixa escuro"><div class="miolo"><h2>${B.foraT}</h2><p style="margin-top:14px;font-size:18px">${B.fora}</p></div></section>`);
  pagina('contato', l, K.titulo, K.desc, (r, link, t) => `${cabeca(K.h1, K.lead)}<div class="faixa"><div class="miolo canais"><section><h2>${K.email}</h2><p class="val">${S.email}</p><div class="acoes"><a class="botao" href="mailto:${S.email}">${K.email}</a></div></section>${S.fones.map(f => `<section><h2>${f.pais[l]}</h2><p class="val">${f.ver}</p><div class="acoes"><a class="botao" href="https://wa.me/${f.tel.slice(1)}?text=${encodeURIComponent(t.zap)}">${t.whats}</a><a class="botao vaza" href="tel:${f.tel}">${t.ligar}</a></div></section>`).join('')}</div></div>`);
}
// endereço antigo de obra renomeada leva ao novo
for (const o of C.obras.filter(o => o.antigo)) for (const l of L) { const d = OUT + rotas.obras[l] + o.antigo[l], u = `${S.url}/${rotas.obras[l]}${o.slug[l]}/`; mkdirSync(d, { recursive: true }); writeFileSync(d + '/index.html', `<!DOCTYPE html><html lang="${l}"><head><meta charset="utf-8"><title>${o[l].t}</title><link rel="canonical" href="${u}"><meta http-equiv="refresh" content="0;url=../${o.slug[l]}/"></head><body><a href="../${o.slug[l]}/">${o[l].t}</a></body></html>`); }
const n = C.ui.pt.e404, m = C.ui.en.e404;
writeFileSync(OUT + '404.html', `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${n[0]} | SGE Engenharia</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/estilo.css"></head><body><main class="faixa"><div class="miolo"><img src="/img/logo.svg" alt="SGE Engenharia" width="260"><h1 style="margin-top:48px">${n[0]}</h1><p style="margin:16px 0 24px">${n[1]}</p><a class="botao" href="/">${n[2]}</a><div lang="en" style="margin-top:64px"><h2>${m[0]}</h2><p style="margin:16px 0 24px">${m[1]}</p><a class="botao" href="/en/">${m[2]}</a></div></div></main></body></html>`);
writeFileSync(OUT + 'robots.txt', `User-agent: *\nAllow: /\nSitemap: ${S.url}/sitemap.xml\n`);
writeFileSync(OUT + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${Object.values(rotas).flatMap(v => L.map(l => `<url><loc>${S.url}/${v[l]}</loc>${L.map(x => `<xhtml:link rel="alternate" hreflang="${x}" href="${S.url}/${v[x]}"/>`).join('')}</url>`)).join('\n')}\n</urlset>\n`);
writeFileSync(OUT + '.nojekyll', '');
writeFileSync(OUT + 'CNAME', 'sgeengenharia.com\n');
console.log(Object.keys(rotas).length * 2, 'páginas em docs/');
