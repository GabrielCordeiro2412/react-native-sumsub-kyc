#!/usr/bin/env node

const { spawn } = require('child_process');
const os = require('os');

console.log('🚀 Iniciando ambiente de desenvolvimento Sumsub KYC PoC...\n');

// Detecta o sistema operacional
const isWindows = os.platform() === 'win32';

// Função para iniciar um processo
function startProcess(command, args, label, color) {
  const colorCodes = {
    blue: '\x1b[34m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    reset: '\x1b[0m'
  };

  console.log(`${colorCodes[color]}[${label}] Iniciando...${colorCodes.reset}`);

  const proc = spawn(command, args, {
    shell: true,
    stdio: 'inherit'
  });

  proc.on('error', (error) => {
    console.error(`${colorCodes.red}[${label}] Erro: ${error.message}${colorCodes.reset}`);
  });

  proc.on('exit', (code) => {
    if (code !== 0) {
      console.log(`${colorCodes.yellow}[${label}] Processo encerrado com código ${code}${colorCodes.reset}`);
    }
  });

  return proc;
}

console.log('📋 Verificando se o prebuild foi executado...\n');

const fs = require('fs');
const path = require('path');

const androidPath = path.join(process.cwd(), 'android');
const iosPath = path.join(process.cwd(), 'ios');

const needsPrebuild = !fs.existsSync(androidPath) && !fs.existsSync(iosPath);

if (needsPrebuild) {
  console.log('⚠️  ATENÇÃO: Parece que você ainda não executou o prebuild!');
  console.log('');
  console.log('Para usar o SDK nativo do Sumsub, execute primeiro:');
  console.log('  npx expo prebuild');
  console.log('');
  console.log('Depois execute:');
  console.log('  npm run backend  (em um terminal)');
  console.log('  npm run android  (em outro terminal)');
  console.log('');
  process.exit(1);
}

console.log('✅ Prebuild detectado!\n');
console.log('📱 Iniciando backend...\n');

// Inicia o backend
const backend = startProcess('node', ['backend/server.js'], 'BACKEND', 'blue');

console.log('\n✨ Backend iniciado!');
console.log('\n📱 Para testar o app, execute em outro terminal:');
console.log('  npm run android  (para Android)');
console.log('  npm run ios      (para iOS - somente macOS)');
console.log('\n💡 Pressione Ctrl+C para parar o backend\n');

// Lida com sinais de encerramento
process.on('SIGINT', () => {
  console.log('\n\n🛑 Encerrando processos...');
  backend.kill();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n\n🛑 Encerrando processos...');
  backend.kill();
  process.exit(0);
});

