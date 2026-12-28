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
