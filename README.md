# LegacyBridge

Projeto de aprendizado em MuleSoft que simula a modernização da API de clientes de uma rede varejista fictícia, a OmniRetail. A aplicação Mule vai expor um contrato estável para os consumidores e traduzir os dados de uma API legada simulada em NestJS.

## Escopo da primeira fase

- `GET /api/v1/health` valida que a aplicação Mule está rodando e respondendo por HTTP.
- `GET /api/v1/customers/{id}` vai consultar a API legada e transformar campos como `COD_CLI` e `NOM_CLI` em `id` e `name` com DataWeave.
- A API vai padronizar respostas de erro e documentar o contrato HTTP. A integração usa dados fictícios.

## Estado atual

- Projeto criado no Anypoint Studio com Mule Server **4.8.12 EE**. O descritor do projeto declara compatibilidade com **Java 17**.
- O `GET /api/v1/health` foi validado localmente com HTTP 200 e resposta JSON.
- O mock NestJS está em `legacy-api-mock/`. A consulta de clientes pelo Mule é a próxima etapa.

## Primeiro teste local

Execute o projeto com **Run As → Mule Application** no Anypoint Studio. Quando a aplicação subir, use este comando no PowerShell.

```powershell
curl.exe -i http://localhost:8081/api/v1/health
```

O fluxo responde com **HTTP 200** e este JSON.

```json
{
  "service": "LegacyBridge",
  "status": "UP",
  "version": "1.0.0"
}
```

## API legada simulada

Com Node.js 20 ou superior, rode os comandos abaixo na raiz do projeto para iniciar o mock NestJS.

```powershell
cd legacy-api-mock
npm.cmd install
npm.cmd start
```

Em outro terminal, consulte o mock diretamente.

```powershell
curl.exe -i http://127.0.0.1:3000/legacy/customers/1001
```

O mock devolve `COD_CLI` e `NOM_CLI` para os IDs fictícios `1001` e `1002`. Outros IDs retornam HTTP 404 com `COD_ERR` e `MSG_ERR`. A próxima prática é consumir esse endpoint com o HTTP Request do Mule.

## Roteiro de integração

1. **Aplicação e fluxo HTTP** — completar e validar o `GET /api/v1/health` no Anypoint Studio.
2. **API de clientes** — consumir o mock NestJS, mapear a resposta com DataWeave e padronizar erros.
3. **Object Store local** — usar `Store` e `Retrieve` para guardar resultados da consulta de clientes por ID. Configurar o tempo de expiração (TTL) e testar uma consulta sem entrada, uma consulta em cache e outra após a expiração.
4. **ServiceNow** — simular indisponibilidade da API legada e usar o conector do Mule para abrir um incidente na tabela `incident` de uma Personal Developer Instance (PDI), caso haja uma disponível. Se faltar acesso à instância, exercitar o fluxo com um mock HTTP.
5. **Controle de duplicidade** — guardar no Object Store uma chave da falha por integração e unidade, junto com o `sys_id` retornado após a abertura do incidente. Simular falhas repetidas dentro da janela de supressão e verificar se o fluxo reaproveita o incidente existente.

## Arquivos do projeto

| Caminho | Função |
| --- | --- |
| `src/main/mule/legacybridge.xml` | Fluxos Mule e configuração do HTTP Listener |
| `src/main/resources/` | Recursos e configuração da aplicação |
| `src/test/` | Recursos de teste e futuros testes |
| `pom.xml` | Dependências, versão do runtime e configuração do Maven |
| `mule-artifact.json` | Descritor da aplicação Mule |

## Versionamento

Use a pasta `legacybridge` como raiz do repositório. Versione `src/`, `pom.xml`, `mule-artifact.json`, `exchange-docs/`, o README e o `.gitignore`. O `.gitignore` cobre a saída de build (`target/`), metadados locais do Studio e arquivos `.env` locais. Mantenha credenciais, dados reais e configurações internas fora do repositório.

