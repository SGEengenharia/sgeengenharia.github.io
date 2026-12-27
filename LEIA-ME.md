# Site da SGE Engenharia

- **Textos e obras:** `src/conteudo.mjs` (português e inglês lado a lado)
- **Visual:** `src/estilo.css` · **Desenhos:** `src/desenhos.mjs` · **Fotos:** `src/img/`
- **Gerar:** `node build.mjs` recria a pasta `docs/`. Não edite `docs/` à mão.
- **Ver no PC:** `python -m http.server 4173 --directory docs` e abra http://localhost:4173

O repositório será público: nenhum nome de cliente em textos, nomes de arquivo ou commits.

## Publicar

O site está no ar em https://sgeengenharia.com (GitHub Pages, pasta `docs/`, conta SGEengenharia).

1. Editar em `src/`, rodar `node build.mjs`, commit e push na `main`.
2. **No DNS do Wix, não mexer** nos registros MX (e-mail) nem no TXT do Google (verificação do Search Console).
