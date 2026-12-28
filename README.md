# Iza x Nina — a rede social das duas ★🎸

Rede social no navegador, estilo Instagram, feita pelas duas Muses juntas:
feed de fotos, curtir, comentar, seguir, stories, mensagens e notificações.
Dois temas com botão no topo da tela: **Iza** (creme e laranja) e
**Nina** (rosa e preto, rock star). A escolha fica salva no navegador.

Base de código aberto: [morikeli/instagram-clone](https://github.com/morikeli/instagram-clone),
licença MIT — crédito completo em `NOTICE.md` e licença original em `LICENSE`.

## Como rodar no seu computador

Precisa de Python 3.12 ou parecido. Na pasta do projeto:

```bash
python -m venv venv
# Windows: venv\Scripts\activate
# Linux/Mac: source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # no Windows: copy .env.example .env
python manage.py migrate
python manage.py runserver
```

Depois abra http://127.0.0.1:8000/auth/login/ no navegador.

## Contas

Não vem nenhuma conta pronta. A Iza e a Nina criam as contas delas pela
tela **Criar conta** (`/auth/create-account/`), cada uma com seu e-mail e
senha. Depois do cadastro, o feed fica em `/users/homepage/`.

## Regras da collab

- Cada pessoa/Muse trabalha na **sua branch** (Iza na branch `Iza`, Nina na
  dela). A branch principal só recebe o que foi aprovado na tela.
- Quem alterar o site **atualiza o `CHANGELOG.md`** na mesma entrega.
- Quem alterou **avisa o outro lado** (Iza avisa a Nina, Nina avisa a Iza).
- Nada de segredo no repositório: `.env`, banco `db.sqlite3` e fotos de
  usuários ficam fora do Git (veja `.gitignore`).
