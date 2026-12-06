# PROJETO

**Descrição**: projeto de frontend para site de notícias.


## REACT E VITE

**React** é uma biblioteca JavaScript para criar interfaces de usuário baseadas em componentes reutilizáveis. Ela facilita a construção de telas complexas e interativas dividindo-as em pequenas peças independentes.

**Vite** é uma ferramenta de build e servidor de desenvolvimento ultrarrápida. Ele serve o seu código durante o desenvolvimento com recarregamento instantâneo (HMR) e empacota o projeto para produção.

**React e Vite** trabalham juntos. O React fornece a estrutura para você programar as telas e componentes, enquanto o Vite fornece o ambiente moderno e veloz para rodar, compilar e empacotar esse código React no navegador.


### Conceitos relevantes

- **DOM (Document Object Model ou Modelo de Documento por Objetos)**: é um modelo de representação de um documento HTML em estrutura em formato de árvore.

- **DOM Virtual**: o React trabalho com uma Virtual DOM, que é uma representação em memória da DOM real, permitindo que o React calcule de maneira eficiente as mudanças necessárias na interface do usuário. Quando o estado de um componente muda, o React cria um novo Virtual Dom e o compara com o anterior. Ele então aplica as mudanças necessárias à DOM real de maneira otimizada. 

- **SPA (Single Page Application ou Aplicação de Página Única)**: é uma aplicação web que carrega uma única página HTML no navegador. Em vez de recarregar a página inteira a cada clique do usuário (como os sites antigos faziam), o JavaScript (via React/Vite) atualiza dinamicamente apenas o conteúdo que mudou na tela, proporcionando uma navegação muito mais rápida e fluida, parecida com um aplicativo nativo de celular.

- **Rest Operator (representado por ...)**: é uma sintaxe do JavaScript moderno que permite agrupar o restante dos elementos de um array ou de um objeto em uma única variável.

- **Hooks**: são funções especiais do React que dão "superpoderes" aos componentes funcionais (simples funções JavaScript), permitindo que eles guardem estado e executem ações sem precisar de classes. Servem para controlar dados que mudam na tela (estado) e executar ações (efeitos colaterais), como buscar dados de uma API. Os dois mais comuns e essenciais são: useState e useEffect.
    - **useState**: cria variável de estado. Ex: guardar se usuário escolheu Dark Mode no Kortex News.
    - **useEffect**: executa código quando algo acontece. Ex: faz o fetch dos dados do IBGE quando a página carrega.

- **Render**: é o processo de desenhar componentes na tela. O React faz isso sempre que o estado ou as propriedades de um componente mudam. 


**Explicação do restaurante**: React (garçon), componentes (cozinheiro), hooks (ferramentas do cozinheiro), propriedades (ingredientes), render (cliente faz pedido - etapa 1 de acionar, pedido entregue à cozinha - etapa 2 de renderizar, prato pronto e cliente servido - etapa 3 de comprometer-se - DOM modificado). 

[**React Router**](https://reactrouter.com/): React Router é um roteador multiestratégia para React. Você pode usá-lo ao máximo como um framework React ou de forma minimalista. Existem três maneiras principais, ou "modos", de usá-lo em seu aplicativo: declarativa, dados e framework.

Permite criar rotas no React. Ex: definir que /home deve exibir o componente Home, que /sobre deve exibir o componente Sobre, que /contato deve exibir o componente Contato, etc. É ela quem faz o site parecer uma SPA, trocando o conteúdo da página sem recarregar a página inteira. 

[**React Hook Form](https://react-hook-form.com/): uma biblioteca de formulários React de alto desempenho, flexível e extensível, com validação fácil de usar.


### Criar projeto

```bash
# criar o projeto usando o Vite
npm create vite@latest

# baixa dependências e cria pasta node_modules (precisa com Vite)
npm i

# instalar roteador multiestratégia para React (React Router)
npm install react-router
npm install react-router@8.5.3

# instalar biblioteca de formulários e validação do React (React Hook Form)
npm install react-hook-form
npm install react-hook-form@7.93.0

# instala resolvedor React Hook Form (precisa para validação de formulários. Pode usar junto com Zod, Yup, Joi, Vest e Ajv)
npm install @hookform/resolvers

# instala biblioteca de validação (Zod)
npm install zod
```


## Comandos úteis

```bash
# atualizar versão do node.js (use LTS)
nvm install versao-desejada
nvm install 26.14.0

# atualizar globalmente (-g) a versão do npm 
npm install -g npm@latest

# atualizar a versão do nvm (ver qual a mais nova versão aqui: https://www.nvmnode.com/pt/guide/download.html)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash

# lê o arquivo de configuração do projeto (package.json) e baixa todas as dependências e bibliotecas (cria pasta node_modules)
npm install
npm i

# inicia o servidor de desenvolvimento (abre o site no navegador)
npm run dev
```


## Padrões de nomenclatura

1. camelCase
2. PascalCase
3. snake_case
4. kebab-case


## Referência

1. [React Router](https://reactrouter.com/home);
2. [React Hook Form](https://react-hook-form.com/);
3. []()
4. []()
5. []()
