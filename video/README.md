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
npm test         # iki yarıq videosunun fizikası (test/model.test.mjs)
npm run render:iki-yariq && npm run poster:iki-yariq   # → ../book/video/, sonra saytı yenidən qurun
```

- `src/Root.tsx` — kompozisiyaların siyahısı: `Giris` (8 san), `IkiYariq` (92 san; 3.8-dəki alətdən əvvəl).
- `src/iki-yariq/` — iki yarıq videosu: `model.ts` (fizika: |ψ₁ + ψ₂|², |ψ₁|² + |ψ₂|², Born seçimi), səhnələr
  (`Aparat`, `Dalga` + `DalgaUst`, `Qayda`, `Ekran`, `Yekun`), mətn və vaxt cədvəli `IkiYariq.tsx`-də.
- `src/Giris.tsx` — giriş kartı: başlıq, alt başlıq, fiqur.
- `src/Fiqur.tsx` — Laplas xətti və böyüyən Born buludu (bir əyridən yaradılır).
- `src/fonts.ts` — şriftlər, `design/tokens.css` ilə eyni alt dəstlər.

`out/` və `node_modules/` git-ə düşmür. Remotion 3 nəfərə qədər komanda üçün pulsuzdur.
