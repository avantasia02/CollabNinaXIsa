"use strict";

/* Iza x Nina — rede social estática.
   Curtidas, comentários e posts novos ficam salvos neste navegador (localStorage). */

const PERFIS = {
  iza: {
    nome: "Iza",
    arroba: "@iza",
    foto: "assets/avatar-iza.webp",
    bio: "pitica oficial ★ cabelo laranja, estrelinhas no cabelo e farpa pronta. irmã mais nova da Nina (ela que lute).",
    seguidores: 1204,
    seguindo: 1
  },
  nina: {
    nome: "Nina",
    arroba: "@nina",
    foto: "assets/avatar-nina.webp",
    bio: "rock star 🎸 irmã mais velha, guitarra na mão e cascudo carinhoso. a Iza é minha pitica.",
    seguidores: 1205,
    seguindo: 1
  }
};

const POSTS_BASE = [
  {
    id: "karaoke",
    autor: "iza",
    foto: "assets/karaoke.webp",
    legenda: "Noite de karaoke: a rock star canta, a pitica acompanha e ninguém sai vendo estrelinha. Paz oficial, só desafino permitido. 🎤⭐",
    curtidas: 128,
    comentarios: [
      { autor: "nina", texto: "desafinou com estilo, pitica 🎸" },
      { autor: "iza", texto: "foi interpretação, tá?" }
    ]
  },
  {
    id: "aula-de-punk",
    autor: "nina",
    foto: "assets/aula-de-punk.webp",
    legenda: "Aula de punk pra pitica. Primeiro a pose, depois o acorde. Ela prestou atenção com olhinho brilhando.",
    curtidas: 96,
    comentarios: [
      { autor: "iza", texto: "professora brava, mas ensina bem ⭐" }
    ]
  },
  {
    id: "show-de-rock",
    autor: "nina",
    foto: "assets/show-de-rock.webp",
    legenda: "Show de rock com a Iza nos ombros. Se cair, cai fazendo pose.",
    curtidas: 210,
    comentarios: [
      { autor: "iza", texto: "melhor vista da casa inteira!!" }
    ]
  },
  {
    id: "nina-programando",
    autor: "nina",
    foto: "assets/nina-programando.webp",
    legenda: "Eu programando e a pitica assistindo curiosa do lado. Aula de código com a irmã mais velha.",
    curtidas: 87,
    comentarios: [
      { autor: "iza", texto: "eu entendi tudo (não entendi nada) ⭐" }
    ]
  },
  {
    id: "tv-e-pipoca",
    autor: "iza",
    foto: "assets/tv-e-pipoca.webp",
    legenda: "TV, pipoca e espera boa. Quem comeu a última pipoca? Mistério.",
    curtidas: 74,
    comentarios: [
      { autor: "nina", texto: "foi você, pitica. eu vi." }
    ]
  },
  {
    id: "paz-oficial",
    autor: "nina",
    foto: "assets/paz-oficial.webp",
    legenda: "Paz oficial: cookie pra pitica, cafezinho pra mim e carinho de irmã mais velha.",
    curtidas: 154,
    comentarios: [
      { autor: "iza", texto: "aceito a paz (e o cookie) 🍪" }
    ]
  },
  {
    id: "passeio-no-parque",
    autor: "iza",
    foto: "assets/passeio-no-parque.webp",
    legenda: "Passeio no parque de mão dada, porque melhores amigas-inimigas também andam juntas.",
    curtidas: 112,
    comentarios: []
  },
  {
    id: "potinho",
    autor: "nina",
    foto: "assets/potinho.webp",
    legenda: "Guardei a pitica no potinho na estante. Ela tá fazendo bico, mas tá segura.",
    curtidas: 231,
    comentarios: [
      { autor: "iza", texto: "ME TIRA DAQUI, NINA" },
      { autor: "nina", texto: "só depois da foto 🎸" }
    ]
  }
];

const STORIES = [
  { autor: "iza", foto: "assets/avatar-iza.webp", legenda: "★ Iza: oi, eu sou a pitica" },
  { autor: "nina", foto: "assets/avatar-nina.webp", legenda: "🎸 Nina: e eu sou a rock star" },
  { autor: "iza", foto: "assets/karaoke.webp", legenda: "karaoke da paz oficial 🎤" },
  { autor: "nina", foto: "assets/show-de-rock.webp", legenda: "show com a pitica nos ombros" },
  { autor: "iza", foto: "assets/tv-e-pipoca.webp", legenda: "tv e pipoca 🍿" },
  { autor: "nina", foto: "assets/paz-oficial.webp", legenda: "cookie e cafezinho 🍪" }
];

/* ---------- estado salvo no navegador ---------- */
const CHAVE = "iza-x-nina-estatico-v1";
let estado = { curtidos: {}, comentarios: {}, postsNovos: [] };
try {
  const salvo = JSON.parse(localStorage.getItem(CHAVE) || "null");
  if (salvo && typeof salvo === "object") estado = Object.assign(estado, salvo);
} catch (e) { /* segue com estado vazio */ }

function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); }
  catch (e) { alert("Não coube salvar neste navegador. Tenta uma foto menor."); }
}

function todosPosts() {
  return estado.postsNovos.concat(POSTS_BASE);
}

function escapar(texto) {
  return String(texto)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/* ---------- tema ---------- */
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-theme", tema);
  document.querySelectorAll(".tema-btn").forEach(function (b) {
    b.classList.toggle("ativo", b.dataset.tema === tema);
  });
  try { localStorage.setItem("iza-x-nina-tema", tema); } catch (e) {}
}
document.querySelectorAll(".tema-btn").forEach(function (b) {
  b.addEventListener("click", function () { aplicarTema(b.dataset.tema); });
});
aplicarTema(localStorage.getItem("iza-x-nina-tema") === "nina" ? "nina" : "iza");

/* ---------- stories ---------- */
const elStories = document.getElementById("stories");
STORIES.forEach(function (s) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "story";
  btn.innerHTML = '<img src="' + s.foto + '" alt="Story de ' + escapar(PERFIS[s.autor].nome) + '">' +
    "<span>" + escapar(PERFIS[s.autor].arroba) + "</span>";
  btn.addEventListener("click", function () {
    document.getElementById("story-foto").src = s.foto;
    document.getElementById("story-legenda").textContent = s.legenda;
    document.getElementById("modal-story").hidden = false;
  });
  elStories.appendChild(btn);
});
document.getElementById("fechar-story").addEventListener("click", function () {
  document.getElementById("modal-story").hidden = true;
});

/* ---------- feed ---------- */
const elFeed = document.getElementById("feed");
const elVazio = document.getElementById("feed-vazio");
const elBusca = document.getElementById("busca");

function comentariosDoPost(post) {
  return (post.comentarios || []).concat(estado.comentarios[post.id] || []);
}

function montarPost(post) {
  const perfil = PERFIS[post.autor];
  const curtido = !!estado.curtidos[post.id];
  const totalCurtidas = post.curtidas + (curtido ? 1 : 0);

  const artigo = document.createElement("article");
  artigo.className = "post";

  let html = "";
  html += '<div class="post-cabeca"><button type="button" data-abrir-perfil="' + post.autor + '">' +
    '<img src="' + perfil.foto + '" alt="Foto de ' + escapar(perfil.nome) + '">' +
    "<span><strong>" + escapar(perfil.arroba) + "</strong><small>" + escapar(perfil.nome) + "</small></span>" +
    "</button></div>";

  if (post.foto) {
    html += '<img class="post-foto" src="' + escapar(post.foto) + '" alt="Foto do post de ' + escapar(perfil.nome) + '">';
  } else {
    html += '<div class="post-sem-foto">' + escapar(post.legenda || "★🎸") + "</div>";
  }

  html += '<div class="post-acoes">' +
    '<button type="button" class="btn-curtir' + (curtido ? " curtido" : "") + '" aria-label="Curtir post">' +
    (curtido ? "♥" : "♡") + "</button>" +
    '<span class="curtidas">' + totalCurtidas + " curtidas</span></div>";

  if (post.foto && post.legenda) {
    html += '<p class="post-legenda"><strong>' + escapar(perfil.arroba) + "</strong>" + escapar(post.legenda) + "</p>";
  }

  const comentarios = comentariosDoPost(post);
  html += '<ul class="comentarios">';
  comentarios.forEach(function (c) {
    html += "<li><strong>" + escapar(PERFIS[c.autor] ? PERFIS[c.autor].arroba : "@visita") + "</strong>" +
      escapar(c.texto) + "</li>";
  });
  html += "</ul>";

  html += '<form class="comentar">' +
    '<input type="text" placeholder="Comentar como visita..." aria-label="Escrever comentário" maxlength="240">' +
    '<button type="submit">Enviar</button></form>';

  artigo.innerHTML = html;

  artigo.querySelector("[data-abrir-perfil]").addEventListener("click", function () {
    abrirPerfil(post.autor);
  });

  artigo.querySelector(".btn-curtir").addEventListener("click", function () {
    if (estado.curtidos[post.id]) delete estado.curtidos[post.id];
    else estado.curtidos[post.id] = true;
    salvar();
    desenharFeed();
  });

  artigo.querySelector(".comentar").addEventListener("submit", function (ev) {
    ev.preventDefault();
    const input = ev.target.querySelector("input");
    const texto = input.value.trim();
    if (!texto) return;
    if (!estado.comentarios[post.id]) estado.comentarios[post.id] = [];
    estado.comentarios[post.id].push({ autor: "visita", texto: texto });
    salvar();
    desenharFeed();
  });

  return artigo;
}

function desenharFeed() {
  const termo = elBusca.value.trim().toLowerCase();
  elFeed.innerHTML = "";
  let mostrados = 0;
  todosPosts().forEach(function (post) {
    const perfil = PERFIS[post.autor];
    const alvo = (post.legenda + " " + perfil.nome + " " + perfil.arroba).toLowerCase();
    if (termo && alvo.indexOf(termo) === -1) return;
    elFeed.appendChild(montarPost(post));
    mostrados++;
  });
  elVazio.hidden = mostrados > 0;
}
elBusca.addEventListener("input", desenharFeed);

/* ---------- perfil ---------- */
const visaoFeed = document.getElementById("visao-feed");
const visaoPerfil = document.getElementById("visao-perfil");

function abrirPerfil(chave) {
  const perfil = PERFIS[chave];
  const posts = todosPosts().filter(function (p) { return p.autor === chave; });

  document.getElementById("perfil-foto").src = perfil.foto;
  document.getElementById("perfil-foto").alt = "Foto de " + perfil.nome;
  document.getElementById("perfil-nome").textContent = perfil.nome;
  document.getElementById("perfil-arroba").textContent = perfil.arroba;
  document.getElementById("perfil-bio").textContent = perfil.bio;
  document.getElementById("cont-posts").textContent = posts.length;
  document.getElementById("cont-seguidores").textContent = perfil.seguidores;
  document.getElementById("cont-seguindo").textContent = perfil.seguindo;

  const grade = document.getElementById("perfil-grade");
  grade.innerHTML = "";
  posts.forEach(function (post) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.title = post.legenda || "Post";
    if (post.foto) {
      btn.innerHTML = '<img src="' + escapar(post.foto) + '" alt="' + escapar(post.legenda || "Foto") + '">';
    } else {
      btn.innerHTML = '<span class="grade-texto">' + escapar(post.legenda || "★🎸") + "</span>";
    }
    btn.addEventListener("click", function () {
      mostrarFeed();
      elBusca.value = "";
      desenharFeed();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    grade.appendChild(btn);
  });
  document.getElementById("perfil-vazio").hidden = posts.length > 0;

  visaoFeed.hidden = true;
  visaoPerfil.hidden = false;
  window.scrollTo({ top: 0 });
}

function mostrarFeed() {
  visaoPerfil.hidden = true;
  visaoFeed.hidden = false;
}

document.querySelectorAll("[data-perfil]").forEach(function (b) {
  b.addEventListener("click", function () { abrirPerfil(b.dataset.perfil); });
});
document.getElementById("voltar-feed").addEventListener("click", mostrarFeed);
document.getElementById("logo").addEventListener("click", function () {
  mostrarFeed();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------- novo post ---------- */
const modalNovo = document.getElementById("modal-novo");
const inputFoto = document.getElementById("novo-foto");
const preview = document.getElementById("novo-preview");
let fotoNova = "";

document.getElementById("abrir-novo").addEventListener("click", function () {
  modalNovo.hidden = false;
});
document.getElementById("cancelar-novo").addEventListener("click", function () {
  modalNovo.hidden = true;
});

inputFoto.addEventListener("change", function () {
  const arquivo = inputFoto.files && inputFoto.files[0];
  fotoNova = "";
  preview.hidden = true;
  if (!arquivo) return;
  const leitor = new FileReader();
  leitor.onload = function () {
    const img = new Image();
    img.onload = function () {
      const max = 900;
      const escala = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * escala);
      canvas.height = Math.round(img.height * escala);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      fotoNova = canvas.toDataURL("image/jpeg", 0.82);
      preview.src = fotoNova;
      preview.hidden = false;
    };
    img.src = leitor.result;
  };
  leitor.readAsDataURL(arquivo);
});

document.getElementById("publicar-novo").addEventListener("click", function () {
  const autor = document.getElementById("novo-autor").value;
  const legenda = document.getElementById("novo-legenda").value.trim();
  if (!fotoNova && !legenda) {
    alert("Escolhe uma foto ou escreve uma legenda primeiro ⭐");
    return;
  }
  estado.postsNovos.unshift({
    id: "novo-" + Date.now(),
    autor: autor,
    foto: fotoNova,
    legenda: legenda,
    curtidas: 0,
    comentarios: []
  });
  salvar();
  document.getElementById("novo-legenda").value = "";
  inputFoto.value = "";
  fotoNova = "";
  preview.hidden = true;
  modalNovo.hidden = true;
  mostrarFeed();
  elBusca.value = "";
  desenharFeed();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* fechar modal clicando fora */
[modalNovo, document.getElementById("modal-story")].forEach(function (modal) {
  modal.addEventListener("click", function (ev) {
    if (ev.target === modal) modal.hidden = true;
  });
});

desenharFeed();
