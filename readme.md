# Project App Flow

Este projeto é uma API Node.js desenvolvida em TypeScript para gerenciamento e consulta de episódios de podcasts, reproduzida durante um bootcamp da DIO., sob orientação do instrutor Felipão. A aplicação possui endpoints para listar todos os episódios e filtrar episódios por nome, utilizando uma arquitetura modular baseada em serviços, controllers e repositórios.

## Funcionalidades
- **Listar episódios:** Endpoint para retornar todos os episódios disponíveis.
- **Filtrar episódios:** Endpoint para buscar episódios por nome do podcast.

## Como Executar

1. Instale as dependências:
    ```sh
    npm install
    ```
2. Inicie o servidor em modo desenvolvimento:
    ```sh
    npm run start:dev
    ```
    Ou, para modo watch (auto-reload):
    ```sh
    npm run start:watch
    ```

## Scripts Disponíveis
- `start:dev`: Inicia o servidor em modo desenvolvimento.
- `start:watch`: Inicia o servidor com recarregamento automático.
- `dist`: Gera a build do projeto.
- `start:dist`: Executa a build gerada.

## Endpoints da API

### Listar todos os episódios
**GET** `/api/list`

**Resposta de sucesso:**
```json
[
   {
      "podcastName": "teste1",
      "episode": "DANIEL LOPEZ - Flow #449",
      "videoId": "pThrdd0jyEA",
      "cover": "https://i.ytimg.com/vi/pThrdd0jyEA/maxresdefault.jpg",
      "link": "https://www.youtube.com/watch?v=pThrdd0jyEA",
      "categories": ["saúde", "esporte", "bodybuilder"]
   },
   // ...outros episódios
]
```

### Filtrar episódios por nome do podcast
**GET** `/api/episode?p=flow`

**Resposta de sucesso:**
```json
[
   {
      "podcastName": "flow",
      "episode": "DANIEL LOPEZ - Flow #449",
      "videoId": "pThrdd0jyEA",
      "cover": "https://i.ytimg.com/vi/pThrdd0jyEA/maxresdefault.jpg",
      "link": "https://www.youtube.com/watch?v=pThrdd0jyEA",
      "categories": ["saúde", "esporte", "bodybuilder"]
   },
   // ...outros episódios do podcast "flow"
]
```

**Códigos de status possíveis:**
- 200 OK: Sucesso na requisição e dados encontrados
- 204 No Content: Requisição bem-sucedida, mas sem dados para retornar

## Requisitos
- Node.js
- npm

---
Projeto para fins educacionais na DIO.
