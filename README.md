ZYX Logística - Sistema de Gestão

Sistema web de gestão logística desenvolvido em React. Permite gerenciar entradas de mercadorias (Inbound), inventário, expedição (Outbound) e gerar relatórios detalhados em Excel.

📦 Funcionalidades

1. Inbound

Registro de mercadorias recebidas.

Controle do status das entregas.

Registro da data de entrada.

2. Inventário

Visualização de todos os itens em estoque.

Controle de quantidade e responsável.

Registro da data de entrada dos itens.

3. Outbound / Expedição

Separação de pedidos por usuário.

Finalização de pedidos com registro automático de data e hora.

Remoção de registros.

Visualização detalhada do status de cada pedido.

4. Relatórios

Exportação de Excel com três abas: Inbound, Inventário e Expedição.

Cada registro mantém informações completas, incluindo data e hora de finalização.

Arquivo gerado de forma rápida e direta para download.

🎨 Interface

Layout moderno e responsivo.

Header fixo com logo da empresa.

Navegação intuitiva entre módulos.

Tabelas interativas com efeitos de hover e cores destacadas.

Botões estilizados com efeitos de transição.

⚡ Tecnologias Utilizadas

React: Interface web moderna.

Axios: Comunicação com APIs.

React Router: Navegação entre páginas.

SCSS: Estilização modular e responsiva.

XLSX & FileSaver: Exportação de relatórios em Excel.

Node.js / JSON Server: Backend simulado para testes.

🛠 Instalação
Pré-requisitos

Node.js >= 18

npm ou yarn

Passos

Clonar o repositório:

git clone https://github.com/seu-usuario/zyx-logistica.git
cd zyx-logistica

Instalar dependências:

npm install

# ou

yarn install

Iniciar o servidor de desenvolvimento:

npm start

# ou

yarn start

Abrir no navegador:

http://localhost:3000

Observação: Para testes com dados, pode-se utilizar um backend simulado via JSON Server.

Devoleper © Jhonatan Rodrigues Faria
