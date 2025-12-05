# ZYX Logística - Sistema de Gestão

Sistema web de gestão logística desenvolvido em **React**. Permite gerenciar entradas de mercadorias (**Inbound**), inventário, expedição (**Outbound**) e gerar relatórios detalhados em Excel.

---

## 📦 Funcionalidades

### 1. Inbound

- Registro de mercadorias recebidas.
- Controle do status das entregas.
- Registro da data de entrada.

### 2. Inventário

- Visualização completa de todos os itens em estoque.
- Controle de quantidade e responsável.
- Registro da data de entrada dos itens.

### 3. Outbound / Expedição

- Separação de pedidos por usuário.
- Finalização de pedidos com registro automático de data e hora.
- Remoção de registros.
- Visualização detalhada do status de cada pedido.

### 4. Relatórios

- Exportação de Excel com três abas: **Inbound**, **Inventário** e **Expedição**.
- Cada registro mantém informações completas, incluindo data e hora de finalização.
- Geração rápida e direta para download.

---

## 🎨 Interface

- Layout moderno e responsivo.
- Header fixo com logo da empresa.
- Navegação intuitiva entre módulos.
- Tabelas interativas com efeitos de hover e cores destacadas.
- Botões estilizados com efeitos de transição.

---

## ⚡ Tecnologias Utilizadas

- **React**: Interface web moderna.
- **Axios**: Comunicação com APIs.
- **React Router**: Navegação entre páginas.
- **SCSS**: Estilização modular e responsiva.
- **XLSX & FileSaver**: Exportação de relatórios em Excel.
- **Node.js / JSON Server**: Backend simulado para testes.

---

## 🛠 Instalação

### Pré-requisitos

- Node.js >= 18
- npm ou yarn

### Passos

1. Clonar o repositório:

```bash
git clone https://github.com/JhowJhowr/ZYX-Logistica.git
cd zyx-logistica
```

2. Instalar dependências:

```bash
npm install
# ou
yarn install
```

3. Iniciar o servidor de desenvolvimento:

```bash
npx json-server --watch db.json --port 3001
```

---

## 🔗 Endpoints da API

| Endpoint          | Método | Descrição                                              |
| ----------------- | ------ | ------------------------------------------------------ |
| `/inbound`        | GET    | Lista todos os registros de inbound                    |
| `/inbound/:id`    | GET    | Retorna um registro específico de inbound pelo `id`    |
| `/inbound`        | POST   | Cria um novo registro de inbound                       |
| `/inbound/:id`    | PUT    | Atualiza totalmente um registro de inbound             |
| `/inbound/:id`    | PATCH  | Atualiza parcialmente um registro de inbound           |
| `/inbound/:id`    | DELETE | Remove um registro de inbound                          |
| `/inventario`     | GET    | Lista todos os registros de inventário                 |
| `/inventario/:id` | GET    | Retorna um registro específico de inventário pelo `id` |
| `/inventario`     | POST   | Cria um novo registro de inventário                    |
| `/inventario/:id` | PUT    | Atualiza totalmente um registro de inventário          |
| `/inventario/:id` | PATCH  | Atualiza parcialmente um registro de inventário        |
| `/inventario/:id` | DELETE | Remove um registro de inventário                       |
| `/expedicao`      | GET    | Lista todos os registros de expedição                  |
| `/expedicao/:id`  | GET    | Retorna um registro específico de expedição pelo `id`  |
| `/expedicao`      | POST   | Cria um novo registro de expedição                     |
| `/expedicao/:id`  | PUT    | Atualiza totalmente um registro de expedição           |
| `/expedicao/:id`  | PATCH  | Atualiza parcialmente um registro de expedição         |
| `/expedicao/:id`  | DELETE | Remove um registro de expedição                        |

**Observação:** Para testes com dados, é possível utilizar um backend simulado via **JSON Server**.

---

## 🖋 Autor

**Jhonatan Rodrigues Faria** – Developer © 2025
