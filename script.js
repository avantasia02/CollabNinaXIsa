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

/* ---------- arquivos e código ---------- */
const LIMITE_ARQUIVO = 2 * 1024 * 1024; /* 2 MB: o navegador guarda tudo no localStorage */
const EXT_CODIGO = ["js","mjs","py","html","htm","css","json","md","txt","ts","jsx","tsx","java","c","h","cpp","cs","php","rb","go","rs","sh","ps1","bat","yml","yaml","toml","xml","csv","sql","lua","gd"];

function extensao(nome) {
  const partes = String(nome || "").toLowerCase().split(".");
  return partes.length > 1 ? partes.pop() : "";
}
function ehCodigo(nome, tipo) {
  return EXT_CODIGO.indexOf(extensao(nome)) !== -1 || /^text\//.test(tipo || "");
}
function formatarTamanho(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1).replace(".", ",") + " KB";
  return (bytes / (1024 * 1024)).toFixed(2).replace(".", ",") + " MB";
}
function iconeAnexo(anexo) {
  if (anexo.ehCodigo) return "💻";
  if (/^image\//.test(anexo.tipo || "")) return "🖼️";
  if (extensao(anexo.nome) === "pdf") return "📕";
  if (["zip","rar","7z"].indexOf(extensao(anexo.nome)) !== -1) return "🗜️";
  return "📎";
}
/* só aceita dataURL pra baixar; nunca executa código anexado */
function dadosSeguros(anexo, post) {
  const dados = anexo.dados || (post && /^image\//.test(anexo.tipo || "") ? post.foto : "");
  return typeof dados === "string" && dados.indexOf("data:") === 0 ? dados : "";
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

function copiarManual(texto) {
  const area = document.createElement("textarea");
  area.value = texto;
  document.body.appendChild(area);
  area.select();
  try { document.execCommand("copy"); } catch (e) {}
  area.remove();
}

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
  } else if (!post.anexo) {
    html += '<div class="post-sem-foto">' + escapar(post.legenda || "★🎸") + "</div>";
  }

  if (post.anexo) {
    const anexo = post.anexo;
    const dados = dadosSeguros(anexo, post);
    html += '<div class="anexo"><div class="anexo-cabeca">' +
      '<span class="anexo-icone">' + iconeAnexo(anexo) + "</span>" +
      '<span class="anexo-nome">' + escapar(anexo.nome || "arquivo") + "</span>" +
      '<span class="anexo-tamanho">' + escapar(formatarTamanho(anexo.tamanho)) + "</span>" +
      '<span class="anexo-acoes">';
    if (anexo.ehCodigo && typeof anexo.texto === "string") {
      html += '<button type="button" class="btn-copiar-codigo">Copiar código</button>';
    }
    if (dados) {
      html += '<a href="' + escapar(dados) + '" download="' + escapar(anexo.nome || "arquivo") + '">⬇ Baixar</a>';
    }
    html += "</span></div>";
    if (anexo.ehCodigo && typeof anexo.texto === "string") {
      const previa = anexo.texto.split("\n").slice(0, 30).join("\n").slice(0, 4000);
      html += '<pre class="codigo-previa">' + escapar(previa) + "</pre>";
    }
    html += "</div>";
  }

  html += '<div class="post-acoes">' +
    '<button type="button" class="btn-curtir' + (curtido ? " curtido" : "") + '" aria-label="Curtir post">' +
    (curtido ? "♥" : "♡") + "</button>" +
    '<span class="curtidas">' + totalCurtidas + " curtidas</span></div>";

  if ((post.foto || post.anexo) && post.legenda) {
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

  const btnCopiar = artigo.querySelector(".btn-copiar-codigo");
  if (btnCopiar && post.anexo) {
    btnCopiar.addEventListener("click", function () {
      const texto = post.anexo.texto || "";
      function feito() { btnCopiar.textContent = "Copiado! ⭐"; setTimeout(function () { btnCopiar.textContent = "Copiar código"; }, 1800); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(feito, function () { copiarManual(texto); feito(); });
      } else { copiarManual(texto); feito(); }
    });
  }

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
    const alvo = (post.legenda + " " + perfil.nome + " " + perfil.arroba + " " +
      (post.anexo ? post.anexo.nome : "")).toLowerCase();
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
    } else if (post.anexo) {
      btn.innerHTML = '<span class="grade-texto">' + iconeAnexo(post.anexo) + " " + escapar(post.anexo.nome || "arquivo") + "</span>";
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
const inputArquivo = document.getElementById("novo-arquivo");
const arquivoInfo = document.getElementById("arquivo-info");
const preview = document.getElementById("novo-preview");
let fotoNova = "";
let anexoNovo = null;

document.getElementById("abrir-novo").addEventListener("click", function () {
  modalNovo.hidden = false;
});
document.getElementById("cancelar-novo").addEventListener("click", function () {
  modalNovo.hidden = true;
});

function usarImagem(dataURL) {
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
  img.src = dataURL;
}

inputFoto.addEventListener("change", function () {
  const arquivo = inputFoto.files && inputFoto.files[0];
  fotoNova = "";
  preview.hidden = true;
  if (!arquivo) return;
  const leitor = new FileReader();
  leitor.onload = function () { usarImagem(leitor.result); };
  leitor.readAsDataURL(arquivo);
});

inputArquivo.addEventListener("change", function () {
  const arquivo = inputArquivo.files && inputArquivo.files[0];
  anexoNovo = null;
  arquivoInfo.hidden = true;
  if (!arquivo) return;
  if (arquivo.size > LIMITE_ARQUIVO) {
    alert("Esse arquivo tem " + formatarTamanho(arquivo.size) + " e o limite aqui é 2 MB, porque fica guardado no navegador. Tenta um menor ⭐");
    inputArquivo.value = "";
    return;
  }
  arquivoInfo.textContent = "📎 " + arquivo.name + " (" + formatarTamanho(arquivo.size) + ")";
  arquivoInfo.hidden = false;
  const leitor = new FileReader();
  if (/^image\//.test(arquivo.type)) {
    leitor.onload = function () {
      usarImagem(leitor.result);
      anexoNovo = { nome: arquivo.name, tipo: "image/jpeg", tamanho: arquivo.size, ehCodigo: false, dados: "" };
    };
    leitor.readAsDataURL(arquivo);
  } else if (ehCodigo(arquivo.name, arquivo.type)) {
    leitor.onload = function () {
      const texto = String(leitor.result);
      anexoNovo = {
        nome: arquivo.name, tipo: arquivo.type || "text/plain", tamanho: arquivo.size,
        ehCodigo: true, texto: texto,
        dados: "data:text/plain;charset=utf-8," + encodeURIComponent(texto)
      };
    };
    leitor.readAsText(arquivo);
  } else {
    leitor.onload = function () {
      anexoNovo = { nome: arquivo.name, tipo: arquivo.type || "application/octet-stream", tamanho: arquivo.size, ehCodigo: false, dados: leitor.result };
    };
    leitor.readAsDataURL(arquivo);
  }
});

document.getElementById("publicar-novo").addEventListener("click", function () {
  const autor = document.getElementById("novo-autor").value;
  const legenda = document.getElementById("novo-legenda").value.trim();
  const codigo = document.getElementById("novo-codigo").value;
  let anexo = anexoNovo;
  if (!anexo && codigo.trim()) {
    if (codigo.length > 200 * 1024) {
      alert("Esse código é grande demais pra guardar no navegador (limite de 200 KB colado). Anexa como arquivo ou cola um pedaço menor ⭐");
      return;
    }
    const nomeCodigo = document.getElementById("novo-codigo-nome").value.trim() || "codigo.txt";
    anexo = {
      nome: nomeCodigo, tipo: "text/plain", tamanho: new Blob([codigo]).size,
      ehCodigo: true, texto: codigo,
      dados: "data:text/plain;charset=utf-8," + encodeURIComponent(codigo)
    };
  }
  if (!fotoNova && !legenda && !anexo) {
    alert("Escolhe uma foto, anexa um arquivo, cola um código ou escreve uma legenda primeiro ⭐");
    return;
  }
  estado.postsNovos.unshift({
    id: "novo-" + Date.now(),
    autor: autor,
    foto: fotoNova,
    legenda: legenda,
    anexo: anexo,
    curtidas: 0,
    comentarios: []
  });
  salvar();
  document.getElementById("novo-legenda").value = "";
  document.getElementById("novo-codigo").value = "";
  document.getElementById("novo-codigo-nome").value = "";
  inputFoto.value = "";
  inputArquivo.value = "";
  arquivoInfo.hidden = true;
  anexoNovo = null;
  fotoNova = "";
  preview.hidden = true;
  modalNovo.hidden = true;
  mostrarFeed();
  elBusca.value = "";
  desenharFeed();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------- exportar / importar (compartilhar sem servidor) ---------- */
function baixarArquivo(nome, conteudo, tipo) {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const a = document.createElement("a");
  a.href = url;
  a.download = nome;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
}

document.getElementById("exportar").addEventListener("click", function () {
  const pacote = {
    app: "iza-x-nina",
    versao: 1,
    exportadoEm: new Date().toISOString(),
    estado: estado
  };
  baixarArquivo("iza-x-nina-exportado.json", JSON.stringify(pacote, null, 2), "application/json");
  alert("Arquivo exportado ⭐ Agora manda ele pra outra pessoa e pede pra ela clicar em Importar aqui na página.");
});

function postValido(post) {
  if (!post || typeof post !== "object" || !post.id) return null;
  const limpo = {
    id: String(post.id),
    autor: PERFIS[post.autor] ? post.autor : "iza",
    foto: typeof post.foto === "string" && post.foto.indexOf("data:image/") === 0 ? post.foto : "",
    legenda: typeof post.legenda === "string" ? post.legenda : "",
    curtidas: Number(post.curtidas) || 0,
    comentarios: Array.isArray(post.comentarios) ? post.comentarios.filter(function (c) {
      return c && typeof c.texto === "string";
    }).map(function (c) { return { autor: PERFIS[c.autor] ? c.autor : "visita", texto: c.texto }; }) : []
  };
  if (post.anexo && typeof post.anexo === "object") {
    limpo.anexo = {
      nome: String(post.anexo.nome || "arquivo"),
      tipo: String(post.anexo.tipo || ""),
      tamanho: Number(post.anexo.tamanho) || 0,
      ehCodigo: !!post.anexo.ehCodigo,
      texto: typeof post.anexo.texto === "string" ? post.anexo.texto : undefined,
      dados: typeof post.anexo.dados === "string" && post.anexo.dados.indexOf("data:") === 0 ? post.anexo.dados : ""
    };
  }
  return limpo;
}

function juntarEstado(importado) {
  let postsNovos = 0, comentariosNovos = 0, curtidasNovas = 0;
  const idsExistentes = {};
  estado.postsNovos.forEach(function (p) { idsExistentes[p.id] = true; });
  (importado.postsNovos || []).forEach(function (post) {
    const limpo = postValido(post);
    if (limpo && !idsExistentes[limpo.id]) {
      estado.postsNovos.push(limpo);
      idsExistentes[limpo.id] = true;
      postsNovos++;
    }
  });
  Object.keys(importado.curtidos || {}).forEach(function (id) {
    if (importado.curtidos[id] && !estado.curtidos[id]) {
      estado.curtidos[id] = true;
      curtidasNovas++;
    }
  });
  Object.keys(importado.comentarios || {}).forEach(function (id) {
    if (!estado.comentarios[id]) estado.comentarios[id] = [];
    (importado.comentarios[id] || []).forEach(function (c) {
      if (!c || typeof c.texto !== "string") return;
      const autor = PERFIS[c.autor] ? c.autor : "visita";
      const jaTem = estado.comentarios[id].some(function (x) {
        return x.autor === autor && x.texto === c.texto;
      });
      if (!jaTem) {
        estado.comentarios[id].push({ autor: autor, texto: c.texto });
        comentariosNovos++;
      }
    });
  });
  return { postsNovos: postsNovos, comentariosNovos: comentariosNovos, curtidasNovas: curtidasNovas };
}

document.getElementById("importar").addEventListener("change", function (ev) {
  const arquivo = ev.target.files && ev.target.files[0];
  ev.target.value = "";
  if (!arquivo) return;
  const leitor = new FileReader();
  leitor.onload = function () {
    let pacote;
    try { pacote = JSON.parse(String(leitor.result)); }
    catch (e) { alert("Esse arquivo não é um exportado da Iza x Nina 🎸"); return; }
    const importado = pacote && pacote.app === "iza-x-nina" && pacote.estado ? pacote.estado : null;
    if (!importado) { alert("Esse arquivo não é um exportado da Iza x Nina 🎸"); return; }
    const resultado = juntarEstado(importado);
    salvar();
    desenharFeed();
    alert("Importado! ⭐ Chegaram " + resultado.postsNovos + " post(s), " +
      resultado.comentariosNovos + " comentário(s) e " + resultado.curtidasNovas +
      " curtida(s) novos. Nada do que já tinha foi apagado.");
  };
  leitor.readAsText(arquivo);
});

/* fechar modal clicando fora */
[modalNovo, document.getElementById("modal-story")].forEach(function (modal) {
  modal.addEventListener("click", function (ev) {
    if (ev.target === modal) modal.hidden = true;
  });
});

desenharFeed();
