// Desenhos técnicos próprios (SVG). Nenhum reproduz projeto real.
const camadas = (w, y0 = 110, h = 360) => `<rect y="${y0}" width="${w}" height="80" class="s1"/><rect y="${y0 + 80}" width="${w}" height="90" class="s2"/><rect y="${y0 + 170}" width="${w}" height="${h - y0 - 170}" class="s3"/>`;
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const chao = [
  // fundações
  `${camadas(300)}<g class="t">${seq(3, a => seq(4, i => `<rect x="${72 + i * 42}" y="${14 + a * 30}" width="26" height="18" class="v"/>`))}<path d="M60 110V4H240V110"/></g><rect x="50" y="110" width="200" height="14" class="c"/>${seq(4, i => `<rect x="${64 + i * 52}" y="124" width="14" height="${168}" class="c"/>`)}`,
  // contenções
  `${camadas(300)}<path d="M150 109H300V262H150Z" class="ar"/><rect x="138" y="96" width="12" height="194" class="c"/>${seq(3, i => `<path d="M156 ${136 + i * 42}L${30 + i * 14} ${176 + i * 42}" class="ti"/><path d="M${74 + i * 10} ${162 + i * 42 - 0}L${30 + i * 14} ${176 + i * 42}" class="bu"/><rect x="149" y="${128 + i * 42}" width="8" height="16" class="a"/>`)}<path d="M150 262H300" class="g"/><rect x="289" y="96" width="12" height="194" class="c"/><path d="M196 262v-22h40l14 10v12zM204 240v-14h18v14" class="m"/>`,
  // túneis
  `${camadas(300)}<path d="M0 110H300" class="g"/><circle cx="150" cy="232" r="66" class="c"/><circle cx="150" cy="232" r="55" class="ar"/><path d="M101 257A55 55 0 0 0 199 257Z" class="ag"/>${seq(11, i => { const a = Math.PI * (1.1 + i * 0.08), r = [72, 94]; return `<path d="M${(150 + r[0] * Math.cos(a)).toFixed(1)} ${(232 + r[0] * Math.sin(a)).toFixed(1)}L${(150 + r[1] * Math.cos(a)).toFixed(1)} ${(232 + r[1] * Math.sin(a)).toFixed(1)}" class="ti"/>`; })}<path d="M40 110V78M34 78h12M250 110V70M238 70h24" class="m"/><circle cx="250" cy="58" r="12" class="m"/>`,
  // tratamento de solo
  `${camadas(300)}<path d="M70 110V44Q150 22 230 44V110Z" class="v t"/><path d="M70 66H230M70 88H230" class="t"/><rect x="56" y="110" width="188" height="12" class="c"/>${seq(6, i => `<path d="M${72 + i * 31} 122v${120 + (i % 2) * 12}" class="co"/>`)}`,
];
export const fatia = i => `<svg viewBox="0 0 300 360" aria-hidden="true" class="corte" preserveAspectRatio="xMidYMax slice">${chao[i]}</svg>`;

const cena = {
  cais: `<rect width="800" height="500" class="ceu"/><rect y="230" width="800" height="270" class="ag"/><path d="M0 400L180 392L420 420L800 432V500H0Z" class="s2"/><path d="M0 446L300 440L800 468V500H0Z" class="s3"/>
<path d="M0 176H210V404H0Z" class="s1"/><rect y="164" width="500" height="26" class="c"/>${seq(5, i => `<rect x="${236 + i * 58}" y="190" width="16" height="${268}" class="c"/>`)}<path d="M252 206L294 380M310 206L352 380" class="ti"/>
<path d="M528 150H800V318H560Q534 300 528 150Z" class="na"/><path d="M528 196H800" class="t"/>${seq(4, i => `<rect x="${566 + i * 60}" y="${104 - (i % 2) * 30}" width="54" height="${46 + (i % 2) * 30}" class="${i % 2 ? 'a' : 'v'}"/>`)}
<path d="M340 164L372 40H420L452 164M352 118H440M396 40V14L640 40M396 40H640M250 40H396M396 14L250 40" class="m"/><path d="M600 40V74" class="m"/><path d="M0 230H210M500 230H532" class="g"/>`,
  injecao: `<rect width="800" height="500" class="ceu"/><rect y="180" width="800" height="100" class="s1"/><rect y="280" width="800" height="110" class="s2"/><rect y="390" width="800" height="110" class="s3"/>
<path d="M130 180V44H670V180" class="v t"/>${seq(9, i => `<rect x="${158 + i * 56}" y="72" width="34" height="80" class="${i % 3 ? 'c' : 'a'}"/>`)}<rect x="110" y="178" width="580" height="18" class="c"/>
<rect x="318" y="228" width="164" height="118" class="c"/><rect x="332" y="242" width="136" height="90" class="ar"/><path d="M332 270H468M332 282H468" class="t"/>
${seq(3, i => `<path d="M${168 + i * 50} 196V${340 + (i % 2) * 24}M${532 + i * 50} 196V${364 - (i % 2) * 24}" class="ti"/>${seq(3, k => `<ellipse cx="${168 + i * 50}" cy="${240 + k * 46 + (i % 2) * 14}" rx="21" ry="17" class="bo"/><ellipse cx="${532 + i * 50}" cy="${254 + k * 46 - (i % 2) * 14}" rx="21" ry="17" class="bo"/>`)}`)}`,
};
export const desenho = (nome, alt) => `<svg viewBox="0 0 800 500" class="cena" role="img" aria-label="${alt}" preserveAspectRatio="xMidYMid slice">${cena[nome]}</svg>`;
