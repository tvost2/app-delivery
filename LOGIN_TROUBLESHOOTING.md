# 🔧 TROUBLESHOOTING LOGIN - PEDEUDI

## Erro ao Fazer Login - Solução Rápida

Se você está recebendo erro ao fazer login, siga estes passos:

---

## 1️⃣ Verificar se os Servidores Estão Rodando

### Backend
```bash
curl http://localhost:3000
```
Esperado: Resposta do servidor

Se não funcionar:
```bash
cd e:\sas\pedeudi-backend
npm run start:dev
```

### Frontend
Abra o navegador: `http://localhost:5173`

Se não funcionar:
```bash
cd e:\sas\pedeudi-frontend
npm run dev
```

---

## 2️⃣ Limpar Cache e LocalStorage

Se o login anterior deixou dados inconsistentes:

**No Console do Navegador (F12)**:
```javascript
// Cole no console e execute:
localStorage.clear()
sessionStorage.clear()
location.reload()
```

---

## 3️⃣ Verificar Credenciais

As contas de teste são:

```
Admin:
  Email: admin@pedeudi.com
  Senha: Test@123

Restaurante:
  Email: pizzaria@restaurant.com
  Senha: Test@123

Cliente:
  Email: customer1@pedeudi.com
  Senha: Test@123
```

**Certifique-se de digitar corretamente**, especialmente:
- Email com `.com` (não `.br` ou outro domínio)
- Senha com maiúscula no `T`: `Test@123` (não `test@123`)

---

## 4️⃣ Testar a API Diretamente

Se o frontend não conseguir fazer login, teste a API manualmente:

```bash
$body = @{ 
  email = "admin@pedeudi.com"
  password = "Test@123" 
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/auth/login" `
  -Method Post `
  -Body $body `
  -ContentType "application/json"
```

Resposta esperada:
```json
{
  "user": {
    "id": 13,
    "email": "admin@pedeudi.com",
    "role": "ADMIN"
  },
  "access_token": "eyJhbGc..."
}
```

Se não funcionar, o problema é no **Backend**.
Se funcionar, o problema é no **Frontend**.

---

## 5️⃣ Verificar Console do Navegador

**Abra F12** → **Console** e procure por:

### Erro de CORS
```
Access to XMLHttpRequest at 'http://localhost:3000/auth/login' 
from origin 'http://localhost:5173' has been blocked by CORS policy
```
**Solução**: Reinicie o backend

### Erro de Rede
```
Failed to fetch
GET http://localhost:3000/auth/login 404
```
**Solução**: Verifique se o backend está rodando

### Erro de Parsing
```
SyntaxError: Unexpected token < in JSON at position 0
```
**Solução**: Backend retornou HTML em vez de JSON (provavelmente erro)

---

## 6️⃣ Verificar Network (DevTools)

1. Abra **F12** → **Network**
2. Faça login
3. Procure por `auth/login` na lista
4. Clique nela
5. Veja a aba **Response**

### Se for 200 OK
```json
{
  "user": {...},
  "access_token": "..."
}
```
Frontend deveria funcionar. Se não, limpe cache (passo 2).

### Se for 401 Unauthorized
```json
{
  "message": "Email ou senha inválidos"
}
```
Verifique as credenciais (passo 3).

### Se for 500 Internal Server Error
Backend tem um erro. Veja os logs do backend.

---

## 7️⃣ Logs do Backend

Se o erro vem do backend, veja os logs:

```bash
# Terminal do backend mostra:
[Nest] XXXX - 28/03/2026, HH:MM:SS ERROR [...]
```

Procure por `ERROR` ou `UnauthorizedException`.

---

## 8️⃣ Reset Completo

Se nada funcionar, faça um reset completo:

### 1. Parar todos os processos
```bash
Get-Process | Where-Object { $_.ProcessName -eq "node" } | Stop-Process -Force
```

### 2. Limpar dependências
```bash
cd e:\sas\pedeudi-frontend
rm -r node_modules
npm install
npm run dev
```

### 3. Reiniciar backend
```bash
cd e:\sas\pedeudi-backend
npm run start:dev
```

### 4. Limpar browser
- Ctrl+Shift+Delete (ou Cmd+Shift+Delete no Mac)
- Marque: Cookies e dados de site
- Clique "Limpar dados"

---

## ✅ Checklist de Verificação

- [ ] Backend está rodando (http://localhost:3000)
- [ ] Frontend está rodando (http://localhost:5173)
- [ ] localStorage foi limpo
- [ ] Credenciais estão corretas
- [ ] API responde ao teste direto (curl/PowerShell)
- [ ] Network tab mostra status 200
- [ ] Console não tem erros de CORS
- [ ] Página recarregada (Ctrl+F5)

---

## 🆘 Se Ainda Não Funcionar

### Verifique cada passo:

1. **Backend rodando?**
   ```bash
   curl http://localhost:3000
   ```

2. **Banco de dados ok?**
   ```bash
   # Verifique se dev.db existe
   Test-Path e:\sas\pedeudi-backend\dev.db
   ```

3. **Conta existe no banco?**
   - Reseed database: `npx prisma db seed`

4. **JWT configurado?**
   - Backend deve ter `JWT_SECRET` no `.env`

---

## 📝 Solução Final (Nuclear Option)

Se absolutamente nada funcionar:

```bash
# 1. Parar tudo
Get-Process | Where-Object { $_.ProcessName -eq "node" } | Stop-Process -Force

# 2. Limpar banco
cd e:\sas\pedeudi-backend
rm dev.db

# 3. Recrear banco
npx prisma migrate dev --name init
npx prisma db seed

# 4. Reiniciar
npm run start:dev

# 5. Novo terminal
cd e:\sas\pedeudi-frontend
npm run dev

# 6. Limpar cache do navegador
# Ctrl+Shift+Delete → Limpar tudo

# 7. Tentar login novamente
# admin@pedeudi.com / Test@123
```

---

## 🎯 Resumen

| Problema | Solução |
|----------|---------|
| "Network Error" | Verifique backends |
| "CORS Error" | Reinicie backend |
| "Email ou senha inválidos" | Verifique credenciais |
| "Loading infinito" | F12 → Network → veja error |
| "Blank page" | Ctrl+F5 + localStorage.clear() |
| "Redirecionamento errado" | Limpe localStorage |

---

**Se precisar de mais ajuda, verifique os logs em tempo real!**

