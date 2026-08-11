Mesa Cor — Site Oficial (React + Vite + Tailwind CSS)

Este projeto é a aplicação web oficial da marca gastronômica Mesa Cor, convertida para um ambiente profissional modular com React, Vite e Tailwind CSS.

Requisitos

Node.js (versão 18 ou superior recomendada)

Gerenciador de pacotes npm

Como Executar no VS Code

Abra o terminal na pasta raiz do projeto (mesa-cor/).

Instale as dependências:

npm install


Crie o seu arquivo de variáveis de ambiente com base no exemplo:

cp .env.example .env


(Abra o arquivo .env e configure o número do WhatsApp e o Instagram da marca se necessário).

Inicie o servidor de desenvolvimento:

npm run dev


Acesse o link exibido no terminal (geralmente http://localhost:5173).

Comandos Disponíveis

npm run dev — Inicia o servidor de desenvolvimento Vite.

npm run build — Compila a aplicação otimizada para produção na pasta dist/.

npm run preview — Pré-visualiza o build de produção localmente.

Imagens

As imagens atuais utilizam referências externas de alta qualidade otimizadas. Para utilizar imagens próprias da marca no VS Code, coloque-as na pasta public/images/ e atualize os caminhos em src/data/pro