# 📘 Mini Sosyal Medya API

**Teknolojiler:** Node.js (Express.js) + MongoDB
**Süre:** 3 gün
**Platform:** GitHub (public repo, düzenli commit bekleniyor)

---

## 🎯 Amaç

Express ve MongoDB kullanarak temel CRUD işlemleri, kullanıcı yönetimi ve JWT kimlik doğrulamasını göstermek.

---

## 🚀 Genel Özellikler

* Kullanıcı kayıt & giriş
* Gönderi oluşturma, listeleme, güncelleme, silme
* Gönderilere yorum ekleme
* JWT ile koruma

---

## 📂 Endpointler

### Auth

| Method | Route       | Açıklama                 |
| ------ | ----------- | ------------------------ |
| `POST` | `/register` | Yeni kullanıcı oluşturur |
| `POST` | `/login`    | Giriş yapar, JWT döner   |

---

### Posts

| Method   | Route        | Açıklama                                |
| -------- | ------------ | --------------------------------------- |
| `GET`    | `/posts`     | Tüm gönderileri getir                   |
| `POST`   | `/posts`     | Yeni gönderi oluştur (giriş gerektirir) |
| `PUT`    | `/posts/:id` | Gönderiyi güncelle (sadece sahibi)      |
| `DELETE` | `/posts/:id` | Gönderiyi sil (sadece sahibi)           |

Gönderi örneği:

```json
{
  "text": "Bugün kod yazmaya başladım ☕"
}
```

---

### Comments

| Method | Route                 | Açıklama                           |
| ------ | --------------------- | ---------------------------------- |
| `GET`  | `/posts/:id/comments` | Gönderiye ait yorumları getir      |
| `POST` | `/posts/:id/comments` | Yeni yorum ekle (giriş gerektirir) |

Yorum örneği:

```json
{
  "content": "Çok iyi gidiyorsun 👍"
}
```

---

## 🧱 Veri Modelleri

### User

```js
{
  username: String,
  email: String,
  password: String // bcrypt ile hash
}
```

### Post

```js
{
  author: ObjectId, // User referansı
  text: String,
  createdAt: Date
}
```

### Comment

```js
{
  post: ObjectId,   // Post referansı
  author: ObjectId, // User referansı
  content: String,
  createdAt: Date
}
```

---

## 🔐 Kurallar

* Giriş yapılmadan sadece `GET /posts` kullanılabilir.
* Diğer tüm işlemler JWT token ile korunmalıdır.
* Parolalar `bcrypt` ile hashlenmelidir.

---

## 🧰 Teknik Gereklilikler

* `.env` dosyasıyla yapılandırma
* Global error handler
* `async/await` kullanımı
* `README.md` içermeli:

  * Kurulum adımları
  * Endpoint listesi
  * Örnek istekler
