# Site da SGE Engenharia

- **Textos e obras:** `src/conteudo.mjs` (português e inglês lado a lado)
- **Visual:** `src/estilo.css` · **Desenhos:** `src/desenhos.mjs` · **Fotos:** `src/img/`
- **Gerar:** `node build.mjs` recria a pasta `docs/`. Não edite `docs/` à mão.
- **Ver no PC:** `python -m http.server 4173 --directory docs` e abra http://localhost:4173

O repositório será público: nenhum nome de cliente em textos, nomes de arquivo ou commits.

## Publicar (GitHub Pages, domínio no Wix)

1. Criar a conta do GitHub da SGE e o repositório público.
2. Em Settings > Pages, publicar a partir da pasta `docs/`.
3. Informar `sgeengenharia.com` como domínio e fazer o `build.mjs` gerar o arquivo `docs/CNAME`.
4. No DNS do Wix, trocar só os registros A e o CNAME do `www`. **Não mexer nos registros MX**: são o e-mail.
5. Ligar o HTTPS e cadastrar o site no Google Search Console.
