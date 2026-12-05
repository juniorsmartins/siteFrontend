# TESTES

**Playwright**: O Playwright Test é um framework de testes de ponta a ponta para aplicações web modernas. Permite a automação web para testes, criação de scripts e agentes de IA. E pode ser usado para navegar e fazer tarefas em sites (ex: preencher formulários, encontrar informações e etc). 


## Playwright

1. Instalação do Playwright

```bash
# O comando abaixo inicializa um novo projeto ou adiciona o Playwright a um projeto existente. (também pode ser instalado por extensão)
npm init playwright@latest

# Executa os testes
npx playwright test

# Executa os testes com interface do usuário
npx playwright test --ui

# Atualize o Playwright e baixe os novos binários do navegador e dependências
npm install -D @playwright/test@latest
npx playwright install --with-deps

# Verificar versão
npx playwright --version
```

2. Abra o arquivo mcp_config.json. Use o atalho "Ctrl + Shift + p", busque por "Manage MCP Servers" e depois clique em "View raw config". Isso abrirá o "mcp_config.json".

3. Adicione o MCP (ex: Playwright) no mcp_config.json
```bash
{
    "mcpServers": {
        "playwright": {
            "command": "npx",
            "args": [
                "-y",
                "@playwright/mcp@latest"
            ]
        }
    }
}
```

4. Volte à tela Manage MCP Servers e clique em Refresh. Se o Playwright não aparecer, feche o Antigravity por completo e abra de novo. Importante: abra nova conversa no chat (a conversa antiga não consegue ver o MCP criado posteriormente).

5. Adicione webServer no arquivo playwright.config.ts. Precisa para os testes rodarem no CI/CD do GitHub/workflows.

```bash
webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  }
```


## Referências

1. [Introdução ao Protocolo de Contexto do Modelo - MCP](https://www.anthropic.com/news/model-context-protocol);
2. [Playwright](https://playwright.dev/docs/intro);
3. []()
4. []()
5. []()