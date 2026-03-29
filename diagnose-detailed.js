const axios = require('axios');

const API_URL = 'http://localhost:3000/api';
const tests = [];

async function runTests() {
  console.log('🔍 PEDEUDI - Diagnóstico Detalhado de Status Codes\n');

  try {
    // Test 1: Login (should return 200)
    console.log('📝 Testando endpoints de autenticação...');
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@pedeudi.com',
      password: 'Test@123',
    });
    tests.push({
      name: 'POST /auth/login',
      expectedStatus: 200,
      actualStatus: loginResponse.status,
      passed: loginResponse.status === 200,
    });
    const token = loginResponse.data.data.token;

    const config = { headers: { Authorization: `Bearer ${token}` } };

    // Test 2: Create Restaurant (should return 201)
    console.log('📝 Testando endpoints de restaurantes...');
    const restaurantResponse = await axios.post(
      `${API_URL}/restaurants`,
      {
        name: 'Test Restaurant ' + Date.now(),
        description: 'Test restaurant',
        address: 'Test address',
        phone: '1234567890',
        cityId: 1,
        neighborhoodId: 1,
      },
      config
    ).catch(e => ({ status: e.response?.status }));
    tests.push({
      name: 'POST /restaurants',
      expectedStatus: 201,
      actualStatus: restaurantResponse.status,
      passed: restaurantResponse.status === 201,
    });

    // Test 3: Get Restaurants (should return 200)
    const getRestaurantsResponse = await axios.get(`${API_URL}/restaurants`, config);
    tests.push({
      name: 'GET /restaurants',
      expectedStatus: 200,
      actualStatus: getRestaurantsResponse.status,
      passed: getRestaurantsResponse.status === 200,
    });

    // Test 4: Get Cities (should return 200)
    console.log('📝 Testando endpoints de cidades...');
    const citiesResponse = await axios.get(`${API_URL}/cities`, config);
    tests.push({
      name: 'GET /cities',
      expectedStatus: 200,
      actualStatus: citiesResponse.status,
      passed: citiesResponse.status === 200,
    });

    // Test 5: Check CORS headers
    console.log('📝 Verificando headers CORS...');
    const corsCheck = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@pedeudi.com',
      password: 'Test@123',
    });
    const corsHeaders = {
      'access-control-allow-origin': corsCheck.headers['access-control-allow-origin'],
      'access-control-allow-credentials': corsCheck.headers['access-control-allow-credentials'],
    };
    const corsOk = corsHeaders['access-control-allow-origin'] === 'http://localhost:5173' || 
                   corsHeaders['access-control-allow-origin'] === '*';
    tests.push({
      name: 'CORS Headers',
      expectedStatus: 'Present',
      actualStatus: corsHeaders['access-control-allow-origin'] ? 'Present' : 'Missing',
      passed: corsOk,
    });

  } catch (error) {
    console.error('❌ Erro ao rodar testes:', error.message);
  }

  // Print results
  console.log('\n📊 Resultados dos Testes:\n');
  tests.forEach((test) => {
    const status = test.passed ? '✅' : '❌';
    console.log(`${status} ${test.name}`);
    console.log(`   Esperado: ${test.expectedStatus} | Recebido: ${test.actualStatus}`);
  });

  const passed = tests.filter(t => t.passed).length;
  const total = tests.length;
  console.log(`\n📈 Total: ${passed}/${total} testes passando`);

  if (passed === total) {
    console.log('\n✅ Todos os testes passaram! A aplicação está pronta!\n');
  } else {
    console.log('\n⚠️  Alguns testes falharam. Verifique os status codes acima.\n');
  }
}

runTests();
