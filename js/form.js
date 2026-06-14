import { API_URL } from "./config.js";

const formulario = document.querySelector("#filme-form");
const mensagem = document.querySelector("#mensagem-form");
const tituloPagina = document.querySelector("#form-title");
const descricaoPagina = document.querySelector("#form-description");
const botaoSalvar = document.querySelector("#salvar");
const parametros = new URLSearchParams(window.location.search);
const filmeId = parametros.get("id");

const campos = {
  titulo: document.querySelector("#titulo"),
  diretor: document.querySelector("#diretor"),
  ano: document.querySelector("#ano"),
  genero: document.querySelector("#genero"),
  nota: document.querySelector("#nota"),
  sinopse: document.querySelector("#sinopse"),
  poster: document.querySelector("#poster")
};

function definirMensagem(texto, tipo = "") {
  mensagem.textContent = texto;
  mensagem.className = tipo ? `status status--${tipo}` : "status";
}

function validarFormulario() {
  const titulo = campos.titulo.value.trim();
  const diretor = campos.diretor.value.trim();
  const ano = Number(campos.ano.value);
  const genero = campos.genero.value.trim();
  const notaPreenchida = campos.nota.value !== "";
  const nota = Number(campos.nota.value);
  const poster = campos.poster.value.trim();

  if (!titulo || !diretor || !campos.ano.value || !genero) {
    return "Preencha todos os campos obrigatorios.";
  }

  if (!Number.isInteger(ano) || ano < 1888 || ano > 2100) {
    return "Informe um ano valido entre 1888 e 2100.";
  }

  if (notaPreenchida && (Number.isNaN(nota) || nota < 0 || nota > 10)) {
    return "A nota deve estar entre 0 e 10.";
  }

  if (poster && !campos.poster.checkValidity()) {
    return "Informe uma URL valida para o poster.";
  }

  return "";
}

function serializarFilme() {
  return {
    titulo: campos.titulo.value.trim(),
    diretor: campos.diretor.value.trim(),
    ano: Number(campos.ano.value),
    genero: campos.genero.value.trim(),
    nota: campos.nota.value === "" ? null : Number(campos.nota.value),
    sinopse: campos.sinopse.value.trim(),
    poster: campos.poster.value.trim()
  };
}

async function carregarFilmeParaEdicao() {
  if (!filmeId) {
    return;
  }

  tituloPagina.textContent = "Editar filme";
  descricaoPagina.textContent =
    "Atualize os campos abaixo. O envio do formulario fara um PUT para a API.";
  botaoSalvar.textContent = "Salvar alteracoes";
  definirMensagem("Carregando dados do filme...");

  try {
    const resposta = await fetch(`${API_URL}/${filmeId}`);

    if (!resposta.ok) {
      throw new Error("Nao foi possivel carregar o filme solicitado.");
    }

    const filme = await resposta.json();

    campos.titulo.value = filme.titulo || "";
    campos.diretor.value = filme.diretor || "";
    campos.ano.value = filme.ano || "";
    campos.genero.value = filme.genero || "";
    campos.nota.value = filme.nota ?? "";
    campos.sinopse.value = filme.sinopse || "";
    campos.poster.value = filme.poster || "";

    definirMensagem("Filme carregado. Edite e salve as alteracoes.", "success");
  } catch (erro) {
    definirMensagem(erro.message, "error");
  }
}

async function salvarFilme(evento) {
  evento.preventDefault();

  const erroValidacao = validarFormulario();

  if (erroValidacao) {
    definirMensagem(erroValidacao, "error");
    return;
  }

  const filme = serializarFilme();
  const editando = Boolean(filmeId);
  const url = editando ? `${API_URL}/${filmeId}` : API_URL;
  const metodo = editando ? "PUT" : "POST";

  definirMensagem(editando ? "Salvando alteracoes..." : "Cadastrando filme...");
  botaoSalvar.disabled = true;

  try {
    const resposta = await fetch(url, {
      method: metodo,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(filme)
    });

    if (!resposta.ok) {
      throw new Error("Nao foi possivel salvar o filme.");
    }

    definirMensagem(
      editando ? "Filme atualizado com sucesso. Redirecionando..." : "Filme cadastrado com sucesso. Redirecionando...",
      "success"
    );

    window.setTimeout(() => {
      window.location.href = "index.html";
    }, 900);
  } catch (erro) {
    definirMensagem(erro.message, "error");
  } finally {
    botaoSalvar.disabled = false;
  }
}

formulario.addEventListener("submit", salvarFilme);
formulario.addEventListener("reset", () => definirMensagem(""));

carregarFilmeParaEdicao();
