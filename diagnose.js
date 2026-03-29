#!/usr/bin/env node

/**
 * PEDEUDI - Login Diagnostic Script
 * Use este script para diagnosticar problemas de login
 * 
 * Uso: node diagnose.js
 */

const http = require('http');

console.log('\n🔍 PEDEUDI - Diagnóstico de Login\n');
console.log('Verificando status dos servidores...\n');

// Test Backend
function testBackend() {
  return new Promise((resolve) => {
    const req = http.get('http://localhost:3000', (res) => {
      console.log('✅ Backend está rodando na porta 3000');
      console.log(`   Status: ${res.statusCode}`);
      resolve(true);
    });

    req.on('error', (err) => {
      console.log('❌ Backend NÃO está rodando na porta 3000');
      console.log(`   Erro: ${err.message}`);
      resolve(false);
    });
  });
}

// Test Frontend
function testFrontend() {
  return new Promise((resolve) => {
    const req = http.get('http://localhost:5173', (res) => {
      console.log('✅ Frontend está rodando na porta 5173');
      console.log(`   Status: ${res.statusCode}`);
      resolve(true);
    });

    req.on('error', (err) => {
      console.log('❌ Frontend NÃO está rodando na porta 5173');
      console.log(`   Erro: ${err.message}`);
      resolve(false);
    });
  });
}

// Test Login API
function testLoginAPI() {
  return new Promise((resolve) => {
    const postData = JSON.stringify({
      email: 'admin@pedeudi.com',
      password: 'Test@123'
    });

    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/auth/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        if (res.statusCode === 200) {
          try {
            const json = JSON.parse(data);
            if (json.access_token && json.user) {
              console.log('✅ Login API está funcionando');
              console.log(`   User: ${json.user.email}`);
              console.log(`   Role: ${json.user.role}`);
              console.log(`   Token: ${json.access_token.substring(0, 20)}...`);
              resolve(true);
            } else {
              console.log('⚠️  Login API retornou resposta inesperada');
              console.log(`   Response: ${data}`);
              resolve(false);
            }
          } catch (e) {
            console.log('❌ Login API retornou JSON inválido');
            console.log(`   Response: ${data}`);
            resolve(false);
          }
        } else if (res.statusCode === 401) {
          console.log('⚠️  Login API retornou 401 Unauthorized');
          console.log(`   Verifique as credenciais`);
          resolve(false);
        } else {
          console.log(`❌ Login API retornou status ${res.statusCode}`);
          console.log(`   Response: ${data}`);
          resolve(false);
        }
      });
    });

    req.on('error', (err) => {
      console.log('❌ Erro ao chamar Login API');
      console.log(`   Erro: ${err.message}`);
      resolve(false);
    });

    req.write(postData);
    req.end();
  });
}

// Main
async function main() {
  const backendOk = await testBackend();
  console.log('');
  const frontendOk = await testFrontend();
  console.log('');
  const loginOk = backendOk ? await testLoginAPI() : null;

  console.log('\n📊 Resumo:\n');
  console.log(`Backend:        ${backendOk ? '✅' : '❌'}`);
  console.log(`Frontend:       ${frontendOk ? '✅' : '❌'}`);
  console.log(`Login API:      ${loginOk === null ? '⏭️' : loginOk ? '✅' : '❌'}`);

  console.log('\n💡 Próximos passos:\n');

  if (!backendOk) {
    console.log('1. Inicie o backend:');
    console.log('   cd e:\\sas\\pedeudi-backend');
    console.log('   npm run start:dev\n');
  }

  if (!frontendOk) {
    console.log('2. Inicie o frontend:');
    console.log('   cd e:\\sas\\pedeudi-frontend');
    console.log('   npm run dev\n');
  }

  if (backendOk && frontendOk && loginOk) {
    console.log('✅ Tudo está funcionando!');
    console.log('   Acesse: http://localhost:5173');
    console.log('   Email: admin@pedeudi.com');
    console.log('   Senha: Test@123\n');
  }
}

main();
