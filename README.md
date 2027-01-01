# Burger Studio

Projeto demonstrativo de cardápio digital para portfólio. Interface original, animações cinematográficas e sacola interativa. Não é uma loja real e não processa pedidos, pagamentos ou dados de clientes.

### Tecnologias
React · Vite · Motion · Lucide · JavaScript · CSS responsivo · WebP · Fontes locais.

## Publique a demonstração no GitHub Pages

### Opção A — simples, sem instalar nada
1. Crie um repositório público chamado `burger-studio` no GitHub.
2. Extraia o ZIP. Envie o **conteúdo** da pasta `burger-studio` para a raiz do repositório (não envie o ZIP nem uma pasta externa).
3. Abra **Settings → Pages → Build and deployment**.
4. Selecione **Deploy from a branch**, branch **main** e pasta **/docs**. Clique em **Save**.
5. Aguarde e use o botão **Visit site**. Exemplo de URL: https://SEU-USUARIO.github.io/burger-studio/

A pasta `docs/` contém a compilação pronta para publicar. O projeto utiliza caminhos relativos, portanto funciona no subdiretório do repositório.

### Opção B — profissional, com publicação automática
Use `GitHub Actions` como fonte nas configurações de Pages em vez de Deploy from a branch. O arquivo `.github/workflows/deploy.yml` já instala dependências, testa, compila e publica. Para habilitar publicação a cada push na main, crie a variável de repositório `PAGES_ACTIONS` com valor `true` em Settings → Secrets and variables → Actions → Variables. Você também pode executar manualmente em Actions → Burger Studio - GitHub Pages → Run workflow. Para publicar por Actions, inclua a pasta oculta `.github/` no upload (usando Git ou GitHub Desktop de preferência).

Escolha **uma** das opções acima. Atualizações pela opção A: execute `npm run build:pages` e envie a pasta docs atualizada. Pela opção B, a automação compila e publica em cada push na main.

GitHub Pages é para a versão demonstrativa de portfólio, não para operar um comércio eletrônico real. O projeto não coleta dados e suas marcas, embalagens, valores e produtos são ilustrativos.

## Rodar no computador

Extraia o ZIP e dê dois cliques em `ABRIR_SITE.bat`. É necessário ter Node.js ou Python 3 instalado. A versão compilada já está em dist; não precisa instalar dependências para visualização local.

## Desenvolvimento

Requisitos: Node.js 22.12+ (recomendado Node 24) e npm.

```bash
npm ci
npm run dev
npm test
npm run test:ui
npm run build
```

- `src/App.jsx`: composição e estado.
- `src/components/`: vitrine, catálogo, sacola, detalhes e identidade visual.
- `src/catalog.js`: produtos, valores e funções do cardápio.
- `src/styles.css`: layout responsivo e design.
- `public/media/`: artes ilustrativas WebP.
- `dist/`: versão compilada pronta para visualização.
- `docs/`: versão compilada para publicação por branch.
- `tests/`: testes de lógica e interface em DOM simulado.

Os favoritos e a sacola são salvos apenas no navegador. Nenhum pedido é enviado a um restaurante. A interface contém aviso de demonstração e não está associada a nenhuma loja real.

Consulte os termos de uso do GitHub Pages: https://docs.github.com/pt/pages/getting-started-with-github-pages/github-pages-limits
