# LuisBank

Plataforma de core banking com interface web React, API FastAPI, ledger transacional e serviços locais de dados e observabilidade.

## Sumário

- [Visão geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Arquitetura](#arquitetura)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Requisitos](#requisitos)
- [Início rápido](#início-rápido)
- [Configuração](#configuração)
- [API](#api)
- [Dados e operações](#dados-e-operações)
- [Validação e CI](#validação-e-ci)
- [Documentação](#documentação)
- [Capturas de tela](#capturas-de-tela)

## Visão geral

O LuisBank reúne fluxos de conta, pagamentos e serviços financeiros em uma interface web e uma API organizada por domínios. O ledger registra lançamentos e disponibiliza consultas de saldo, extrato e integridade.

O repositório também inclui uma aplicação mobile Expo, infraestrutura Docker/Kubernetes, pipeline analítico com Airflow e dbt e ferramentas para métricas, logs e traces.

## Funcionalidades

| Área | Recursos |
| --- | --- |
| Contas e ledger | Contas, lançamentos, transferências, extratos e verificação de integridade |
| Acesso e segurança | Autenticação, MFA TOTP, códigos de recuperação, dispositivos e auditoria |
| Pagamentos | Pix, cobranças, pagamentos e operações agendadas |
| Produtos | Cartões, empréstimos, investimentos, seguros e serviços para empresas |
| Operações | Compliance, análise de fraude, notificações, atendimento e gestão de limites |
| Dados e observabilidade | Airflow, dbt, Metabase, Prometheus, Grafana, Jaeger e ELK |

## Arquitetura

```mermaid
flowchart LR
    Browser[navegador] --> Web[React + Vite]
    Web --> API[FastAPI]
    API --> DB[(PostgreSQL)]
    API --> Cache[(Redis)]
    API --> Vault[Vault]
    Cache --> Jobs[Celery]
    API --> Metrics[Prometheus / Grafana]
    API --> Traces[Jaeger]
    API --> Logs[ELK]
    Airflow --> DBT[dbt]
    DBT --> Warehouse[(PostgreSQL analítico)]
    Warehouse --> Metabase[Metabase]
```

## Estrutura do projeto

| Caminho | Conteúdo |
| --- | --- |
| `backend/` | API, domínios, serviços, scripts e testes Python |
| `frontend/` | Aplicação web React e Vite |
| `mobile/` | Aplicação Expo |
| `infrastructure/` | Compose, Kubernetes, bancos e observabilidade |
| `analytics/` | DAGs do Airflow, projeto dbt e análises |
| `e2e/` | Configuração e documentação dos fluxos Playwright |
| `docs/` | SLOs, decisões técnicas e documentação dos dados |

## Requisitos

- Node.js e npm para a interface web.
- Python 3.11 para executar a API localmente.
- Docker e Docker Compose para iniciar a API com PostgreSQL, Redis e Vault.

## Início rápido

### Interface web

Para iniciar a interface sem subir os serviços Docker:

```bash
cd frontend
npm ci
npm run dev
```

O Vite disponibiliza a interface em `http://localhost:5173`. As telas que consultam dados da API usam `http://127.0.0.1:8000`.

### API e dependências locais

Copie o arquivo de ambiente:

```powershell
Copy-Item .env.example .env
```

Configure pelo menos as variáveis abaixo em `.env`:

```env
POSTGRES_USER=ledger
POSTGRES_PASSWORD=ledger_local
POSTGRES_DB=ledger
DATABASE_URL=postgresql+psycopg://ledger:ledger_local@ledger_db:5432/ledger
REDIS_URL=redis://ledger_redis:6379/0
SEED_DEV=true
SEED_EMAIL=dev@luisbank.local
SEED_PASSWORD=dev123
SEED_CPF=00000000000
SEED_NAME=Usuário de desenvolvimento
```

Na raiz do repositório, inicie a API e os serviços definidos como dependências no Compose:

```bash
docker compose up --build -d ledger_api
```

A API fica em `http://localhost:8000`. A documentação interativa fica em `http://localhost:8000/docs` e a verificação de saúde em `http://localhost:8000/health`.

## Configuração

| Variável | Uso |
| --- | --- |
| `DATABASE_URL` | Conexão da API com PostgreSQL |
| `REDIS_URL` | Cache e filas de tarefas |
| `SECRET_KEY` | Assinatura dos tokens de acesso |
| `ENCRYPTION_KEY` | Criptografia de dados sensíveis |
| `STRICT_SECURITY` | Exige configuração explícita das chaves de segurança |
| `SEED_DEV` | Cria usuário e conta de desenvolvimento na inicialização |
| `SEED_EMAIL`, `SEED_PASSWORD`, `SEED_CPF`, `SEED_NAME` | Dados do usuário de desenvolvimento |
| `KYC_REQUIRED_THRESHOLD` | Limite para exigir validação cadastral; padrão `5000` |
| `AML_LARGE_TX_THRESHOLD` | Limite para sinalização de transações; padrão `10000` |

Configure os valores locais em `.env`. O `.env.example` lista as variáveis disponíveis para a stack.

## API

As rotas centrais usam o prefixo `/ledger`. Exemplos:

| Método | Rota | Operação |
| --- | --- | --- |
| `POST` | `/ledger/auth/login` | Autenticação |
| `GET` | `/ledger/accounts/me` | Conta da sessão |
| `GET` | `/ledger/accounts/{id}/balance` | Consulta de saldo |
| `GET` | `/ledger/accounts/{id}/statement` | Extrato da conta |
| `POST` | `/ledger/transactions` | Depósito ou saque |
| `POST` | `/ledger/transfers` | Transferência entre contas |
| `POST` | `/ledger/pix/transfer` | Transferência Pix |
| `GET` | `/ledger/ledger/integrity` | Verificação de integridade do ledger |

Os domínios de cartões, empréstimos, investimentos, seguros e pagamentos expõem rotas próprias. Consulte `/docs` para ver os contratos e parâmetros disponíveis.

## Dados e operações

- O saldo é calculado a partir dos lançamentos do ledger e pode ser mantido em cache por até 60 segundos.
- O step-up de MFA usa o limite de 1.000 unidades monetárias definido no código.
- Os produtos de investimento de desenvolvimento são criados pelo seed quando `SEED_DEV=true`.
- Os dados usados pela camada analítica ficam separados no banco `warehouse_db`.

## Validação e CI

Para executar a suíte Python:

```bash
cd backend
pytest -q
```

O workflow em `.github/workflows/ci.yml` executa a suíte Python, Bandit, auditoria de dependências com `pip-audit` e build da imagem Docker da API.

## Documentação

- [SLOs](docs/slo.md)
- [Trade-offs](docs/tradeoffs.md)
- [Dicionário de dados](docs/data/DATA_DICTIONARY.md)
- [Consultas SQL de exemplo](docs/data/EXAMPLES.sql)
- [Dashboard Metabase](docs/data/metabase_dashboard.json)
- [Backend](backend/README.md)
- [Analytics](analytics/README.md)
- [Testes E2E](e2e/README.md)

## Interface web

![Portal institucional LuisBank](docs/images/luisbank-institucional-atual.png)
