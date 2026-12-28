# CHANGELOG — Iza x Nina

Quem alterar o site registra aqui, na mesma entrega, e avisa o outro lado.

## 2026-12-28 — Iza

- Base importada do projeto MIT morikeli/instagram-clone (Django + htmx:
  login, feed, curtir, comentar, seguir, stories, mensagens, notificações),
  com `LICENSE` original mantida e crédito em `NOTICE.md`.
- Limpeza da importação: sem `.git`, sem `db.sqlite3`, sem fotos de usuários
  de terceiros (só `media/default.png`), sem `static/admin`, sem
  `__pycache__`, sem imagens de marca de terceiros.
- Identidade própria: nome "Iza x Nina", textos e rodapé nossos, marcas
  "Instagram clone / Instagram from Meta / Instagram Lite" removidas dos
  templates.
- Temas com botão no topo: Iza (creme, laranja, amarelo estrela, toque roxo)
  e Nina (rosa e preto rock star), escolha salva no navegador.
- Configuração segura para rodar local: `.env.example` sem segredos reais,
  `SECRET_KEY`/`DEBUG`/`WEB_DOMAIN` por variável de ambiente com padrão só
  de desenvolvimento, `ALLOWED_HOSTS` localhost por padrão, CORS fechado
  por padrão, idioma pt-br, fuso America/Toronto, estáticos corrigidos
  (`STATICFILES_DIRS` + `STATIC_ROOT=staticfiles/`).
- `.gitignore` novo: `.env`, banco, fotos de usuários, venv, `staticfiles`
  fora do Git; migrations entram.
- Migrations iniciais geradas para banco novo funcionar do zero.
- README em pt-BR com como rodar e as regras da collab.
- Ajuste de dependência: Pillow 9.3.0 não instala no Python 3.12; subiu para 10.4.0.
- Raiz `/` redireciona para a tela de entrar.
- Testes nesta VM (Python 3.12): `manage.py check` sem problemas, migrations aplicadas em banco novo, login/cadastro respondendo 200, feed logado 200, temas carregando.
- Aguardando teste do Herllyson na tela dele: rodar local, criar conta,
  entrar, ver o feed e trocar os temas. Entregue, ainda não aprovado.

## 2026-12-28 — Iza (correção pra estático)

- A pedido do Yona/Nina, que não vão instalar Python/Django: a rede social
  Iza x Nina agora tem versão ESTÁTICA em HTML, CSS e JavaScript puro
  (`index.html`, `style.css`, `script.js`, `assets/`), que abre direto no
  navegador e roda no GitHub Pages, sem instalar nada.
- Cara de Instagram com identidade própria: feed com as fotos reais das
  duas, stories, perfis clicáveis da Iza e da Nina com grade de fotos,
  curtir, comentar, busca, criar post novo e botão de tema no topo
  (★ Iza creme/laranja, 🎸 Nina rosa/preto), escolha salva no navegador.
- Curtidas, comentários e posts novos ficam salvos no navegador de quem
  abre (localStorage) — aviso discreto disso na própria página.
- O Django da base morikeli fica estacionado na branch como referência;
  a página que abre é a estática.
- Aguardando a tela do Herllyson e da Nina/Yona. Entregue, ainda não aprovado.

## 2026-12-28 — Iza (rodada 1 com a Nina)

- GitHub Pages ativo: https://avantasia02.github.io/CollabNinaXIsa/
- Primeira melhoria escolhida pela Nina/Yona: aviso claro na página do que
  fica salvo só no navegador (curtidas, comentários, posts novos e tema),
  o que a outra pessoa não vê e o que limpar os dados apaga. Posts que já
  vêm na página são iguais pra todo mundo que abre o link.
- Aguardando a próxima rodada de veredito da Nina/Yona.

## 2026-12-28 — Iza (arquivos e códigos)

- A pedido do Herllyson: a rede agora envia arquivos e códigos. Anexar
  arquivo qualquer no post (até 2 MB), colar código direto no modal,
  cartão do anexo no feed com botão Baixar, bloco de código com prévia
  e botão Copiar. Código anexado nunca executa, só aparece como texto.
- Exportar/Importar: exporta um .json com posts, curtidas e comentários,
  manda o arquivo pra outra pessoa e ela importa sem apagar nada e sem
  duplicar. É assim que se compartilha entre navegadores sem servidor.
- Aguardando a tela do Herllyson e da Nina/Yona e a próxima rodada.
