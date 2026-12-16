# Tutorial — Configuração e publicação no GitHub Pages

## 1. Objetivo

Este documento descreve como configurar, publicar e validar o projeto Lumina Studio utilizando o GitHub Pages com GitHub Actions.

**Repositório:** https://github.com/dscustomizadas/lumina-studio

**Endereço publicado:** https://dscustomizadas.github.io/lumina-studio/

## 2. Pré-requisitos

- Node.js 22.
- npm.
- Git configurado.
- Acesso ao repositório no GitHub.
- Permissão para executar GitHub Actions.

## 3. Configuração do Vite

O projeto utiliza Vite para gerar os arquivos de produção.

No arquivo `vite.config.ts`, a propriedade `base` deve considerar o nome do repositório:

```ts
export default defineConfig({
  base: '/lumina-studio/',
  // Demais configurações...
})
```

Essa configuração garante que os arquivos estáticos sejam carregados corretamente no endereço do GitHub Pages.

## 4. Configuração do React Router

Como a aplicação utiliza React Router, é necessário configurar o caminho-base da aplicação.

No arquivo `src/main.tsx`, o `BrowserRouter` deve utilizar:

```tsx
<BrowserRouter basename={import.meta.env.BASE_URL}>
```

Isso permite que o roteamento funcione corretamente dentro do subdiretório `/lumina-studio/`.

## 5. Configuração do GitHub Pages

No repositório GitHub:

1. Acesse **Settings**.
2. Entre em **Pages**.
3. Na seção **Build and deployment**, configure:
   - Source: **GitHub Actions**.

O projeto utiliza publicação automatizada por meio de um workflow. Não é necessário configurar uma branch `gh-pages`.

## 6. Workflow de publicação

O arquivo responsável pela publicação é:

`.github/workflows/deploy.yml`

O workflow possui as seguintes características:

- Executa automaticamente após atualizações na branch `main`.
- Permite execução manual por `workflow_dispatch`.
- Instala as dependências com `npm ci`.
- Gera a versão de produção com `npm run build`.
- Configura o GitHub Pages.
- Envia o diretório `dist` como artefato.
- Publica a aplicação utilizando a action `actions/deploy-pages`.

### 6.1. Permissões

O workflow utiliza as seguintes permissões:

- `contents: read`
- `pages: write`
- `id-token: write`

Também utiliza o ambiente `github-pages` e controle de concorrência para evitar publicações simultâneas.

## 7. Fluxo de desenvolvimento e publicação

O fluxo adotado pelo projeto é:

1. Criar uma branch temporária vinculada à issue do Linear.
2. Implementar e validar as alterações.
3. Realizar commit das alterações.
4. Enviar a branch para o GitHub.
5. Criar um Pull Request direcionado para `development`.
6. Revisar e integrar as alterações em `development`.
7. Quando apropriado, promover `development` para `main` por meio de Pull Request.
8. Após a integração em `main`, o GitHub Actions executa automaticamente a publicação.

**Importante:** alterações integradas somente em `development` não acionam o workflow de publicação automática. A publicação automática ocorre após atualizações em `main`.

## 8. Acompanhamento da publicação

Para acompanhar uma publicação:

1. Acesse o repositório no GitHub.
2. Abra a aba **Actions**.
3. Localize o workflow **Deploy to GitHub Pages**.
4. Abra a execução mais recente.
5. Verifique se todas as etapas foram concluídas com sucesso.

Uma execução concluída com sucesso indica que o processo automatizado de publicação terminou sem erros reportados pelo workflow.

## 9. Validação da aplicação

Após a publicação:

1. Acesse https://dscustomizadas.github.io/lumina-studio/.
2. Verifique se a página inicial carrega corretamente.
3. Confira se imagens, fontes, estilos e demais recursos estão sendo carregados.
4. Teste a navegação entre as páginas e rotas.
5. Verifique o comportamento da aplicação em dispositivos móveis.

## 10. Diagnóstico de problemas

### 10.1. Erro 404

Possíveis causas:

- Configuração incorreta da propriedade `base` no Vite.
- URL de publicação incorreta.
- Falha na publicação do artefato.
- Configuração incorreta do GitHub Pages.

Verifique se `base` está configurado como `/lumina-studio/`.

### 10.2. Página em branco

Possíveis causas:

- Arquivos JavaScript ou CSS não encontrados.
- Caminhos incorretos dos recursos estáticos.
- Erros de execução no navegador.

Verifique o console do navegador e a configuração `base` do Vite.

### 10.3. Problemas de navegação

Se as rotas não funcionarem corretamente, confira se o `BrowserRouter` utiliza:

```tsx
<BrowserRouter basename={import.meta.env.BASE_URL}>
```

### 10.4. Falha no GitHub Actions

1. Acesse a aba **Actions**.
2. Abra a execução que apresentou falha.
3. Identifique a etapa com erro.
4. Consulte os logs correspondentes.
5. Corrija o problema e envie uma nova alteração para a branch `main`, quando aplicável.

## 11. Considerações importantes

- A branch `main` é a referência para publicação.
- A branch `development` é utilizada para integração das funcionalidades.
- Não alterar as configurações do GitHub Pages ou do workflow sem necessidade técnica identificada.
- Não armazenar senhas, tokens ou outras credenciais no repositório.
- Preservar as configurações de publicação durante futuras alterações na infraestrutura do projeto.

## 12. Referências

- [Repositório Lumina Studio](https://github.com/dscustomizadas/lumina-studio)
- [GitHub Pages](https://docs.github.com/en/pages)
- [GitHub Actions](https://docs.github.com/en/actions)
- [Vite — Deploying a Static Site](https://vite.dev/guide/static-deploy)
- [React Router](https://reactrouter.com/)
