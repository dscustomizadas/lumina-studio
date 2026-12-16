# Arquitetura Frontend

## 1. Objetivo

Este documento define a organização do código-fonte, as responsabilidades dos diretórios e as convenções de desenvolvimento do Lumina Studio.

A arquitetura deve facilitar a manutenção, a localização de responsabilidades e a evolução independente das funcionalidades, evitando abstrações e dependências desnecessárias.

## 2. Estrutura de diretórios

    src/
    ├── app/
    │   └── App.tsx
    ├── assets/
    ├── components/
    │   └── ui/
    │       ├── Button.tsx
    │       ├── Card.tsx
    │       └── Container.tsx
    ├── features/
    │   └── landing/
    │       ├── components/
    │       │   └── sections/
    │       └── content/
    ├── routes/
    │   ├── HomePage.tsx
    │   └── ValidationPage.tsx
    ├── styles/
    │   ├── app.css
    │   └── global.css
    └── main.tsx

A árvore indica os locais de organização. Cada diretório específico deve ser incluído junto à primeira implementação concreta; não criar arquivos artificiais para representar diretórios vazios.

## 3. Responsabilidades

| Diretório/arquivo | Responsabilidade |
| --- | --- |
| app/ | Composição da aplicação e configuração das rotas. |
| assets/ | Imagens, fontes e outros recursos estáticos. |
| components/ui/ | Componentes visuais compartilhados pela aplicação. |
| features/ | Funcionalidades organizadas por domínio. |
| routes/ | Páginas disponibilizadas pela navegação. |
| styles/ | Estilos globais e estilos específicos da aplicação. |
| main.tsx | Ponto de entrada e inicialização do React. |

## 4. Organização por funcionalidade

Funcionalidades específicas devem ser organizadas por domínio dentro de `src/features/`.

Na landing page, componentes de seção, conteúdo demonstrativo estático e tipos específicos da funcionalidade pertencem a `src/features/landing/`:

    src/features/landing/
    ├── components/
    │   └── sections/
    ├── content/
    └── types/  # criar somente quando houver tipos específicos concretos

Criar diretórios conforme a implementação concreta exigir. Não adicionar arquivos artificiais para representar diretórios vazios, nem antecipar serviços, hooks, providers ou outras camadas sem necessidade comprovada.

### Tipos e fixtures

- Tipos específicos da landing devem permanecer em `src/features/landing/types/`, criando esse diretório somente quando existirem tipos concretos que justifiquem sua organização.
- Tipos compartilhados entre funcionalidades podem ser organizados em `src/types/` somente quando houver compartilhamento real.
- Fixtures específicos devem permanecer junto à funcionalidade que os utiliza.
- Fixtures compartilhados podem ser organizados em `src/data/fixtures/`, somente quando houver compartilhamento concreto.
- Não criar diretórios antecipadamente sem arquivos ou responsabilidades que justifiquem sua existência.

## 5. Responsabilidades arquiteturais

### Interface

Responsável pela apresentação visual, interação com o usuário e composição dos componentes.

- Páginas ficam em routes/.
- Componentes específicos ficam próximos de suas funcionalidades, dentro de `src/features/<domínio>/`.
- Componentes visuais compartilhados ficam em `src/components/ui/` e devem ter reutilização real ou responsabilidade comum claramente identificada.

### Aplicação e navegação

Responsável pela composição da aplicação e configuração dos recursos globais.

- Configuração das rotas fica em app/.
- Providers globais poderão ser organizados em app/providers/ quando necessários.
- A inicialização permanece em main.tsx.

### Regras e funcionalidades

Regras específicas de negócio devem permanecer próximas da funcionalidade que as utiliza.

Quando houver necessidade comprovada de compartilhamento, poderão ser extraídas para módulos apropriados.

### Dados e integrações

O acesso a dados e integrações externas deve ser isolado da interface.

- Serviços específicos ficam próximos da funcionalidade correspondente.
- Integrações compartilhadas poderão ficar em services/.
- Configurações e adaptadores de bibliotecas poderão ficar em lib/.
- Tipos e contratos devem ficar próximos de seus respectivos domínios.

A interface não deve acessar diretamente mecanismos de persistência.

O projeto atualmente é exclusivamente frontend e não possui backend ou persistência própria.

## 6. Convenções de nomenclatura

- Diretórios: letras minúsculas e kebab-case quando houver mais de uma palavra.
- Componentes React: PascalCase.
- Páginas: PascalCase, utilizando o sufixo Page.
- Hooks: prefixo use, seguido de PascalCase.
- Serviços: nomes descritivos relacionados à responsabilidade.
- Arquivos de estilos: nomes em kebab-case.
- Variáveis e funções: camelCase.
- Constantes: nomes descritivos em camelCase ou UPPER_SNAKE_CASE conforme o contexto.

## 7. Componentes compartilhados

Componentes compartilhados devem ser criados somente quando houver reutilização real ou responsabilidade comum claramente identificada e ficam em `src/components/ui/`.

Estruturas compartilhadas de composição visual poderão ficar em `src/components/layout/` quando houver necessidade concreta.

Padrões técnicos compartilhados não devem impor identidade visual, tema ou estilo obrigatório aos produtos que adotarem esta fundação.

## 8. Organização futura

Os seguintes diretórios poderão ser introduzidos quando houver necessidade concreta:

| Diretório | Finalidade |
| --- | --- |
| components/layout/ | Estruturas compartilhadas de layout, quando necessárias. |
| `features/<domínio>/` | Componentes, conteúdo e regras específicos de uma funcionalidade. |
| data/ | Fontes de dados compartilhadas, quando houver compartilhamento concreto. |
| services/ | Integrações e serviços compartilhados, quando necessários. |
| hooks/ | Hooks compartilhados entre funcionalidades, quando necessários. |
| lib/ | Configurações e adaptadores de bibliotecas, quando necessários. |
| app/providers/ | Providers globais, quando necessários. |

Criar qualquer um desses diretórios somente quando uma implementação concreta justificar sua responsabilidade. Não criar arquivos vazios ou camadas antecipadamente.

## 9. Princípios arquiteturais

- Separação de responsabilidades.
- Baixo acoplamento entre funcionalidades.
- Alta coesão dentro dos módulos.
- Reutilização somente quando justificada.
- Ausência de dependências entre produtos.
- Separação entre interface, aplicação, regras e acesso a dados.
- Simplicidade proporcional à complexidade do projeto.
- Evolução incremental da arquitetura.

## 10. Limites atuais

O Lumina Studio é uma aplicação frontend.

A arquitetura atual não contempla backend próprio, banco de dados, persistência em servidor ou serviços próprios de autenticação.

Futuras integrações deverão respeitar a separação de responsabilidades e ser documentadas antes de sua implementação.
