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

---

## 🔴→🟢 Qizil lentani Copilot bilan tuzatish

### 1. Nima buzildi

`src/cart.js` dagi `getTotal()` (savatcha servisidagi hisob) ataylab o'zgartirildi:

```diff
- return Math.round(sum * (1 - discountPercent / 100));
+ return Math.round(sum * (1 - discountPercent / 10));
```

Push → lenta qizil: https://github.com/mvhda571/kitobshop/actions/runs/50778754322

### 2. Jurnal tahlili

| | |
|---|---|
| **Qadam** | `2) Test` (`npm test`) — keyingi `3) Lint` va `4) Build` o'tkazib yuborildi |
| **Fayl** | `tests/cart.test.js` |
| **Qator** | `21:32` → `expect(getTotal(cart, 10)).toBe(81000);` |
| **Test** | `cart › chegirmani qo'llaydi` |
| **Kutildi (Expected)** | `81000` |
| **Keldi (Received)** | `0` |

Mening xulosam: savatda 90 000 so'm (45 000 × 2). 10% chegirma bilan 81 000 bo'lishi kerak. `0` kelgani — `1 - 10/10 = 0` degani, ya'ni chegirma foizi 100 ga emas, 10 ga bo'linyapti. Demak, xato testda emas, `src/cart.js` dagi hisobda.

### 3. Copilot'ga so'rov (aynan shu matn)

> Repo mvhda571/kitobshop. CI'da Jest testi yiqildi. Jurnal: tests/cart.test.js:21:32, test "cart › chegirmani qo'llaydi": expect(getTotal(cart, 10)).toBe(81000) — Expected: 81000, Received: 0. Savatda 1-kitob (45000 so'm) x2 = 90000, 10% chegirma bilan 81000 bo'lishi kerak. Funksiya src/cart.js, 34-qator: return Math.round(sum * (1 - discountPercent / 10)); Xato qayerda va qanday tuzatish kerak? Testni o'zgartirmasdan, faqat kodni tuzatish taklifini ber.

**Copilot javobi (qisqacha):** xato `discountPercent / 10` qismida, foiz 100 ga bo'linishi kerak; `src/cart.js` dagi satrni `return Math.round(sum * (1 - discountPercent / 100));` ga o'zgartirish.

### 4. Taklifni tekshirish — ✅ QABUL QILINDI

Nega qabul qildim:
- Taklif jurnaldagi sababga aniq mos: `Received: 0` aynan `/10` tufayli chiqqan.
- Copilot testni o'zgartirishni emas, kodni tuzatishni taklif qildi — test to'g'ri (90 000 × 0.9 = 81 000).
- Qo'lda tekshirdim: `getTotal(cart, 10) = 81000`, `getTotal(cart, 0) = 90000`, `getTotal(cart, 100) = 0` — hammasi to'g'ri.
- Boshqa qismlarga (0–100 chegarasi tekshiruvi, `Math.round`) tegmaydi.

Agar Copilot testdagi `81000` ni `0` ga o'zgartirishni taklif qilganida — rad etgan bo'lardim, chunki bu xatoni tuzatmaydi, faqat yashiradi.

### 5. Natija

Tuzatildi → lenta yashil: https://github.com/mvhda571/kitobshop/actions/runs/50779219376
