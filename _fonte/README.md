# Site SÓFRETE (estático)

HTML/CSS/JS puro, gerado por `build.ps1` (PowerShell, já vem no Windows; não precisa de Node).

- **Testar no computador:** dê dois cliques em `testar-site.bat` → abre `http://localhost:4321/` (gera `dist/` e serve).
- **Só gerar:** `gerar-site.bat` → cria/atualiza `dist/`.
- **Publicar:** envie o **conteúdo** de `dist/` (inclui o `.htaccess`) para `public_html` na Hostinger. Não mexa no DNS de `app.sofrete.com.br`.

## Onde mexer
| O quê | Arquivo |
|---|---|
| Textos de cada seção | `src/partials/sec-*.html` (usam `{{M}}` para escrever SÓFRETE com S e F verdes) |
| Páginas | `src/pages/*.html` (primeiras linhas: `<!--title:...-->` e `<!--desc:...-->`) |
| Ligar/desligar blocos escondidos (contato, prova social, equipe, denúncia, redes, faixa) | `src/config/secoes.json` (`true` = entra no HTML) |
| E-mail, telefone, números, depoimento, endereço, links do app | `src/config/conteudo.json` |
| Filme | `public/filme/filme.json` + arquivo em `public/filme/`. Sem o arquivo, a seção do filme **não entra** no site |
| Cores e fontes | `:root` em `public/css/site.css` |

## Conferências automáticas (no `build.ps1`)
Falha se aparecer `@`, `wa.me`, `tel:`, `mailto:` ou `(11)` no HTML (D4), se o nome sair fora do padrão SÓFRETE (D10) ou se houver "concorrente" / promessa de pagamento.

## Pendências antes de publicar
1. Logo: já usa o PNG oficial enviado (`public/marca/`). Se existir o SVG oficial, trocar pelos arquivos `sofrete-simbolo`, `sofrete-vertical-escuro` e `-claro`; criar `og-sofrete.png`.
3. Filme (`sofrete-institucional.mp4`, `capa.jpg`, legenda `.vtt`), convertido conforme PRD 7.9.
4. P3/P4 do PRD: confirmar com o time do app que "Caminhões vazios" e o nível Ouro estão no ar.
5. Revisão jurídica (P9) e aprovação dos textos pelos sócios.
6. Medição sem cookies: os botões já têm `data-evento`; falta escolher a ferramenta (Plausible/Umami) e liberar o domínio dela no CSP do `.htaccess`.

## Neste repositório
- A raiz contém o site **já gerado** com `-Base /SoFrete` (GitHub Pages: https://teteuumateus.github.io/SoFrete/).
- `_fonte/` é o código-fonte. Para gerar de novo, copie o vídeo `filme/sofrete-institucional.mp4` da raiz para `_fonte/public/filme/` e rode `build.ps1 -Base /SoFrete`.
- Para a Hostinger, gere **sem** `-Base` e envie o conteúdo de `dist/` para `public_html`.
- `site-antigo/` guarda a versão anterior do site e o PDF de identidade visual.
