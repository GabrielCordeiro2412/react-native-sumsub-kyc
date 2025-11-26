# 🔐 React Native Sumsub KYC Integration

Integração completa do Sumsub KYC (Know Your Customer) para aplicativos React Native usando Expo.

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Expo CLI instalado globalmente (`npm install -g expo-cli`)
- Conta no Sumsub com credenciais de API
- Android Studio (para Android) ou Xcode (para iOS)

## 🚀 Instalação

1. **Clone o repositório:**
```bash
git clone <seu-repositorio>
cd poc
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure as variáveis de ambiente:**
```bash
cp .env.example .env
```

4. **Edite o arquivo `.env` com suas credenciais do Sumsub:**
```env
SUMSUB_APP_TOKEN=seu-app-token-aqui
SUMSUB_SECRET_KEY=sua-secret-key-aqui
SUMSUB_LEVEL_NAME=basic-kyc-poc
```

> ⚠️ **Importante:** Nunca compartilhe seu arquivo `.env` ou faça commit dele no Git. Ele já está no `.gitignore`.

## 🏃 Como Executar

### 1. Preparar o projeto (primeira vez):
```bash
npx expo prebuild
```

### 2. Iniciar o backend:
```bash
npm run backend
```

O backend estará rodando em `http://localhost:3000`

### 3. Iniciar o app (em outro terminal):

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

## 📱 Funcionalidades

- ✅ Integração nativa com Sumsub Mobile SDK
- ✅ Customização de tema (cores, fontes, border radius)
- ✅ Suporte a múltiplos idiomas
- ✅ Geração automática de access tokens
- ✅ Backend Node.js para comunicação segura com API Sumsub

## 🎨 Customização

As customizações do tema estão em `config/sumsub-theme.config.ts`:

- **Cores dos botões:** `#523D8F` (roxo)
- **Texto dos botões:** Branco
- **Border radius:** 100% (totalmente arredondado)
- **Fonte:** Rubik (configurada automaticamente)

## 📁 Estrutura do Projeto

```
poc/
├── app/                    # Telas do app (Expo Router)
├── backend/                # Servidor Node.js/Express
│   └── server.js          # API para gerar tokens Sumsub
├── config/                 # Configurações
│   └── sumsub-theme.config.ts
├── services/               # Serviços do app
│   └── sumsub.service.ts  # Integração com Sumsub SDK
├── assets/                 # Recursos (fontes, imagens)
└── .env                    # Variáveis de ambiente (não commitado)
```

## 🔧 Variáveis de Ambiente

| Variável | Descrição | Obrigatória |
|----------|-----------|-------------|
| `SUMSUB_APP_TOKEN` | Token de aplicação do Sumsub | ✅ Sim |
| `SUMSUB_SECRET_KEY` | Chave secreta para assinatura HMAC | ✅ Sim |
| `SUMSUB_BASE_URL` | URL base da API (padrão: https://api.sumsub.com) | ❌ Não |
| `SUMSUB_LEVEL_NAME` | Nome do nível de verificação (padrão: basic-kyc-poc) | ❌ Não |
| `PORT` | Porta do backend (padrão: 3000) | ❌ Não |

## 📚 Documentação

- [Documentação do Sumsub](https://docs.sumsub.com/)
- [Sumsub React Native Module](https://docs.sumsub.com/docs/react-native-module)
- [SDK Customization](https://docs.sumsub.com/docs/sdk-customization)

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## 📄 Licença

Este projeto é open source e está disponível sob a licença MIT.

## ⚠️ Avisos

- **Nunca** faça commit do arquivo `.env` no Git
- Mantenha suas credenciais do Sumsub seguras
- Use variáveis de ambiente em produção
- O backend deve estar rodando para o app funcionar

## 🆘 Troubleshooting

### Backend não inicia
- Verifique se as variáveis `SUMSUB_APP_TOKEN` e `SUMSUB_SECRET_KEY` estão definidas no `.env`
- Verifique se a porta 3000 está disponível

### SDK não carrega
- Execute `npx expo prebuild` antes de rodar o app
- Verifique se o backend está rodando

### Erro de autenticação
- Verifique se as credenciais do Sumsub estão corretas
- Confirme que o `SUMSUB_LEVEL_NAME` corresponde ao nível configurado no painel do Sumsub
