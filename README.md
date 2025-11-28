# 📘 Mini Social Media API

## Teknolojiler
- Node.js (Express.js)
- MongoDB (Mongoose)
- JWT Authentication
- Bcrypt
- Express middleware (CORS, Morgan)

## Kurulum

1. Depoyu klonlayın:
```bash
git clone https://github.com/furkanuzundev/mini-social-media-task.git
```

2. Proje dizinine gidin:
```bash
cd mini-social-media-task
```

3. Bağımlılıkları yükleyin:
```bash
npm install
```

4. `.env` dosyasını oluşturun ve içine:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

5. Sunucuyu başlatın:
```bash
npm run dev
```

Sunucu `http://localhost:5000` üzerinde çalışacaktır.

---

## 📂 Endpoint Listesi

### Auth

| Method | Endpoint            | Açıklama           |
|--------|---------------------|------------------|
| `POST` | `/api/auth/register`| Kullanıcı kaydı  |
| `POST` | `/api/auth/login`   | Kullanıcı girişi |

### Post

| Method   | Endpoint         | Açıklama                 | Yetki |
|----------|------------------|--------------------------|-------|
| `POST`   | `/api/posts`     | Yeni post oluştur        | Evet  |
| `GET`    | `/api/posts `    | Tüm postları listele     | Hayır |
| `PUT`    | `/api/posts/:id` | Post güncelle            | Evet  |
| `DELETE` | `/api/posts/:id` | Post sil                 | Evet  |

### Comment

| Method   | Endpoint                | Açıklama                       | Yetki |
|----------|-------------------------|--------------------------------|-------|
| `POST`   | `/api/comments `        | Yorum oluştur                  | Evet  |
| `GET`    | `/api/comments/:postId` | Bir postun yorumlarını listele | Evet  |
| `DELETE` | `/api/comments/:id`     | Yorum sil                      | Evet  |

---

## Örnek İstekler

### 1. Kayıt
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "email": "test@test.com",
  "password": "123456"
}
```

### 2. Giriş
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "test@test.com",
  "password": "123456"
}
```

### 3. Post Oluşturma
```http
POST /api/posts
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Test Postu",
  "content": "Bu bir test postudur."
}
```

### 4. Post Listeleme
```http
GET /api/posts
```

### 5. Yorum Yapma
```http
POST /api/comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "postId": "6929a782ec1e354a83367c73",
  "content": "Bu bir test yorumudur."
}
```

### 6. Yorumları Listeleme
```http
GET /api/comments/6929a782ec1e354a83367c73
Authorization: Bearer <token>
```

### 7. Yorum Silme
```http
DELETE /api/comments/6929aba7ec1e354a83367c85
Authorization: Bearer <token>