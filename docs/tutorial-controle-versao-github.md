# Tutorial — Controle de versão com Git e GitHub

**Projeto:** Lumina Studio  
**Público-alvo:** Desenvolvedores  
**Objetivo:** Orientar o processo de controle de versão, desenvolvimento colaborativo e integração de alterações utilizando Git e GitHub.

---

## 1. Visão geral do fluxo de trabalho

O Lumina Studio utiliza Git para controle de versão e GitHub para hospedagem do repositório, revisão de código e integração das alterações.

O fluxo utiliza duas branches permanentes:

| Branch | Finalidade |
|---|---|
| `main` | Código consolidado e versões oficiais do projeto. |
| `development` | Integração das funcionalidades em desenvolvimento. |

Cada tarefa deve ser desenvolvida em uma branch temporária, criada a partir de `development`.

O fluxo geral é:

1. Consultar a issue no Linear.
2. Atualizar a branch `development`.
3. Criar uma branch específica para a issue.
4. Implementar a alteração.
5. Validar o código.
6. Criar commits.
7. Enviar a branch ao GitHub.
8. Abrir um Pull Request.
9. Revisar e integrar as alterações em `development`.
10. Excluir a branch temporária.

**Importante:** não desenvolver diretamente nas branches `main` ou `development`.

## 2. Requisitos necessários

Antes de começar, o desenvolvedor precisa ter instalado:

- Git.
- Node.js.
- npm.
- Visual Studio Code ou outro editor de código.
- Acesso ao repositório GitHub.
- Acesso ao projeto no Linear.

Verificar as instalações:

```bash
git --version
node --version
npm --version
```

## 3. Clonando o repositório

O clone é realizado uma única vez por ambiente de desenvolvimento.

No terminal, acessar a pasta onde o projeto será armazenado e executar:

```bash
git clone https://github.com/dscustomizadas/lumina-studio.git
```

Entrar na pasta:

```bash
cd lumina-studio
```

Instalar as dependências:

```bash
npm ci
```

O comando `npm ci` instala as versões registradas no `package-lock.json`, garantindo maior consistência entre os ambientes.

Iniciar o projeto:

```bash
npm run dev
```

## 4. Preparando o ambiente para uma nova tarefa

Antes de iniciar uma implementação, atualizar a branch `development`.

Verificar a branch atual:

```bash
git branch
```

Mudar para `development`:

```bash
git switch development
```

Atualizar as referências do repositório remoto:

```bash
git fetch origin
```

Atualizar o código local:

```bash
git pull origin development
```

Verificar se existem alterações locais pendentes:

```bash
git status
```

O ambiente deve estar atualizado e sem alterações pendentes antes da criação da branch da tarefa.

## 5. Criando uma branch para a issue

Cada implementação deve utilizar uma branch própria.

O padrão de nomenclatura é:

```text
lumina-studio/dia-XX
```

Onde `XX` representa o identificador da issue no Linear.

Exemplo:

```text
lumina-studio/dia-61
```

Criar a branch:

```bash
git switch -c lumina-studio/dia-61
```

Conferir a branch atual:

```bash
git branch
```

A branch deve ser criada a partir da versão atualizada de `development`.

## 6. Desenvolvendo a tarefa

Com a branch criada, realizar a implementação solicitada na issue.

Durante o desenvolvimento, é possível consultar o estado dos arquivos:

```bash
git status
```

Visualizar as alterações:

```bash
git diff
```

Visualizar os arquivos modificados:

```bash
git status --short
```

Antes de registrar as alterações, executar as verificações do projeto:

```bash
npm run lint
npm run build
```

As verificações devem ser concluídas sem erros antes da abertura do Pull Request.

## 7. Registrando alterações com commits

Após concluir uma parte relevante do trabalho, registrar as alterações em um commit.

O projeto utiliza mensagens baseadas em Conventional Commits.

| Tipo | Utilização |
|---|---|
| `feat` | Nova funcionalidade. |
| `fix` | Correção de erro. |
| `docs` | Documentação. |
| `style` | Ajustes de formatação ou estilo. |
| `refactor` | Refatoração. |
| `test` | Testes. |
| `chore` | Manutenção técnica. |

Exemplos:

```bash
git add .
git commit -m "feat: adicionar seção de portfólio"
```

```bash
git commit -m "fix: corrigir navegação mobile"
```

```bash
git commit -m "docs: documentar processo de versionamento"
```

É possível verificar o histórico:

```bash
git log --oneline
```

**Boa prática:** utilizar commits pequenos, objetivos e relacionados a uma alteração lógica. Evitar mensagens genéricas como `ajustes`, `correções` ou `atualização`.

## 8. Enviando a branch para o GitHub

Após registrar os commits, publicar a branch no repositório remoto:

```bash
git push -u origin lumina-studio/dia-61
```

O parâmetro `-u` estabelece o vínculo entre a branch local e a remota.

Nos próximos envios da mesma branch, basta executar:

```bash
git push
```

## 9. Criando um Pull Request

Com a branch publicada, acessar o repositório:

https://github.com/dscustomizadas/lumina-studio

Na interface do GitHub:

1. Acessar a seção **Pull requests**.
2. Selecionar **New pull request**.
3. Configurar as branches:

| Campo | Seleção |
|---|---|
| Base | `development` |
| Compare | `lumina-studio/dia-61` |

4. Conferir o diff apresentado pelo GitHub.
5. Informar um título objetivo.
6. Descrever as alterações realizadas.
7. Relacionar a issue correspondente.
8. Criar o Pull Request.

### 9.1. Exemplo de título

```text
feat: implementar seção de portfólio
```

### 9.2. Exemplo de descrição

```markdown
## Objetivo

Implementar a seção de portfólio conforme os requisitos da issue.

## Alterações realizadas

- Criado componente de portfólio.
- Implementados os elementos visuais.
- Integrada a seção à página inicial.

## Validações

- [x] npm run lint
- [x] npm run build

## Issue relacionada

DIA-61
```

## 10. Revisão e merge do Pull Request

Antes da integração, revisar:

- Se o Pull Request aponta para `development`.
- Se somente os arquivos relacionados à issue foram alterados.
- Se não existem alterações indevidas.
- Se o código está organizado.
- Se as validações foram executadas.
- Se os requisitos da issue foram atendidos.

Após a aprovação:

1. Realizar o merge do Pull Request.
2. Confirmar que as alterações foram integradas em `development`.
3. Excluir a branch temporária pelo GitHub, quando disponível.

As branches permanentes `main` e `development` não devem ser excluídas.

## 11. Atualizando o ambiente local após o merge

Após a integração, atualizar o ambiente local.

Mudar para `development`:

```bash
git switch development
```

Atualizar a branch:

```bash
git pull origin development
```

Excluir a branch local já integrada:

```bash
git branch -d lumina-studio/dia-61
```

Atualizar as referências remotas:

```bash
git fetch --prune
```

Conferir o estado final:

```bash
git status
git branch
```

O ambiente estará preparado para a próxima tarefa.

## 12. Corrigindo um Pull Request já aberto

Caso seja necessário corrigir alguma implementação após a revisão:

1. Voltar para a branch da issue.
2. Realizar as correções solicitadas.
3. Executar novamente as validações.
4. Registrar um novo commit.
5. Enviar as alterações ao GitHub.

Exemplo:

```bash
git switch lumina-studio/dia-61
```

```bash
git add .
git commit -m "fix: ajustar responsividade do portfólio"
git push
```

O Pull Request existente será atualizado automaticamente.

Não é necessário criar outro Pull Request para a mesma issue.

## 13. Encerrando uma tarefa

Uma tarefa estará concluída quando:

- A implementação atender aos requisitos da issue.
- As verificações forem aprovadas.
- O Pull Request tiver sido revisado e aprovado.
- O merge tiver sido realizado em `development`.
- A branch temporária tiver sido excluída.
- A issue correspondente tiver sido atualizada no Linear.

## 14. Fluxo rápido de referência

### Início da tarefa

```bash
git switch development
git fetch origin
git pull origin development
git switch -c lumina-studio/dia-XX
```

### Durante o desenvolvimento

```bash
git status
git diff
```

### Validação

```bash
npm run lint
npm run build
```

### Commit e publicação

```bash
git add .
git commit -m "feat: descrição da alteração"
git push -u origin lumina-studio/dia-XX
```

### Após o merge

```bash
git switch development
git pull origin development
git branch -d lumina-studio/dia-XX
git fetch --prune
```

---

## 15. Boas práticas e cuidados

- Não desenvolver diretamente em `main` ou `development`.
- Sempre criar branches a partir da `development` atualizada.
- Manter cada branch relacionada a uma issue.
- Não incluir alterações que não pertencem à tarefa.
- Não versionar `node_modules`, arquivos temporários ou credenciais.
- Nunca inserir tokens, senhas ou chaves de API no repositório.
- Não utilizar `git push --force` sem necessidade e autorização.
- Não excluir branches permanentes.
- Não realizar merge sem revisão e validação.
- Não reutilizar branches de tarefas já concluídas.

## 16. Documentação complementar

Este tutorial descreve o fluxo operacional de desenvolvimento e integração.

Para conhecer as regras de versionamento semântico, preparação de releases, criação de tags e publicação de versões, consultar:

`docs/versionamento.md`

O procedimento de publicação da aplicação no GitHub Pages será documentado separadamente.

---

**Documento:** Tutorial de Controle de Versão com Git e GitHub  
**Projeto:** Lumina Studio  
**Repositório:** https://github.com/dscustomizadas/lumina-studio