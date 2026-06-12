# AdManager · Gestão de Campanhas de Marketing

Aplicação **ReactJS** para cadastro, listagem, edição e exclusão de campanhas de
tráfego pago, consumindo uma **API REST** simulada com
[json-server](https://github.com/typicode/json-server).

O sistema é usado por uma agência para controlar as campanhas de seus clientes,
acompanhando orçamento, gasto, leads gerados e o custo por lead (CPL).

## Funcionalidades

- **Dashboard** com indicadores: total de campanhas, ativas, pausadas e
  orçamento total, além de uma faixa de performance (total investido, leads
  gerados, CPL geral) e distribuições por plataforma e por cliente.
- **Cadastro** de campanha com validação dos campos.
- **Listagem** de todas as campanhas em tabela.
- **Edição** de campanha (via PUT).
- **Exclusão** de campanha (via DELETE).
- **Pausar / ativar** campanha direto na listagem.
- **Busca por cliente** (campo de texto, em tempo real) e **filtro por status**
  (na API, via query param).
- **CPL (Custo Por Lead)** calculado automaticamente: `Valor Gasto / Leads
  Gerados`. Quando não há leads, exibe `-`.

## Tecnologias

- React 18 + Vite
- React Router (navegação entre páginas)
- Axios (consumo da API REST)
- json-server (API REST mock a partir do arquivo `db.json`)
- lucide-react (ícones)

## Como rodar

Pré-requisito: Node.js 18+ instalado.

```bash
# 1. Instalar as dependências
npm install

# 2. Subir a API mock + o front ao mesmo tempo
npm start
```

O comando `npm start` sobe:

- a **API REST** em `http://localhost:3001` (json-server lendo o `db.json`);
- o **front-end** em `http://localhost:5173` (Vite, abre o navegador sozinho).

### Rodando separadamente (em dois terminais)

```bash
npm run api    # API REST mock  -> http://localhost:3001
npm run dev    # Front-end      -> http://localhost:5173
```

---

## Descrição da API

A API é fornecida pelo **json-server**, que cria automaticamente uma API REST a
partir do arquivo `db.json`. O recurso exposto é `campanhas`.

- **Base URL:** `http://localhost:3001`
- **Formato:** JSON
- **Recurso:** `/campanhas`

### Modelo de dados

Cada campanha possui os seguintes campos:

| Campo             | Tipo    | Descrição                                              |
| ----------------- | ------- | ------------------------------------------------------ |
| `id`              | number  | Identificador único (gerado automaticamente)           |
| `nome`            | string  | Nome da campanha                                       |
| `cliente`         | string  | Cliente dono da campanha                               |
| `plataforma`      | string  | Meta Ads, Google Ads, LinkedIn Ads ou TikTok Ads       |
| `orcamentoDiario` | number  | Orçamento diário em reais                              |
| `dataInicio`      | string  | Data de início no formato `AAAA-MM-DD`                 |
| `status`          | string  | `ativa`, `pausada` ou `encerrada`                      |
| `valorGasto`      | number  | Total já investido na campanha (R$)                    |
| `leadsGerados`    | number  | Quantidade de leads gerados                            |

Exemplo de objeto:

```json
{
  "id": 1,
  "nome": "Verão em Forma 2026",
  "cliente": "Rebellion Academia",
  "plataforma": "Meta Ads",
  "orcamentoDiario": 120,
  "dataInicio": "2026-01-05",
  "status": "ativa",
  "valorGasto": 3240,
  "leadsGerados": 142
}
```

> O **CPL** não é armazenado: é calculado no front-end (`valorGasto / leadsGerados`).

### Endpoints

| Método | Rota                      | Descrição                          |
| ------ | ------------------------- | ---------------------------------- |
| GET    | `/campanhas`              | Lista todas as campanhas           |
| GET    | `/campanhas?status=ativa` | Lista filtrando por status         |
| GET    | `/campanhas/:id`          | Retorna uma campanha               |
| POST   | `/campanhas`              | Cria uma nova campanha             |
| PUT    | `/campanhas/:id`          | Atualiza uma campanha por completo |
| DELETE | `/campanhas/:id`          | Remove uma campanha                |

### Exemplos

**Listar filtrando por status (GET)**

```http
GET http://localhost:3001/campanhas?status=ativa
```

**Criar (POST)** — corpo da requisição:

```json
{
  "nome": "Aula Experimental - Pilates",
  "cliente": "Studio Vida Pilates",
  "plataforma": "Meta Ads",
  "orcamentoDiario": 80,
  "dataInicio": "2026-02-10",
  "status": "ativa",
  "valorGasto": 0,
  "leadsGerados": 0
}
```

Resposta `201 Created`: o mesmo objeto, agora com um `id` gerado.

**Editar (PUT)**

```http
PUT http://localhost:3001/campanhas/1
```

Envia o objeto completo da campanha (mesmos campos do POST); o `id` é mantido
pela URL. Retorna `200 OK` com o objeto atualizado.

**Excluir (DELETE)**

```http
DELETE http://localhost:3001/campanhas/1
```

Retorna `200 OK`.

> Observação: o json-server grava as alterações no próprio `db.json`. Para
> restaurar a base de exemplo, basta reverter esse arquivo.

---

## Estrutura do projeto

```
admanager/
├── db.json                  # base de dados da API mock
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx             # ponto de entrada (BrowserRouter)
    ├── App.jsx              # layout + rotas
    ├── styles.css           # estilos da aplicação
    ├── services/
    │   └── api.js           # axios + funções da API REST (GET/POST/PUT/DELETE)
    ├── utils/
    │   └── format.js        # formatação de moeda/data, CPL e constantes
    ├── components/
    │   ├── Sidebar.jsx
    │   ├── PageHeader.jsx
    │   ├── StatCard.jsx
    │   ├── StatusBadge.jsx
    │   ├── CampanhaForm.jsx # formulário reutilizado no cadastro e na edição
    │   ├── FilterBar.jsx    # busca por cliente + filtro por status
    │   └── Estados.jsx      # carregando / erro / vazio
    └── pages/
        ├── Dashboard.jsx
        ├── Listagem.jsx
        ├── Cadastro.jsx
        └── Editar.jsx
```

## Rotas da aplicação

| Rota           | Página         |
| -------------- | -------------- |
| `/`            | Dashboard      |
| `/campanhas`   | Listagem       |
| `/nova`        | Cadastro       |
| `/editar/:id`  | Edição         |
