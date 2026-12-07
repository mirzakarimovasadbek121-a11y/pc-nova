# NOVA_PC — Professional Kompyuterlar Internet-Do'koni

## 1. Loyihani kompyuterda ishga tushirish
1. Loyiha papkasiga kiring: `cd NOVA_PC`
2. Statik qismini mahalliy serverda ishga tushiring (masalan: `npx serve .` yoki `python3 -m http.server 3000`).
3. Serverless API (`/api/order`, `/api/auth`) ni to'liq test qilish uchun Vercel CLI ishlating:
   ```bash
   npm i -g vercel
   vercel dev
   ```

## 2. GitHub'ga yuklash
```bash
git init
git add .
git commit -m "feat: initialize NOVA_PC e-commerce store"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/NOVA_PC.git
git push -u origin main
```
> Eslatma: `.env` va maxfiy tokenlar hech qachon GitHub'ga yuklanmaydi (`.gitignore` orqali bloklangan).

## 3. Vercel'ga ulash
1. [vercel.com](https://vercel.com) saytiga kiring va **Add New -> Project** tugmasini bosing.
2. GitHub'dagi `NOVA_PC` repozitoriyasini tanlang va **Import** qiling.
3. Har safar `main` branch'ga yangi `git push` qilganingizda Vercel avtomatik deploy qiladi.

## 4. Telegram bot yaratish
1. Telegram'da `@BotFather` botini oching.
2. `/newbot` buyrug'ini yuboring.
3. Bot nomini va `@nova_pc_order_bot` kabi foydalanuvchi nomini kiriting.

## 5. BOT_TOKEN olish
`@BotFather` sizga `123456789:AAH...` ko'rinishidagi token beradi. Uni maxfiy saqlang va frontend kodiga yozmang.

## 6. CHAT_ID olish
1. Buyurtmalar keladigan guruh yoki shaxsiy chat yarating va botni guruhga qo'shing (yoki botga `/start` yuboring).
2. `@userinfobot` yoki `https://api.telegram.org/bot<BOT_TOKEN>/getUpdates` orqali `chat.id` qiymatini oling.

## 7. Vercel Environment Variables'ga token va ID kiritish
1. Vercel Dashboard -> **NOVA_PC** loyihasi -> **Settings** -> **Environment Variables**.
2. Quyidagi o'zgaruvchilarni qo'shing:
   - `TELEGRAM_BOT_TOKEN` = `bu_yerga_bot_token`
   - `TELEGRAM_CHAT_ID` = `bu_yerga_chat_id`
   - `SUPABASE_URL` = `https://your-project.supabase.co`
   - `SUPABASE_ANON_KEY` = `your_supabase_anon_key`
3. O'zgaruvchilarni saqlagach, **Deployments -> Redeploy** qiling.

## 8. Buyurtmani Telegram botga yuborishni tekshirish
1. Saytda istalgan kompyuterni savatchaga qo'shing.
2. Savatchani ochib ism, telefon raqami va manzilni kiriting.
3. **Buyurtma berish (Telegram)** tugmasini bosing.
4. Buyurtma `api/order.js` orqali tekshirilib, Telegram chatga `NOVA_PC — YANGI BUYURTMA` formatida yuboriladi.

## 9. Supabase registratsiya tizimini sozlash
1. [supabase.com](https://supabase.com) da yangi loyiha yarating.
2. **Project Settings -> API** bo'limidan **Project URL** va **anon public** kalitini oling.
3. Ularni Vercel Environment Variables (`SUPABASE_URL`, `SUPABASE_ANON_KEY`) ga kiriting.
4. Saytdagi **Registratsiya / Login** oynasi `/api/auth` endpointi orqali haqiqiy foydalanuvchilarni ro'yxatdan o'tkazadi va tizimga kiritadi.
