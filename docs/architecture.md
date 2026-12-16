# Arquitetura Frontend

## 1. Objetivo

Este documento define a organização do código-fonte, as responsabilidades dos diretórios e as convenções de desenvolvimento do Lumina Studio.

A arquitetura deve facilitar a manutenção, a localização de responsabilidades e a evolução independente das funcionalidades, evitando abstrações e dependências desnecessárias.

## 2. Estrutura de diretórios

    src/
    ├── app/
    │   └── App.tsx
    ├── assets/
    ├── routes/
    │   ├── HomePage.tsx
    │   └── ValidationPage.tsx
    ├── styles/
    │   ├── app.css
    │   └── global.css
    └── main.tsx

## 3. Responsabilidades

| Diretório/arquivo | Responsabilidade |
| --- | --- |
| app/ | Composição da aplicação e configuração das rotas. |
| assets/ | Imagens, fontes e outros recursos estáticos. |
| routes/ | Páginas disponibilizadas pela navegação. |
| styles/ | Estilos globais e estilos específicos da aplicação. |
| main.tsx | Ponto de entrada e inicialização do React. |

## 4. Organização por funcionalidade

Novas funcionalidades devem ser organizadas preferencialmente por domínio ou responsabilidade.

Quando uma funcionalidade apresentar componentes, regras, hooks ou serviços próprios, poderá ser criada em features/.

Exemplo ilustrativo:

    src/
    └── features/
        └── projects/
            ├── components/
            ├── hooks/
            ├── services/
            ├── types/
            └── index.ts

A estrutura deve ser criada conforme a necessidade real. Não devem ser criados diretórios ou arquivos vazios apenas para antecipar funcionalidades.

### Tipos e fixtures

- Tipos específicos de uma funcionalidade devem permanecer próximos ao domínio correspondente, dentro de `features/`.
- Tipos compartilhados entre funcionalidades podem ser organizados em `src/types/`, quando houver necessidade real.
- Fixtures específicos devem permanecer junto à funcionalidade que os utiliza.
- Fixtures compartilhados podem ser organizados em `src/data/fixtures/`, somente quando houver compartilhamento concreto.
- Não criar diretórios antecipadamente sem arquivos ou responsabilidades que justifiquem sua existência.

## 5. Responsabilidades arquiteturais

### Interface

Responsável pela apresentação visual, interação com o usuário e composição dos componentes.

- Páginas ficam em routes/.
- Componentes específicos ficam próximos de suas funcionalidades.
- Componentes compartilhados poderão ficar em components/.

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

Componentes compartilhados devem ser criados somente quando houver reutilização real ou responsabilidade comum claramente identificada.

A pasta components/ui/ poderá abrigar componentes visuais reutilizáveis.

A pasta components/layout/ poderá abrigar estruturas compartilhadas de composição visual.

Padrões técnicos compartilhados não devem impor identidade visual, tema ou estilo obrigatório aos produtos que adotarem esta fundação.

## 8. Organização futura

Os seguintes diretórios poderão ser introduzidos quando houver necessidade concreta:

| Diretório | Finalidade |
| --- | --- |
| components/ui/ | Componentes visuais reutilizáveis. |
| components/layout/ | Estruturas compartilhadas de layout. |
| features/ | Funcionalidades organizadas por domínio. |
| data/ | Fontes e estruturas de dados. |
| services/ | Integrações e serviços compartilhados. |
| hooks/ | Hooks compartilhados entre funcionalidades. |
| lib/ | Configurações e adaptadores de bibliotecas. |
| app/providers/ | Providers globais da aplicação. |

Esses diretórios não devem ser criados antecipadamente sem implementação que justifique sua existência.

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
