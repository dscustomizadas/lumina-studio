# Lumina Studio

Landing page institucional do Lumina Studio, um estúdio criativo independente fictício. O projeto é uma demonstração de interface e de práticas frontend; seu conteúdo não representa clientes, resultados comerciais ou depoimentos reais.

Versão consolidada: **0.2.0**.

## Identidade visual

A interface usa uma direção editorial contemporânea com carvão (`#191919`), marfim (`#F5F1E9`), coral (`#FF5B4D`), azul ultramar (`#4B55D9`) e lima suave (`#D7E879`). Space Grotesk é usada nos títulos e DM Sans nos textos e elementos de interface.

## Tecnologias

- React 19 e TypeScript 6 com configuração strict.
- Vite 8 para desenvolvimento e build.
- Tailwind CSS 4 com o plugin `@tailwindcss/vite`.
- React Router DOM 7 para rotas.
- Framer Motion para animações e revelação de conteúdo durante a rolagem.
- Lucide React para ícones.
- ESLint 10 e React Hooks ESLint Plugin para análise estática.

## O que está implementado

A página inicial (`/`) contém:

- Header responsivo com navegação por âncoras e menu mobile.
- Hero com proposta de valor e links para contato e portfólio.
- Seções Sobre e Serviços, com quatro serviços demonstrativos.
- Portfólio com três projetos conceituais fictícios e prévias gráficas em CSS.
- Depoimentos demonstrativos, identificados como fictícios.
- Formulário de contato com validação no cliente e confirmação demonstrativa.
- Componentes compartilhados `Button`, `Card` e `Container`, além de animações sutis que respeitam movimento reduzido.

O formulário **não envia nem persiste dados**. A confirmação informa que a mensagem foi validada e que o formulário é apenas uma demonstração.

## Requisitos

- Node.js 20.19.0 ou superior na série 20, ou 22.12.0 ou superior.
- npm.
- Git.

## Instalação e desenvolvimento

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/dscustomizadas/lumina-studio.git
cd lumina-studio
```

Instale as dependências de forma reproduzível e inicie o servidor:

```bash
npm ci
npm run dev
```

Por padrão, o Vite disponibiliza a aplicação em <http://localhost:5173/>.

## Verificações e build

Execute o lint:

```bash
npm run lint
```

Gere o build de produção:

```bash
npm run build
```

O build executa a verificação de tipos do TypeScript (`tsc -b`) e gera os arquivos de produção em `dist/`. Para visualizar o build localmente:

```bash
npm run preview
```

## Estrutura atual

```text
docs/
├── architecture.md
└── versionamento.md
public/                          # favicon.svg e icons.svg
src/
├── app/                         # Composição e rotas
├── assets/                      # Recursos do projeto
├── components/ui/               # Button, Card e Container
├── features/landing/
│   ├── components/
│   │   ├── sections/            # Hero, About, Services, Portfolio, Testimonials e Contact
│   │   ├── Header.tsx
│   │   └── ScrollReveal.tsx
│   └── content/                 # Conteúdo demonstrativo estático
├── routes/                      # HomePage e ValidationPage
├── styles/                      # Estilos globais e da aplicação
└── main.tsx                     # Ponto de entrada
```

## Arquitetura e versionamento

- [Arquitetura frontend](docs/architecture.md): responsabilidades dos diretórios e organização por domínio.
- [Controle de versão e processo de releases](docs/versionamento.md): branches, commits, Pull Requests e versionamento semântico.

A versão oficial do projeto é registrada em `package.json` e `package-lock.json`.

## Limitações atuais

O Lumina Studio é uma aplicação **frontend-only**. Não possui backend, API própria, banco de dados ou autenticação. O formulário de contato é demonstrativo: valida os campos no navegador, não envia os dados para servidor, e-mail ou API e não os armazena.
