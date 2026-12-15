# Lumina Studio

Landing page institucional de uma agência criativa fictícia, desenvolvida como projeto demonstrativo de portfólio.

O projeto tem como objetivo demonstrar boas práticas de desenvolvimento frontend, construção de interfaces responsivas, acessibilidade e organização de código.

## Tecnologias

- React 19
- TypeScript 6
- Vite 8
- ESLint
- React Hooks ESLint Plugin

## Requisitos

- Node.js compatível com Vite 8
- npm

## Instalação

Clone o repositório e acesse a pasta do projeto:

```bash
git clone git@github-dscustomizadas:dscustomizadas/lumina-studio.git
cd lumina-studio
```

Instale as dependências:

```bash
npm install
```

## Desenvolvimento

Inicie o servidor local:

```bash
npm run dev
```

Por padrão, a aplicação estará disponível em:

http://localhost:5173/

## Verificações

Execute o ESLint:

```bash
npm run lint
```

Gere a versão de produção:

```bash
npm run build
```

Visualize a versão compilada:

```bash
npm run preview
```

## Estrutura inicial

```text
lumina-studio/
├── public/
├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## Qualidade e padrões

- TypeScript com `strict: true`.
- Análise estática com ESLint.
- Separação entre componentes, estilos e inicialização da aplicação.
- Build de produção com verificação de tipos.
- Dependências mantidas no mínimo necessário.

## Escopo

Projeto demonstrativo frontend, sem backend, APIs próprias ou banco de dados.

Os dados e conteúdos utilizados na aplicação são fictícios.

## Status

Em desenvolvimento.