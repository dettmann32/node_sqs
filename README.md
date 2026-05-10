# Node Messageria SQS

Simulador de filas SQS usando **LocalStack** + **Node.js** + **Express**. Interface web simples em JavaScript puro para enviar, receber e gerenciar mensagens em uma fila SQS local.

## Requisitos

- Node.js 18+
- Docker e Docker Compose

## Estrutura

```
├── docker-compose.yml          # LocalStack com serviço SQS
├── .env                        # Configurações AWS e da fila
├── package.json
├── src/
│   ├── index.js                # Servidor Express (ponto de entrada)
│   ├── config/
│   │   └── aws.js              # Cliente SQS configurado
│   ├── services/
│   │   └── sqs.js              # Operações com a fila SQS
│   └── routes/
│       └── queue.js            # Rotas da API REST
└── public/
    ├── index.html              # Página principal
    ├── style.css               # Estilos
    └── app.js                  # Lógica do frontend
```

## Como usar

### 1. Configure o ambiente

As variáveis já vêm com valores padrão no arquivo `.env`:

```env
PORT=3000
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=test
AWS_SECRET_ACCESS_KEY=test
AWS_ENDPOINT=http://localhost:4566
QUEUE_NAME=my-queue
```

### 2. Suba o LocalStack

```bash
docker compose up -d
```

Isso inicia o LocalStack com o serviço SQS na porta `4566`.

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie o servidor

```bash
npm start
# ou com hot-reload:
npm run dev
```

### 5. Acesse

Abra [`http://localhost:3000`](http://localhost:3000) no navegador.

## API REST

| Método | Rota                    | Descrição                    |
|--------|-------------------------|------------------------------|
| POST   | `/api/queue/send`       | Envia uma mensagem para fila |
| GET    | `/api/queue/receive`    | Recebe mensagens da fila     |
| POST   | `/api/queue/delete`     | Deleta uma mensagem          |
| POST   | `/api/queue/purge`      | Esvazia toda a fila          |

### Exemplos

```bash
# Enviar mensagem
curl -X POST http://localhost:3000/api/queue/send \
  -H "Content-Type: application/json" \
  -d '{"text": "hello world"}'

# Receber mensagens
curl http://localhost:3000/api/queue/receive

# Esvaziar fila
curl -X POST http://localhost:3000/api/queue/purge
```

## Interface web

A página principal oferece:

- **Enviar Mensagem** — campo de texto para enviar qualquer conteúdo (JSON ou texto plano)
- **Receber Mensagens** — busca mensagens pendentes na fila
- **Deletar** — remove uma mensagem individualmente
- **Esvaziar Fila** — remove todas as mensagens de uma vez

## Comandos disponíveis

```bash
npm start      # Inicia o servidor
npm run dev    # Inicia com hot-reload (node --watch)
```

## Parar o ambiente

```bash
# Parar o LocalStack
docker compose down

# Parar o servidor Express
Ctrl+C
```
