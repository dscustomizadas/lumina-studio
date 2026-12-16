# Lumina Studio

Landing page institucional de uma agência criativa fictícia, desenvolvida como projeto demonstrativo de portfólio.

O projeto tem como objetivo demonstrar boas práticas de desenvolvimento frontend, construção de interfaces responsivas, acessibilidade e organização de código.

## Tecnologias

- React 19
- TypeScript 6
- Vite 8
- Tailwind CSS 4 — estilização utilitária.
- @tailwindcss/vite — integração do Tailwind CSS com Vite.
- React Router DOM 7 — gerenciamento de rotas e navegação.
- Lucide React — biblioteca de ícones.
- Framer Motion — animações declarativas.
- ESLint 10
- React Hooks ESLint Plugin

## Requisitos

- Node.js 20.19.0 ou superior na série 20, ou 22.12.0 ou superior.
- npm.
- Git.

A versão do Node.js deve respeitar os requisitos de compatibilidade do Vite 8.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/dscustomizadas/lumina-studio.git
```

Acesse a pasta do projeto:

```bash
cd lumina-studio
```

Instale as dependências:

```bash
npm ci
```

O comando `npm ci` utiliza o `package-lock.json` para instalar as dependências de maneira reproduzível.

## Desenvolvimento

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Por padrão, a aplicação estará disponível em:

http://localhost:5173/

## Verificações e build

### Lint

Execute a análise estática do código:

```bash
npm run lint
```

### Build

Gere a versão de produção:

```bash
npm run build
```

O processo executa a verificação de tipos do TypeScript e, em seguida, gera os arquivos de produção.

Os arquivos compilados são disponibilizados no diretório `dist/`.

### Preview

Após gerar o build, visualize a versão compilada:

```bash
npm run preview
```

## Versionamento e fluxo Git

O projeto utiliza um fluxo Git baseado em três níveis de integração:

- `main`: branch principal, destinada às versões estáveis.
- `development`: branch de integração das funcionalidades.
- Branches de Issues: branches temporárias utilizadas no desenvolvimento de tarefas específicas.

### Convenção de branches

As branches de trabalho devem seguir o padrão:

```text
nome-do-projeto/nome-da-issue
```

Exemplo:

```text
fundacao-tecnica/dia-51
```

Os nomes devem utilizar letras minúsculas e kebab-case.

### Fluxo de desenvolvimento

1. Atualizar a branch `development`.
2. Criar uma branch da Issue a partir de `development`.
3. Implementar e validar as alterações.
4. Publicar a branch no repositório remoto.
5. Abrir um Pull Request da branch da Issue para `development`.
6. Realizar a revisão e integrar as alterações.
7. Excluir a branch da Issue após a integração.
8. Quando houver uma entrega estável, abrir um Pull Request de `development` para `main`.

Branches de Issues não devem ser mantidas após a integração, evitando o acúmulo de branches sem utilização.

### Padrão de commits

As mensagens de commit devem utilizar prefixos que identifiquem a natureza da alteração:

| Prefixo | Finalidade |
| --- | --- |
| `feat` | Implementação de novas funcionalidades. |
| `fix` | Correção de erros. |
| `style` | Alterações de formatação ou estilo sem mudança de comportamento. |
| `refactor` | Reestruturação interna sem alteração funcional. |
| `docs` | Alterações na documentação. |

Exemplos:

```text
feat: adicionar seção de serviços
fix: corrigir comportamento do menu mobile
style: ajustar espaçamento dos componentes
refactor: reorganizar componentes da página inicial
docs: atualizar instruções de instalação
```

Os commits devem ser objetivos e descrever claramente a alteração realizada.

## Estrutura do projeto

```text
lumina-studio/
├── docs/
│   └── architecture.md
├── public/
├── src/
│   ├── app/
│   │   └── App.tsx
│   ├── assets/
│   ├── routes/
│   │   ├── HomePage.tsx
│   │   └── ValidationPage.tsx
│   ├── styles/
│   │   ├── app.css
│   │   └── global.css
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

## Arquitetura frontend

A aplicação utiliza uma organização modular com separação entre inicialização, composição da aplicação, páginas e estilos.

As funcionalidades futuras devem ser organizadas por domínio, evitando camadas, diretórios e abstrações sem necessidade comprovada.

A documentação técnica do projeto está dividida em:

- [Documentação de Arquitetura Frontend](docs/architecture.md) — responsabilidades dos diretórios, convenções de nomenclatura, organização por funcionalidade e diretrizes arquiteturais.
- [Controle de Versão e Processo de Releases](docs/versionamento.md) — fluxo de branches, commits, Pull Requests, gerenciamento de dependências com npm, versionamento semântico e publicação de releases.

## Qualidade e padrões técnicos

- TypeScript configurado com `strict: true`.
- Análise estática de código utilizando ESLint.
- Separação entre componentes, estilos e inicialização da aplicação.
- Build de produção com verificação de tipos.
- Dependências mantidas no mínimo necessário.
- Arquivo `package-lock.json` versionado para garantir consistência na instalação.
- Arquivo `.gitignore` configurado para excluir dependências instaladas, artefatos de build, caches, arquivos de ambiente e outros arquivos gerados localmente.

## Bibliotecas compartilhadas

### React Router DOM

Utilizar o React Router para gerenciamento das rotas e navegação da aplicação.

- `BrowserRouter`: disponibiliza o contexto de navegação.
- `Routes` e `Route`: definem as rotas da aplicação.
- `Link`: realiza navegação entre rotas sem recarregar a página.

As rotas devem ser declaradas conforme a necessidade da aplicação, evitando estruturas antecipadas sem casos de uso concretos.

### Lucide React

Utilizar Lucide React para disponibilizar ícones nos componentes.

Os ícones devem ser importados diretamente dos módulos da biblioteca:

```tsx
import { ArrowRight } from 'lucide-react'
```

Priorizar a importação apenas dos ícones utilizados.

### Framer Motion

Utilizar Framer Motion para animações declarativas em componentes React.

A biblioteca disponibiliza componentes como `motion.div` e propriedades como `initial`, `animate` e `transition`.

As animações devem ser aplicadas conforme a necessidade de interface, considerando desempenho e acessibilidade.

### Tailwind CSS

Utilizar Tailwind CSS para estilização dos componentes por meio de classes utilitárias.

A integração com Vite é realizada pelo plugin oficial `@tailwindcss/vite`.

- O processamento dos estilos é iniciado por meio de `@import "tailwindcss";` no arquivo `src/styles/global.css`.
- As classes utilitárias devem ser aplicadas diretamente nos elementos dos componentes.
- O CSS global deve permanecer restrito a regras fundamentais de inicialização e normalização.
- Não definir paletas, tipografias ou identidades visuais compartilhadas nesta fundação.
- Não criar configurações ou abstrações adicionais sem necessidade comprovada.

### Diretrizes gerais

- Utilizar as bibliotecas diretamente nos componentes.
- Não criar wrappers ou abstrações genéricas sem necessidade comprovada.
- Evitar dependências adicionais quando as bibliotecas existentes atenderem ao requisito.
- Avaliar a necessidade de cada biblioteca antes de ampliar seu uso.

## Arquitetura e limites do projeto

O Lumina Studio é uma aplicação exclusivamente frontend nesta versão.

Estão fora do escopo arquitetural atual:

- Backend próprio.
- APIs próprias.
- Banco de dados.
- Persistência de dados em servidor.
- Serviços próprios de autenticação e processamento que dependam de backend.

Os dados e conteúdos utilizados na aplicação são fictícios e destinados à demonstração da interface.

Eventuais integrações futuras deverão ser avaliadas e documentadas antes de sua implementação.

## Escopo de infraestrutura

Esta fundação contempla o ambiente de desenvolvimento, versionamento e qualidade do código.

A configuração de deploy e publicação em produção não faz parte deste escopo.

## Status

Em desenvolvimento.