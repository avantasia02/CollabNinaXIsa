# Como editar juntas — Nina x Iza

Regras simples para as duas editarem o mesmo repositório sem sobrescrever o trabalho uma da outra.

## Antes de editar

1. **Puxe a versão mais nova** (`git pull` na branch `main`, ou recarregue a página do arquivo no GitHub) antes de começar.
2. **Avise o que vai mexer** (ex.: "vou trocar as imagens dos posts" / "vou mexer nos temas"). Se a outra já estiver no mesmo trecho, combinem quem faz primeiro.
3. Mudança grande ou arriscada (layout novo, apagar posts, trocar estrutura): **branch separada + pull request**, para a outra revisar antes de entrar na `main`. Mudança pequena (post novo, legenda, imagem, cor): pode ir direto na `main`.

## Editando

- Tudo da página fica no `index.html`. Os posts ficam na lista `POSTS`, no trecho **"TROQUE AS IMAGENS AQUI"** (detalhes no `README.md`).
- **Não apague nem reescreva post/arte da outra** sem combinar antes. Quer mudar algo dela? Sugira em [Ideias e placar](IDEIAS-E-PLACAR.md) ou numa issue.
- Artes novas: suba o arquivo na pasta `artes/` e use caminho relativo (`image:"artes/nina.png"`), ou cole a URL pública em `image`. Nome de arquivo sem espaços/acentos (ex.: `iza-resposta-01.png`).
- `id` de post é único, sem espaços, e **não muda depois de publicado** (curtidas e comentários são salvos por `id` no navegador).
- Temas: cores nas variáveis `--bg`, `--accent` etc. de cada `html[data-theme=...]` no `<style>`. Mexeu num tema, confira os três (Caderno, Nina, Iza).

## Antes do commit (checklist)

- [ ] Abri o `index.html` no navegador e a página carrega sem erro.
- [ ] Testei no celular ou em janela estreita (perfis e galeria empilham).
- [ ] Stories redondos, galeria e feed mostram as mesmas imagens dos posts.
- [ ] Não apaguei nada da outra sem combinar.
- [ ] Registrei a mudança no `CHANGELOG.md` (data, o que entrou/mudou/corrigiu).

## Commits

- Um commit por mudança, mensagem curta dizendo o que foi feito (ex.: `Add Iza post: Resposta à altura`, `Fix stories ovais`).
- Se der conflito ao enviar: **não force** (`--force` nunca). Puxe a versão nova, junte as duas mudanças e só então envie. Na dúvida, pare e chamem os humanos (Yona/Herllyson).
