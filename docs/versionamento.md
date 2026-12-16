# Controle de versão e processo de releases

Este documento estabelece o procedimento oficial de controle de versão do Lumina Studio, incluindo organização de branches, commits, Pull Requests, gerenciamento de dependências e publicação de versões.

O objetivo é garantir rastreabilidade, consistência, reprodutibilidade e organização durante a evolução do projeto.

## 1. Versionamento Semântico (SemVer)

O projeto utiliza Versionamento Semântico, seguindo o formato:

`MAJOR.MINOR.PATCH`

Exemplo: `1.2.3`.

Cada componente representa um tipo de evolução:

| Componente | Quando incrementar |
|---|---|
| MAJOR | Alterações incompatíveis com versões anteriores. |
| MINOR | Novas funcionalidades compatíveis. |
| PATCH | Correções de erros e ajustes compatíveis. |

### 1.1. Política de versionamento do projeto

Enquanto o projeto estiver na versão `0.x.x`, será considerado em desenvolvimento inicial.

Adotaremos as seguintes regras:

- `0.MINOR.PATCH`: versão em desenvolvimento inicial.
- Incrementar MINOR para novas funcionalidades ou alterações incompatíveis durante essa fase.
- Incrementar PATCH para correções e ajustes compatíveis.
- A versão `1.0.0` marcará a primeira versão estável do projeto.
- A partir de `1.0.0`, serão aplicadas as regras convencionais de SemVer.

### 1.2. Fonte oficial da versão

A versão da aplicação deve ser registrada no campo `version` do arquivo `package.json`.

O `package-lock.json` também deve refletir a mesma versão.

Exemplo:

    {
      "name": "lumina-studio",
      "private": true,
      "version": "0.1.0"
    }

As tags Git devem utilizar o prefixo `v`, seguido da versão correspondente:

- `v0.1.0`
- `v0.2.0`
- `v0.2.1`
- `v1.0.0`

A versão registrada nos arquivos do projeto e a tag da release devem sempre corresponder.

## 2. Organização das branches

O projeto utiliza duas branches permanentes:

| Branch | Responsabilidade |
|---|---|
| `main` | Versões consolidadas e releases do projeto. |
| `development` | Integração das funcionalidades em desenvolvimento. |

As branches temporárias devem ser criadas a partir de `development`.

### 2.1. Padrão de nomenclatura

Utilizar:

`nome-do-projeto/nome-da-issue`

Exemplo:

`fundacao-tecnica/dia-47`

Regras:

- Nome do projeto em kebab-case.
- Identificador da issue em letras minúsculas.
- Utilizar o padrão definido no projeto para todas as novas branches.

### 2.2. Fluxo de desenvolvimento

1. Atualizar a branch `development`.
2. Criar uma branch para a issue.
3. Implementar a funcionalidade ou correção.
4. Executar as verificações necessárias.
5. Registrar as alterações em commits.
6. Publicar a branch no GitHub.
7. Abrir Pull Request com destino a `development`.
8. Realizar revisão e integração.
9. Excluir a branch da issue após o merge.
10. Atualizar a `development` local e limpar referências remotas.

Branches `main` e `development` são permanentes e não devem ser excluídas.

## 3. Padrão de commits

Os commits devem utilizar mensagens objetivas, seguindo uma convenção baseada em Conventional Commits.

Tipos utilizados:

| Tipo | Finalidade |
|---|---|
| `feat` | Nova funcionalidade. |
| `fix` | Correção de erro. |
| `docs` | Alterações na documentação. |
| `style` | Ajustes de formatação e estilo. |
| `refactor` | Refatoração sem alteração de comportamento esperado. |
| `test` | Inclusão ou alteração de testes. |
| `chore` | Manutenção e tarefas administrativas. |

Exemplos:

    feat: adicionar seção de projetos
    fix: corrigir navegação mobile
    docs: documentar arquitetura frontend
    refactor: reorganizar componentes
    chore: definir versão inicial 0.1.0

## 4. Gerenciamento de dependências: npm install e npm ci

O projeto utiliza npm para gerenciamento de dependências.

Os arquivos `package.json` e `package-lock.json` devem ser mantidos versionados no Git.

### 4.1. npm install

Utilizar `npm install` quando for necessário:

- Instalar uma nova dependência.
- Remover uma dependência.
- Atualizar dependências.
- Sincronizar o ambiente após alterações nas dependências.

Exemplos:

Instalar uma dependência de produção:

    npm install nome-do-pacote

Instalar uma dependência de desenvolvimento:

    npm install -D nome-do-pacote

Remover uma dependência:

    npm uninstall nome-do-pacote

O comando atualiza os arquivos de dependências conforme necessário.

Sempre revisar e versionar as alterações realizadas em `package.json` e `package-lock.json`.

### 4.2. npm ci

Utilizar `npm ci` para realizar uma instalação limpa e reproduzível das dependências.

É recomendado principalmente:

- Após clonar o repositório.
- Antes de validar uma entrega que alterou dependências.
- Para verificar a reprodutibilidade do ambiente.
- Em pipelines de integração contínua (CI/CD).

O comando:

1. Remove a pasta `node_modules`.
2. Lê as dependências registradas no `package-lock.json`.
3. Instala as versões exatas registradas no arquivo.
4. Não modifica `package.json` nem `package-lock.json`.
5. Falha quando existe incompatibilidade entre o manifesto e o arquivo de lock.

Exemplo:

    npm ci

**Atenção:** o comando remove a instalação existente em `node_modules`. Não utilizar se houver necessidade de preservar alterações manuais nessa pasta.

### 4.3. Comparação entre os comandos

| Característica | npm install | npm ci |
|---|---|---|
| Instala dependências | Sim | Sim |
| Remove node_modules antes da instalação | Não | Sim |
| Pode atualizar package-lock.json | Sim | Não |
| Exige package-lock.json compatível | Não necessariamente | Sim |
| Uso principal | Gerenciamento de dependências | Instalação limpa e validação |

### 4.4. Procedimento recomendado

Ao adicionar ou modificar dependências:

1. Executar `npm install` ou o comando específico da operação.
2. Conferir `package.json` e `package-lock.json`.
3. Executar `npm run lint`.
4. Executar `npm run build`.
5. Versionar os arquivos modificados.

Para validar uma instalação limpa:

    npm ci
    npm run lint
    npm run build

Não substituir `npm install` por `npm ci` quando a intenção for adicionar ou atualizar dependências.

## 5. Processo de versionamento de releases

Uma nova versão deve ser criada quando um conjunto de alterações estiver consolidado e pronto para ser promovido à branch `main`.

Não é necessário criar uma nova versão para cada issue ou Pull Request.

### 5.1. Preparação da release

Antes de iniciar:

1. Garantir que as issues planejadas foram integradas em `development`.
2. Verificar se não existem alterações locais pendentes.
3. Definir o próximo número de versão.
4. Atualizar a versão do projeto.

Para definir uma versão específica:

    npm version 0.1.0 --no-git-tag-version

Nas próximas versões, utilizar os incrementos automáticos:

Incrementar PATCH:

    npm version patch --no-git-tag-version

Incrementar MINOR:

    npm version minor --no-git-tag-version

Incrementar MAJOR:

    npm version major --no-git-tag-version

O parâmetro `--no-git-tag-version` atualiza os arquivos de versão sem criar automaticamente um commit ou uma tag Git.

O npm atualiza o `package.json` e o `package-lock.json`.

Conferir a versão:

    npm pkg get version

### 5.2. Validar a release

Executar uma instalação limpa e as verificações:

    npm ci
    npm run lint
    npm run build
    git diff --check

Todas as verificações devem ser concluídas sem erros.

### 5.3. Registrar a versão

Após a validação, registrar as alterações em um commit.

Exemplo:

    git add package.json package-lock.json
    git commit -m "chore: preparar release v0.1.0"

Publicar as alterações:

    git push origin development

### 5.4. Promover para main

Abrir um Pull Request com a seguinte configuração:

- Base: `main`.
- Compare: `development`.

A descrição deve informar:

- Versão que será publicada.
- Funcionalidades incluídas.
- Correções realizadas.
- Principais alterações técnicas.
- Verificações executadas.

Após revisão e aprovação, realizar o merge.

Não excluir a branch `development`.

## 6. Criação de tags Git

A tag identifica exatamente o commit correspondente a uma versão publicada.

As tags devem ser criadas somente após a integração da release em `main`.

Atualizar a branch local:

    git switch main
    git pull origin main

Criar uma tag anotada:

    git tag -a v0.1.0 -m "Release v0.1.0"

Conferir as tags existentes:

    git tag --list

Conferir os detalhes da tag:

    git show v0.1.0

Publicar a tag no GitHub:

    git push origin v0.1.0

Não criar tags de release em branches de issues ou em commits ainda não integrados à `main`.

## 7. Publicação de GitHub Releases

Após publicar a tag:

1. Acessar o repositório no GitHub.
2. Abrir a seção **Releases**.
3. Selecionar **Draft a new release**.
4. Escolher a tag criada, por exemplo, `v0.1.0`.
5. Definir o título da release.
6. Escrever as notas da versão.
7. Publicar a release.

As notas devem conter:

- Número da versão.
- Resumo da entrega.
- Funcionalidades adicionadas.
- Correções realizadas.
- Alterações técnicas relevantes.

A release publicada representa o registro oficial da entrega.

## 8. Fluxo completo resumido

O processo completo de uma entrega segue esta sequência:

1. Desenvolver nas branches das issues.
2. Abrir PRs das issues para `development`.
3. Revisar e integrar as alterações.
4. Excluir as branches temporárias.
5. Definir a próxima versão.
6. Atualizar `package.json` e `package-lock.json`.
7. Executar `npm ci`, lint e build.
8. Registrar o commit de release.
9. Abrir PR de `development` para `main`.
10. Revisar e integrar a release.
11. Criar uma tag Git anotada na `main`.
12. Publicar a GitHub Release.

## 9. Comandos de referência

| Operação | Comando |
|---|---|
| Instalar dependências | `npm install` |
| Instalação limpa | `npm ci` |
| Adicionar dependência | `npm install pacote` |
| Adicionar dependência de desenvolvimento | `npm install -D pacote` |
| Verificar lint | `npm run lint` |
| Gerar build | `npm run build` |
| Consultar versão | `npm pkg get version` |
| Incrementar PATCH | `npm version patch --no-git-tag-version` |
| Incrementar MINOR | `npm version minor --no-git-tag-version` |
| Incrementar MAJOR | `npm version major --no-git-tag-version` |
| Listar tags | `git tag --list` |
| Criar tag | `git tag -a vX.Y.Z -m "Release vX.Y.Z"` |
| Publicar tag | `git push origin vX.Y.Z` |

## 10. Diretrizes finais

- Nunca alterar a versão diretamente na `main` sem seguir o processo de release.
- Manter `package.json` e `package-lock.json` sincronizados.
- Não criar releases para cada issue individual.
- Não reutilizar uma tag já publicada para representar outro commit.
- Não excluir as branches permanentes `main` e `development`.
- Excluir branches temporárias após sua integração.
- Criar tags somente para versões efetivamente integradas à `main`.
- Manter as notas de release claras e rastreáveis.
- Executar as verificações antes de promover uma versão.
- Não publicar versões com build ou lint apresentando erros.

Este procedimento deve ser seguido em todas as futuras entregas do Lumina Studio.
