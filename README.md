# Testes Playwright

Projeto de automacao de testes end-to-end desenvolvido com [Playwright](https://playwright.dev/), com foco na validacao dos fluxos de login e cadastro do site Automation Pratice.

## Sobre o projeto

Este repositorio contem testes automatizados que simulam a interacao de um usuario real no navegador. Os cenarios cobrem fluxos positivos e negativos, validando mensagens de sucesso e mensagens de erro exibidas pela aplicacao.

## Tecnologias utilizadas

- JavaScript
- Playwright

## Cenários testados

### Login

- Login com credenciais validas
- Login com senha invalida
- Login com campos vazios

### Cadastro

- Cadastro com dados validos
- Cadastro com e-mail invalido
- Cadastro com nome vazio
- Cadastro com senha invalida

## Relatorio de testes

O projeto esta configurado para gerar relatorio HTML apos a execucao dos testes.

Para abrir o relatorio:

```bash
npx playwright show-report
```

## Configuracao atual

Os testes estao configurados em `playwright.config.js` para:

- Buscar os testes na pasta `Automation`
- Executar os testes em paralelo
- Usar o navegador Firefox Desktop
- Gerar relatorio HTML
- Coletar trace na primeira repeticao de testes com falha

## Objetivo

Este projeto foi criado para praticar automacao de testes web com Playwright, aplicando validacoes em fluxos comuns de uma aplicacao: autenticacao, cadastro e tratamento de erros de formulario.
