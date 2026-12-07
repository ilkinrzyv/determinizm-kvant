# İllüstrasiyalar və alətlər — iş planı

★ əsas (ilk növbə) · ◆ docx-dəki statik şəklin interaktiv əvəzi · `sims/<ad>.js` fayl adı · ✓ hazır

Quruluş (fəlsəfəçi oxucu üçün, 7373ac9): **A** açar, situasiyalar arasında keçid (`view`) · **H** hekayə, açılanda
situasiyaları özü göstərir (`story`) · **D** «Dayan» (`onplay`) · **Ə** «Ətraflı», fizika detalları (`ui.more`).
Suallar (`ask`) `marsrut`-dan başqa hamısında var.

Sadələşdirmə təklifi (2026-12-05) bağlandı, fayl silindi (köhnə mətn: `git show abc6eb9:design/sadelesdirme.md`):
«sadələşdir» bəndi «Ətraflı» qatı ilə edildi. «Qalereya» bəndi (`lorenz`, `blox`, `born`, `korrelyasiya` kitabdan
çıxsın) edilmədi, alətlər kitabda qalır; müəllifin qərarı gözlənir ([`novbeti.md`](novbeti.md)).

Texnika: Canvas 2D, SVG, KaTeX. Xarici qrafik kitabxanası yoxdur; 3D (Blox sferası, Lorenz, Stern–Gerlax) üçün
`sims/lib/proj3d.js`. Hər alətin fizikası `build/test/physics.test.mjs`-də yoxlanır.

| # | Bölmə | Alət | Fayl | Quruluş | Vəziyyət |
|---|---|---|---|---|---|
| 1 | üz | İki yarıq lövhəsi (xətt + nöqtə) | ~~`lovhe`~~ |  | çıxarıldı (müəllifin qərarı, 2026-12-07) |
| 2 | üz | Səkkiz addım marşrutu | `marsrut` | — | ✓ |
| 3 | 1.1 | Laplas demonu, "zamanı geri çevir" | `laplas` | A H D Ə | ✓ |
| 4 | 1.2 | W, W′ dünyaları: üst-üstə və ya budaqlanma | `dunyalar` | A Ə | ✓ |
| 5 | 1.4 ◆ | Determinizm × proqnoz 2×2, xanalarda mini-animasiya | `matris-2x2` | Ə | ✓ |
| 6 | 1.4 ★ | Xaos: iki ikiqat rəqqas, Δ₀ = 10⁻⁶, log-fərq qrafiki | `xaos` | A H D Ə | ✓ |
| 7 | 1.4 | Radioaktiv nümunə: tək atom təsadüfi, N(t) dəqiq | `parcalanma` | A H D Ə | ✓ |
| 8 | 1.6 | Tezliyin ½-ə yaxınlaşması | `tezlik` | A H D Ə | ✓ |
| 9 | 2 | Zaman şkalası (antik → 1935) | `tarix` | A | ✓ |
| 10 | 2.3 | Nortonun günbəzi, r = (t−T)⁴/144 | `norton` | A H D Ə | ✓ |
| 11 | 2.3 | Lorenz attraktoru (3D proyeksiya) | `lorenz` | A H D Ə | ✓ |
| 12 | 3 | Stern–Gerlax sxemi | `stern-gerlax` | A H D Ə | ✓ |
| 13 | 3.4 ★ | Born qaydası: vektor, \|α\|²/\|β\|² kvadratları, histoqram | `born` | A H Ə | ✓ |
| 14 | 3.3 | Blox sferası: deterministik fırlanma + "ölç" | `blox` | Ə | ✓ |
| 15 | 3.6 | İkili nəzəriyyə: U və R zaman oxunda | `ikili` | A H D Ə | ✓ |
| 16 | 3.7 | Dalğa paketi, Δx·Δp ≥ ħ/2 | `qeyri-mueyyenlik` | A H Ə | ✓ |
| 17 | 3.8 ★ | İki yarıq: yan görünüş + histoqram, yol məlumatı D (V = √(1 − D²)), kadrlar 10…10 000, güllə / dalğa / elektron | `iki-yariq` | A H D Ə | ✓ |
| 18 | 4.1 | Ölçmə problemi addım-addım (dolaşıq göstərici) | `olcme` | Ə | ✓ |
| 19 | 4.2 | Şrödingerin pişiyi, interpretasiyaya görə | `pisik` | A H Ə | ✓ |
| 20 | 4.3 ◆★ | Modlinin trilemması | `modlin` | A H | ✓ |
| 21 | 4.4 | Dekogerensiya: sıxlıq matrisi | `dekogerensiya` | A H Ə | ✓ |
| 22 | 5.1 | EPR ssenarisi | `epr` | A H | ✓ |
| 23 | 5.3 ★★ | CHSH oyunu: lokal strategiya ≤ 2, kvant 2√2 (+ siqnalsızlıq, superdeterminizm rejimləri) | `chsh` | A H D Ə | ✓ |
| 24 | 5.3 | E(θ) = −cos θ və lokal model | `korrelyasiya` | Ə | ✓ |
| 25 | 5.4 | Eksperimentlər 1972–2022 və boşluqlar | `eksperimentler` | — | ✓ |
| 26 | 5.5 ◆ | Bell pozulmasından sonra dörd yol | `dord-yol` | A H | ✓ |
| 27 | 5.6 ★ | Peres–Mermin kvadratı (KS-in sadə forması) | `peres-mermin` | Ə | ✓ |
| 29 | 6.2 ★ | Bom trayektoriyaları iki yarıqda | `bom` | Ə | ✓ |
| 30 | 6.3 | Everett budaqlanması | `everett` | Ə | ✓ |
| 31 | 6.4 | GRW: 1 vs 10²³ hissəcik | `grw` | A H Ə | ✓ |
| 33 | 6.7 | Retrokauzallıq: işıq konusu | `retro` | A H Ə | ✓ |
| 34 | 6.8 | Müqayisəli cədvəl, süzgəc | `cedvel` | — | ✓ |
| 35 | 6.8 ◆ | İnterpretasiyalar xəritəsi (determinizm × lokallıq) | `xerite` | A H | ✓ |
| 36 | 6.9 | Empirik ekvivalentlik: eyni histoqram, üç izah | `ekvivalentlik` | A H D Ə | ✓ |
| 37 | 7.2 | İradə azadlığı xəritəsi | `irade` | — | ✓ |
| 38 | 7.3 | Zamanın üç modeli | `zaman` | A H D Ə | ✓ |
| 39 | 7.6 | Laplas demonunun taleyi | `demon-taleyi` | A H | ✓ |
| 40 | 8 | Üç səviyyəli nəticə | `uc-seviyye` | — | ✓ |
| 41 | 8 | Arqument xəritəsi | `arqument` | A | ✓ |
| 42 | 8 ★ | Mövqe seçici (A / B) | `movqe` | — | ✓ |
| 43–44 | Əlavə | Lüğət, ədəbiyyat (interfeys, alət deyil): kənar qeydlər + `edebiyyat.html` | app |  | ✓ |

(28 siqnalsızlıq və 32 superdeterminizm — `chsh`-in rejimləridir.)

## Videolar (Remotion, `video/`)

Alətdən əvvəl izah videosu: `video/src/<ad>/`, render `cd video && npm run render:<ad>` → `book/video/<ad>.mp4` (+ `.jpg`
afişa), mətndə ```` ```video <ad> ```` bloku. Fizikası `video/test/` (`npm test`).

| # | Bölmə | Video | Ad | Vəziyyət |
|---|---|---|---|---|
| V1 | 3.8 ★ | İki yarıq: güllələr, dalğa (interferensiya), elektronlar bir-bir, yol məlumatı (92 san) | `iki-yariq` | ✓ |
