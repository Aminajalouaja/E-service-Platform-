# Test Steps After Fixes

## 1. Start Server
```bash
npm run dev
```
Expected:
```
MySQL Connected ✅
Server running on port 5000
```

## 2. Test Login
**POST** `http://localhost:5000/api/auth/login`
```json
{
  "email": "test@example.com",
  "motDePasse": "password"
}
```
Expected: 200 + token + user data

## 3. Test Notifications (if data exists)
**GET** `http://localhost:5000/api/notifications` (with Authorization: Bearer TOKEN)

Server fixed, login restored! 🚀
