# ramy-wedding
1. شغّل الشيت: Extensions > Apps Script > الصق Code.gs > غيّر SECRET لو حبيت (الافتراضي `ramy-amira`) > Deploy > Web app (Execute as: Me, Access: Anyone) وانسخ الرابط.
2. انسخ `.env.example` لـ `.env.local` واملاه، وبعدها `npm i && npm run dev`.
3. على Vercel: اسم المشروع `ramy-wedding` وحط الـ 3 Environment Variables (`APPS_SCRIPT_URL`, `SCRIPT_SECRET`, `VIEW_PASSWORD`).
   - الباسورد الافتراضي في الكود لصفحة الرسايل هو `ramy2026` (ويفضل تعديله من `VIEW_PASSWORD` على Vercel).
4. صفحة العريس والعروسة: `/messages`
