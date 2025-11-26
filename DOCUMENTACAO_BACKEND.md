# 📋 Documentação do Backend - Integração Sumsub KYC

## 🎯 Visão Geral

O backend é responsável por gerar **access tokens** do Sumsub para autenticar os usuários no SDK mobile. Ele faz a comunicação segura com a API do Sumsub usando autenticação HMAC.

---

## 📦 Dependências Necessárias

```json
{
  "express": "^5.1.0",
  "axios": "^1.13.2",
  "cors": "^2.8.5",
  "crypto": "built-in" // Módulo nativo do Node.js
}
```

---

## 🔐 Credenciais do Sumsub

Você precisará de:

- **App Token**: Token de aplicação fornecido pelo Sumsub (ex: `sbx:...`)
- **Secret Key**: Chave secreta para assinatura HMAC (fornecida apenas uma vez)

**⚠️ Importante:** Armazene essas credenciais de forma segura (variáveis de ambiente, secrets manager, etc.)

---

## 🔌 Endpoints

### 1. `POST /api/generate-token`

Gera um access token do Sumsub para um usuário iniciar o fluxo de KYC.

#### Request Body:
```json
{
  "userId": "string (opcional)" // ID único do usuário no seu sistema
}
```

**Se `userId` não for fornecido**, o backend gera automaticamente um ID único.

#### Response (Sucesso):
```json
{
  "success": true,
  "token": "_act-xxxxx-xxxxx-xxxxx",
  "userId": "user_1234567890_abc123"
}
```

#### Response (Erro):
```json
{
  "success": false,
  "error": {
    "code": 401,
    "errorCode": 4003,
    "errorName": "app-token-signature-mismatch",
    "description": "Request signature mismatch"
  }
}
```

#### Fluxo Interno:
1. Cria um **applicant** no Sumsub via `POST /resources/applicants`
2. Gera um **access token** via `POST /resources/accessTokens/sdk`
3. Retorna o token para o frontend

---

### 2. `GET /health`

Health check do servidor.

#### Response:
```json
{
  "status": "ok",
  "message": "Backend Sumsub KYC está rodando"
}
```

---

## 🔒 Autenticação com Sumsub

O backend usa **HMAC-SHA256** para assinar todas as requisições à API do Sumsub.

### Estrutura da Assinatura:

```
signature = HMAC-SHA256(
  secretKey,
  timestamp + method + path + body
)
```

### Headers Necessários:

```javascript
{
  'Content-Type': 'application/json',
  'X-App-Token': 'seu-app-token',
  'X-App-Access-Ts': 'timestamp-em-segundos',
  'X-App-Access-Sig': 'assinatura-hmac-hex'
}
```

### Exemplo de Implementação:

```javascript
function createSignature(method, url, timestamp, body = null) {
  const data = timestamp + method.toUpperCase() + url + (body ? body : '');
  return crypto
    .createHmac('sha256', SECRET_KEY)
    .update(data)
    .digest('hex');
}
```

---

## 📝 Parâmetros Importantes

### Endpoint: Criar Applicant
- **URL**: `POST /resources/applicants?levelName=basic-kyc-poc`
- **Body**: `{ externalUserId: "string" }`
- **Query Param**: `levelName` = nome do nível de verificação configurado no Sumsub

### Endpoint: Gerar Access Token
- **URL**: `POST /resources/accessTokens/sdk`
- **Body**: 
  ```json
  {
    "userId": "string",
    "levelName": "basic-kyc-poc",
    "ttlInSecs": 600
  }
  ```
- **ttlInSecs**: Tempo de vida do token em segundos (padrão: 600 = 10 minutos)

---

## 🏗️ Estrutura Recomendada

### Variáveis de Ambiente:
```env
SUMSUB_APP_TOKEN=sbx:seu-token-aqui
SUMSUB_SECRET_KEY=sua-chave-secreta-aqui
SUMSUB_BASE_URL=https://api.sumsub.com
PORT=3000
```

### Estrutura de Arquivos:
```
backend/
├── server.js              # Servidor principal
├── routes/
│   └── sumsub.routes.js   # Rotas do Sumsub
├── services/
│   └── sumsub.service.js  # Lógica de comunicação com Sumsub
├── utils/
│   └── signature.js      # Funções de assinatura HMAC
└── .env                   # Variáveis de ambiente
```

---

## ⚠️ Pontos de Atenção

### 1. **Timestamp Sincronizado**
- O timestamp deve estar sincronizado com o servidor do Sumsub
- Diferenças maiores que 1 minuto podem causar falhas
- Use `Math.floor(Date.now() / 1000)` para timestamp em segundos

### 2. **Body da Requisição**
- O body deve ser **exatamente** como será enviado
- Use `JSON.stringify()` para garantir formato consistente
- Para requisições sem body, use string vazia `''`

### 3. **Tratamento de Erros**
- Sempre trate erros de rede e da API do Sumsub
- Logs detalhados ajudam no debug
- Retorne mensagens de erro claras para o frontend

### 4. **Segurança**
- **NUNCA** exponha `SECRET_KEY` no frontend
- Use HTTPS em produção
- Valide e sanitize inputs do usuário
- Implemente rate limiting

---

## 🔄 Fluxo Completo

```
1. Frontend → POST /api/generate-token { userId? }
   ↓
2. Backend cria applicant no Sumsub
   ↓
3. Backend gera access token
   ↓
4. Backend retorna { token, userId }
   ↓
5. Frontend usa token para iniciar SDK
```

---

## 📚 Referências

- **API Sumsub**: https://docs.sumsub.com/reference
- **Autenticação**: https://docs.sumsub.com/reference/authentication
- **Gerar Access Token**: https://docs.sumsub.com/reference/generate-access-token

---

## ✅ Checklist de Implementação

- [ ] Instalar dependências (express, axios, cors)
- [ ] Configurar variáveis de ambiente
- [ ] Implementar função de assinatura HMAC
- [ ] Criar endpoint `/api/generate-token`
- [ ] Criar endpoint `/health`
- [ ] Implementar tratamento de erros
- [ ] Adicionar logs para debug
- [ ] Configurar CORS (se necessário)
- [ ] Testar com credenciais do Sumsub
- [ ] Implementar rate limiting
- [ ] Configurar HTTPS em produção

---

**Versão:** 1.0  
**Última atualização:** Baseado no backend simulado da PoC

