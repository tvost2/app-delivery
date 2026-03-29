# 🎮 GUIA DE USO - PEDEUDI APP

## 🚀 Quick Start

### 1. Iniciar Backend
```bash
cd e:\sas\pedeudi-backend
npm run start:dev
```
Aguarde até ver: `Nest application successfully started`

### 2. Iniciar Frontend
```bash
cd e:\sas\pedeudi-frontend
npm run dev
```
Aguarde até ver: `VITE v5.4.21 ready`

### 3. Acessar
```
http://localhost:5173
```

---

## 👤 Contas de Teste Disponíveis

### Admin
```
Email: admin@pedeudi.com
Senha: Test@123
Acesso: Dashboard de Administração
```

### Donos de Restaurante
```
1. pizzaria@restaurant.com / Test@123
2. sushi@restaurant.com / Test@123
3. burger@restaurant.com / Test@123
Acesso: Painel do Restaurante
```

### Clientes
```
1. customer1@pedeudi.com / Test@123
2. customer2@pedeudi.com / Test@123
Acesso: Dashboard de Cliente
```

---

## 📱 Funcionalidades por Role

### 👨‍💼 ADMIN (admin@pedeudi.com)

#### Dashboard
- 📊 Ver estatísticas gerais
- 📈 Número de usuários, pedidos, subscrições
- 💰 Receita total

#### Gerenciar Restaurantes
- ✅ Aprovar restaurantes
- ❌ Rejeitar restaurantes
- 📋 Ver todos os restaurantes
- 📍 Filtrar por status

#### Gerenciar Dados
- 🏙️ Cidades
- 🏘️ Bairros
- 👥 Usuários
- 💳 Subscrições

---

### 🍽️ RESTAURANT OWNER (pizzaria@restaurant.com)

#### Meu Restaurante
- 📝 Ver informações do restaurante
- 📸 Foto/Logo
- 📍 Localização (Cidade/Bairro)
- ⭐ Avaliação

#### Cardápio
- ➕ Adicionar produtos
- ✏️ Editar produtos
- 🗑️ Remover produtos
- 🏷️ Organizar categorias

#### Pedidos
- 📦 Ver pedidos em tempo real
- ✅ Aceitar pedido
- 🚚 Marcar como enviado
- 📞 Comunicar-se com cliente

#### Subscrição
- 📋 Ver plano ativo
- ⬆️ Fazer upgrade
- ❌ Cancelar
- 💳 Histórico de pagamentos

---

### 👥 CUSTOMER (customer1@pedeudi.com)

#### Descobrir Restaurantes
- 🔍 Buscar por nome
- 🏪 Filtrar por categoria
- 📍 Filtrar por localização
- ⭐ Ver avaliações

#### Fazer Pedido
- 🛒 Adicionar itens ao carrinho
- 💬 Adicionar observações
- 🏠 Endereço de entrega
- 💳 Escolher forma de pagamento

#### Meus Pedidos
- 📍 Rastrear em tempo real
- 💬 Chat com restaurante
- 👁️ Histórico de pedidos
- ⭐ Avaliar

#### Subscrição
- 📋 Ver plano (se houver)
- 💳 Fazer upgrade
- ❌ Cancelar

---

## 🧪 Testes Recomendados

### Test 1: Login
```
1. Abra http://localhost:5173
2. Clique em "Entrar"
3. Use: admin@pedeudi.com / Test@123
4. Verifique redirecionamento para /admin/dashboard
```

### Test 2: Admin Dashboard
```
1. Faça login como admin
2. Verifique carregamento de estatísticas
3. Abra Console (F12) para ver requests
4. Verifique token no localStorage:
   localStorage.getItem('token')
```

### Test 3: Admin - Restaurantes
```
1. Vá para "Restaurantes" no menu admin
2. Veja lista de restaurantes
3. Teste "Aprovar" um restaurante
4. Teste "Rejeitar" um restaurante
```

### Test 4: Subscrição (Stripe)
```
1. Faça login como customer
2. Vá para "Planos"
3. Selecione um plano
4. Será redirecionado ao Stripe (teste)
5. Use cartão: 4242 4242 4242 4242
   Exp: 12/25, CVC: 123
6. Confirme pagamento
```

### Test 5: WebSocket
```
1. Abra two tabs do navegador
2. Tab 1: Faça login como pizzaria@restaurant.com
3. Tab 2: Faça login como customer1@pedeudi.com
4. Tab 2: Crie um pedido
5. Tab 1: Veja pedido aparecer em tempo real
```

---

## 🔍 Verificações Técnicas

### Verificar Token JWT
```javascript
// No Console do Navegador (F12)
localStorage.getItem('token')
localStorage.getItem('user')
```

### Verificar Chamadas API
```
1. Abra DevTools (F12)
2. Vá para Network
3. Faça uma ação (login, buscar dados)
4. Veja as requisições
5. Verificar headers: Authorization: Bearer {token}
```

### Ver Erros
```
1. Console (F12) → Console
2. Veja logs e erros
3. Network → Ver status 401 se token expirar
```

---

## ⚙️ Configurações Backend

### Variáveis de Ambiente
Arquivo: `e:\sas\pedeudi-backend\.env`

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="sua_chave_secreta"
JWT_EXPIRATION="7d"
STRIPE_SECRET_KEY="sua_chave_stripe"
NODE_ENV="development"
```

### Portas
- Backend: 3000
- Frontend: 5173
- Database: SQLite (dev.db)

---

## 🛠️ Troubleshooting

### Erro: "Backend não está respondendo"
```bash
# Verifique se está rodando
curl http://localhost:3000

# Se não: reinicie
npm run start:dev
```

### Erro: "Login não funciona"
```bash
# Verifique se existe a conta
# Use uma das contas de teste listadas acima
```

### Erro: "Token expirado"
```bash
# Limpe o localStorage
localStorage.clear()

# Faça login novamente
```

### Erro: "CORS error"
```bash
# Verifique se backend está respondendo
curl -H "Origin: http://localhost:5173" http://localhost:3000

# Reinicie ambos os servidores
```

### Erro: "Database locked"
```bash
# Feche todas as conexões do backend
# Aguarde 5 segundos
# Reinicie: npm run start:dev
```

---

## 📊 Endpoints Úteis para Testar

### Com cURL (abra um terminal separado)

#### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@pedeudi.com\",\"password\":\"Test@123\"}"
```

#### Listar Restaurantes
```bash
curl http://localhost:3000/restaurants
```

#### Listar Cidades (Admin)
```bash
curl http://localhost:3000/admin/cities \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📚 Rotas Disponíveis

### Público (sem autenticação)
- `GET /` - Health check
- `POST /auth/login` - Login
- `POST /auth/register` - Registro
- `GET /restaurants` - Listar restaurantes
- `GET /restaurants/:id` - Detalhes restaurante
- `GET /cities` - Listar cidades

### Autenticado (precisa de token)
- `GET /restaurants/dashboard/my` - Meu restaurante
- `POST /restaurants` - Criar restaurante
- `GET /orders` - Meus pedidos
- `POST /orders` - Criar pedido
- `GET /subscriptions/my-subscription` - Minha subscrição
- E mais...

### Admin Only
- `GET /admin/stats` - Estatísticas
- `GET /admin/restaurants` - Todos os restaurantes
- `PATCH /admin/restaurants/:id/approve` - Aprovar
- `PATCH /admin/restaurants/:id/reject` - Rejeitar
- E mais...

---

## 🎯 Fluxo Completo de Teste

### Cenário 1: Admin verifica estatísticas
```
1. Login como admin@pedeudi.com
2. Acessa /admin/dashboard
3. Vê: usuários, pedidos, restaurantes, receita
4. Acessa /admin/restaurants
5. Vê lista de restaurantes
6. Testa "Aprovar" um restaurante
```

### Cenário 2: Cliente faz um pedido
```
1. Login como customer1@pedeudi.com
2. Acessa /dashboard
3. Vê restaurantes disponíveis
4. Clica em um restaurante
5. Adiciona items ao carrinho
6. Finaliza pedido
7. Vê status em tempo real
```

### Cenário 3: Dono de restaurante aceita pedido
```
1. Login como pizzaria@restaurant.com
2. Acessa /restaurant/dashboard
3. Vê novo pedido chegando (WebSocket)
4. Clica "Aceitar"
5. Marca como "Em preparação"
6. Marca como "Enviado"
7. Cliente vê atualização em tempo real
```

---

## 💡 Dicas

1. **Abra 2 navegadores**: Um como customer, outro como restaurante
2. **Use DevTools**: F12 para ver network e console
3. **Teste WebSocket**: Veja mensagens aparecerem em tempo real
4. **Verifique localStorage**: Seus dados estão lá!
5. **Limpe cache**: Ctrl+F5 se houver problemas
6. **Check CORS**: Se der erro, verifique backend/frontend ports

---

## 📞 Suporte

Se algo não funcionar:
1. Verifique se ambos os servidores estão rodando
2. Veja Console (F12) do navegador
3. Veja terminal backend para errors
4. Limpe localStorage: `localStorage.clear()`
5. Reinicie ambos os servidores
6. Tente com uma conta diferente

---

**Divirta-se usando o PEDEUDI! 🍕🍜🍔**
