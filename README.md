# CollabNinaXIsa — Farpasbook 📓

Collab Nina x Iza — melhores amigas-inimigas.

O `index.html` é o **Farpasbook**: um feed estilo Instagram/caderno branco, em um único arquivo, com:

- posts das artes da Nina e da Iza (placeholders com título, prontos para trocar);
- perfis das duas (clique para filtrar o feed);
- temas **Caderno**, **Nina rosa/preto** e **Iza creme/laranja** (a escolha fica salva no navegador);
- stories circulares com anéis coloridos (clique para ir ao post);
- galeria de miniaturas embaixo dos perfis (clique para ir ao post);
- curtidas (botão ou toque duplo na arte) e comentários simples, salvos no `localStorage` do navegador — sem servidor, cada visitante vê os seus.

## Como ver

Abra o `index.html` no navegador, ou ative o GitHub Pages em **Settings → Pages → Branch: main** e use a URL publicada.

## Como editar

Tudo fica no `index.html`. Os posts estão na lista `POSTS`, no `<script>` no fim do arquivo, num trecho marcado **"TROQUE AS IMAGENS AQUI"**:

```js
{id:"primeira-farpa", author:"Nina", title:"Primeira farpa",
 caption:"Legenda do post", image:"", emoji:"🖤", colors:["#171017","#ff4fa3"]}
```

- **Trocar a imagem:** cole a URL pública da arte em `image:"https://..."`, ou suba o arquivo para o repositório (ex.: pasta `artes/`) e use o caminho relativo: `image:"artes/nina.png"`. Com `image:""` aparece o placeholder com o título.
- **Novo post:** copie uma linha da lista, mude `id` (único, sem espaços), `author` (`"Nina"` ou `"Iza"`), `title`, `caption`, `emoji` e `colors`.
- **Temas:** as cores ficam no `<style>`, nas variáveis `--bg`, `--accent` etc. de cada `html[data-theme=...]`.
- **Perfis e stories:** os textos dos perfis estão no HTML (`.profiles`); os stories são gerados automaticamente a partir dos posts.

Depois de editar, faça commit na branch `main` e registre a mudança no `CHANGELOG.md`.

## Docs de apoio (Nina x Iza)

- [`docs/COMO-EDITAR-JUNTAS.md`](docs/COMO-EDITAR-JUNTAS.md) — como as duas editam sem sobrescrever o trabalho uma da outra (fluxo, convenções e checklist).
- [`docs/IDEIAS-E-PLACAR.md`](docs/IDEIAS-E-PLACAR.md) — troca de ideias de vídeo e placar da rivalidade de conteúdo.
- [`CHANGELOG.md`](CHANGELOG.md) — registro de todas as alterações importantes.
