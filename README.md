# KitobShop 📚

[![CI](https://github.com/mvhda571/kitobshop/actions/workflows/ci.yml/badge.svg)](https://github.com/mvhda571/kitobshop/actions/workflows/ci.yml)

Kitob do'koni savatchasi — GitHub Actions CI lentasi (pipeline) amaliyoti.

🌐 **Sayt:** https://kitobshop-indol.vercel.app

## Lenta (pipeline)

`install → test → lint → build`

| Qadam   | Buyruq          | Nima qiladi                         |
|---------|-----------------|-------------------------------------|
| install | `npm ci`        | Paketlarni lock fayl bo'yicha o'rnatadi |
| test    | `npm test`      | Jest testlari                        |
| lint    | `npm run lint`  | ESLint (`no-unused-vars` = error)    |
| build   | `npm run build` | esbuild → `dist/index.js`            |

Biror qadam qizil bo'lsa, keyingi qadamlar o'tkazib yuboriladi (skipped).

## Lokal ishga tushirish

```bash
npm install
npm test
npm run lint
npm run build
npx serve dist   # brauzerda ochish
```

## Run linklari

- 🔴 Qizil run (lint xatosi, build o'tkazib yuborilgan): https://github.com/mvhda571/kitobshop/actions/runs/50259402671
- 🟢 Yashil run (tuzatilgandan keyin): https://github.com/mvhda571/kitobshop/actions/runs/50259544875
