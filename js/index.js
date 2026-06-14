import { API_URL, FALLBACK_POSTER } from "./config.js";

const listaFilmes = document.querySelector("#lista-filmes");
const estadoVazio = document.querySelector("#estado-vazio");
const status = document.querySelector("#status");
const contador = document.querySelector("#contador");
const template = document.querySelector("#filme-template");
const botaoRecarregar = document.querySelector("#recarregar");

async function carregarFilmes() {
  status.textContent = "Carregando dados...";
  status.className = "status";

  try {
    const resposta = await fetch(API_URL);

    if (!resposta.ok) {
      throw new Error("Nao foi possivel carregar os filmes.");
    }

    const filmes = await resposta.json();
    renderizarFilmes(filmes);
    status.textContent = "Lista atualizada com sucesso.";
    status.className = "status status--success";
  } catch (erro) {
    listaFilmes.innerHTML = "";
    contador.textContent = "0 filmes";
    estadoVazio.classList.add("hidden");
    status.textContent = erro.message;
    status.className = "status status--error";
  }
}

function renderizarFilmes(filmes) {
  listaFilmes.innerHTML = "";
  contador.textContent = `${filmes.length} filme${filmes.length === 1 ? "" : "s"}`;

  if (filmes.length === 0) {
    estadoVazio.classList.remove("hidden");
    return;
  }

  estadoVazio.classList.add("hidden");

  filmes.forEach((filme) => {
    const card = template.content.firstElementChild.cloneNode(true);

    card.querySelector(".film-card__poster").src = filme.poster || FALLBACK_POSTER;
    card.querySelector(".film-card__poster").alt = `Poster do filme ${filme.titulo}`;
    card.querySelector(".film-card__genre").textContent = filme.genero || "Sem genero";
    card.querySelector(".film-card__title").textContent = filme.titulo;
    card.querySelector(".film-card__score").textContent = formatarNota(filme.nota);
    card.querySelector('[data-field="diretor"]').textContent = filme.diretor;
    card.querySelector('[data-field="ano"]').textContent = filme.ano;
    card.querySelector(".film-card__synopsis").textContent =
      filme.sinopse || "Sem sinopse cadastrada.";

    const linkEditar = card.querySelector('[data-action="editar"]');
    linkEditar.href = `cadastro_filmes.html?id=${filme.id}`;

    const botaoExcluir = card.querySelector('[data-action="excluir"]');
    botaoExcluir.addEventListener("click", () => excluirFilme(filme.id, filme.titulo));

    listaFilmes.appendChild(card);
  });
}

function formatarNota(nota) {
  if (nota === "" || nota === null || nota === undefined) {
    return "Sem nota";
  }

  return `${Number(nota).toFixed(1)}/10`;
}

async function excluirFilme(id, titulo) {
  const confirmar = window.confirm(`Deseja excluir o filme "${titulo}"?`);

  if (!confirmar) {
    return;
  }

  status.textContent = "Excluindo filme...";
  status.className = "status";

  try {
    const resposta = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    if (!resposta.ok) {
      throw new Error("Nao foi possivel excluir o filme.");
    }

    await carregarFilmes();
  } catch (erro) {
    status.textContent = erro.message;
    status.className = "status status--error";
  }
}

botaoRecarregar.addEventListener("click", carregarFilmes);

carregarFilmes();
