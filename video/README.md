# Videolar (Remotion)

Dissertasiya üçün videolar və kadrlar, kitabın öz görünüşündə: kağız fonu, Laplas xətti (mavi), Born nöqtələri
(narıncı), Fraunces / Newsreader / JetBrains Mono şriftləri (`../fonts`-dan birbaşa götürülür).

```bash
cd video
npm ci
npm run dev      # Remotion Studio (brauzerdə önizləmə və redaktə)
npm run still    # out/giris.png — bir kadr
npm run render   # out/giris.mp4 — bütün video
npm run lint     # eslint + tsc
```

- `src/Root.tsx` — kompozisiyaların siyahısı (hazırda: `Giris`, 1920×1080, 30 fps, 8 san).
- `src/Giris.tsx` — giriş kartı: başlıq, alt başlıq, fiqur.
- `src/Fiqur.tsx` — Laplas xətti və böyüyən Born buludu (bir əyridən yaradılır).
- `src/fonts.ts` — şriftlər, `design/tokens.css` ilə eyni alt dəstlər.

`out/` və `node_modules/` git-ə düşmür. Remotion 3 nəfərə qədər komanda üçün pulsuzdur.
