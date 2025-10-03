
# Маргилан — Vercel (статический сайт + функции)
- Статика в `/public` (index.html, place.html, стили, JSON).
- Серверлес-функции: `/api/img` (прокси картинок), `/api/qrcode` (QR).

Деплой через веб-интерфейс Vercel:
1) Создайте пустой репозиторий на GitHub → Upload files → перетащите файлы из этого архива (включая папки `public`, `api`, `package.json`, `vercel.json`).
2) На vercel.com: New Project → Import Git Repository → выберите репозиторий.
3) Framework Preset: **Other**. Output Directory: **public**. Build Command — пусто.
4) Deploy. Публичный адрес будет вида `https://<имя>.vercel.app/`.

Если захотите добавить свои домены для фото — правим список в `api/img.js` (ALLOWED).
