# Backend API Sözleşmesi

| Method | Endpoint | Amaç | Başarılı | Hata | Durum |
|---|---|---|---|---|---|
| GET | /health | Sunucu ve DB durumu | 200 | — | çalışıyor |
| GET | /events | Listeyi getir | 200 | — | çalışıyor |
| GET | /events?search=&category= | Arama ve kategori filtresi | 200 | — | çalışıyor |
| GET | /events/upcoming | Yaklaşan etkinlikler (tarihe göre sıralı) | 200 | — | çalışıyor |
| GET | /events/:id | Tek etkinlik | 200 | 404 | çalışıyor |
| POST | /events | Yeni etkinlik | 201 | 400 | çalışıyor |
| PATCH | /events/:id | Güncelle | 200 | 400, 404 | çalışıyor |
| DELETE | /events/:id | Sil | 204 | 404 | çalışıyor |

## Status Codes
- **200**: Tamam
- **201**: Oluşturuldu
- **204**: İçerik yok
- **400**: Eksik/yanlış veri
- **404**: Bulunamadı

## Hata Formatı
```json
{
  "error": {
    "message": "Event not found"
  }
}