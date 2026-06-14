# CRUD de Filmes com JSON Server

Projeto desenvolvido para a atividade Lista 16 da disciplina de Desenvolvimento Web. A aplicacao implementa um CRUD completo da entidade `filmes` com HTML, CSS, JavaScript puro e JSON Server.

## Dados do aluno
- **Nome:** Pedro Neres
- **Curso:** Engenharia da Computacao
- **Instituicao:** PUC Minas

## Funcionalidades
- Listagem de filmes via `GET /filmes`
- Cadastro de novos filmes via `POST /filmes`
- Edicao de registros via `GET /filmes/:id` e `PUT /filmes/:id`
- Exclusao de filmes via `DELETE /filmes/:id`
- Validacao basica de formulario no front-end
- Atualizacao dinamica da interface com `fetch`

## Estrutura do projeto
```text
lista16/
|-- cadastro_filmes.html
|-- db.json
|-- index.html
|-- js/
|   |-- config.js
|   |-- form.js
|   `-- index.js
|-- styles.css
|-- package.json
`-- README.md
```

## Modelo de dados
```json
{
  "filmes": [
    {
      "id": "1",
      "titulo": "Interestelar",
      "diretor": "Christopher Nolan",
      "ano": 2014,
      "genero": "Ficcao cientifica",
      "nota": 8.7,
      "sinopse": "Uma equipe viaja pelo espaco em busca de um novo lar para a humanidade.",
      "poster": "https://exemplo.com/poster.jpg"
    }
  ]
}
```

## Como executar
1. Instale as dependencias:
   ```bash
   npm install
   ```
2. Inicie o JSON Server com os arquivos estaticos:
   ```bash
   npm start
   ```
3. Abra no navegador:
   ```text
   http://localhost:3000
   ```

## Rotas da API
- `GET /filmes`
- `GET /filmes/:id`
- `POST /filmes`
- `PUT /filmes/:id`
- `DELETE /filmes/:id`

## Evidencias solicitadas
Adicione os prints abaixo antes da entrega final:

### Testes da API
- Print do `GET /filmes`
- Print do `POST /filmes`
- Print do `PUT /filmes/:id`
- Print do `DELETE /filmes/:id`

### Front-end
- Print da tela inicial com os filmes cadastrados
- Print da tela `cadastro_filmes.html` com formulario preenchido
- Print da aba **Network** mostrando pelo menos uma requisicao `GET` e uma `POST`

## Sugestao de commits e tags
- `chore: monta ambiente inicial com json server`
- Tag `v1.0` com mensagem `chore: Testes da API para a estrutura filmes`
- `feat: implementa crud de filmes com fetch`
- Tag `v2.0` com mensagem `feat: dinamica de CRUD para filmes com JSONServer`
- `docs: atualiza readme e evidencias da entrega`
- Tag `v3.0` com mensagem `docs: Alteracoes do README.md`
