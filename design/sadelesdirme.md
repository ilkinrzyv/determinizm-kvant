# Alətlərin sadələşdirilməsi — təklif (müəllifin qərarını gözləyir)

Oxucu: elm fəlsəfəsi üzrə magistr, müdafiə komissiyası, fəlsəfəçi həmkarlar. Sual: hər alət arqumentə xidmət edir,
yoxsa fizikanı nümayiş etdirir?

**Dəyişməyən:** dissertasiyanın mətni və düsturları (kitabda 14 ayrıca, ~13 sətir içi düstur: hamısı müəllifindir və
kvant fəlsəfəsi üçün zəruridir). Fizika testləri də qalır: sadələşdirmə yalnız görünüşü dəyişir, hesablamanı yox.
Şəklin yerini tutan alətlər (Şəkil 1–4) çıxarılmır.

**Ölçü:** 40 alət, 27 sürgü. Ağırlıq 1, 3, 4, 5-ci addımlardadır (fizika tərəfi); 6–8-ci addımların alətləri artıq
konseptualdır.

## Yenidən baxış: qapalı kartdan sonra (2026-12-05)

Alətlər indi susmaya görə qapalı kartdır (63df933): kitabın səhifəsində kart 180–230 px tutur, alət yalnız açanda
bütün ekranı tutur. Bu, aşağıdakı təklifin bir hissəsini artıq həll edib.

- **Ümumi addımın 1-ci bəndi lazım deyil** («Necə işlədilir» və «İşarələr» qatlansın):
  - kompüterdə (≥ 900 px) izah, işarələr və nəticə alətin yanında ayrıca sütundadır, heç nəyi uzatmır;
  - telefonda «Necə işlədilir» onsuz da qatlanır; «İşarələr» 0–140 px tutur və alətin altındadır.
- **Telefon, 375×667, açıq alət.** Şəkil, idarə paneli və göstəricilər 38 alətdən 23-də bir ekrana sığır. Sığmayan 15:
  - cədvəldə ◐ / ○ olan 5 alət: `iki-yariq`, `chsh`, `dekogerensiya`, `everett` (◐), `blox` (○). Sadələşdirmə
    bunları qısaldar. `blox`, `dekogerensiya`, `everett` ekranı 30 px-dən az aşır;
  - ✓ «saxla» olan 10 alət: `matris-2x2`, `tarix`, `ikili`, `dord-yol`, `cedvel`, `xerite`, `ekvivalentlik`, `irade`,
    `arqument`, `movqe`. Bunlar siyahı, sxem və cədvəllərdir; pəncərənin içində sürüşür. Sadələşdirmə onları
    qısaltmır.
- **Nəticə.** Sadələşdirmə artıq telefon problemi üçün zəruri deyil. Sual yalnız oxucu üçündür: fəlsəfəçi fikri
  dərhal görsün, fizika detalları «Ətraflı»da qalsın. Qərar müəllifindir.

## Hamısına aid bir addım

`sims/lib/ui.js` → `frame()`:

1. ~~Susmaya görə yalnız «Nəyi izah edir» və «Nəticə» açıq; «Necə işlədilir» və «İşarələr» qatlanır.~~ Qapalı kart
   bunu əvəz etdi (yuxarıya bax).
2. Standart **«Ətraflı»** qatı: alət hansı sürgü və göstəricilərin oraya keçdiyini işarələyir, qat bağlı açılır.
   Fəlsəfəçi fikri dərhal görür, fizikaya maraq göstərən qatı açır.

## Cədvəl

✓ **Saxla** — olduğu kimi qalır · ◐ **Sadələşdir** — əsas şəkil görünür, detallar «Ətraflı»ya keçir ·
○ **Qalereya** — oxuma axınından çıxır (```` ```sim ```` bloku silinir), `sims/` qalereyasında qalır

| # | Bölmə | Alət | Təklif | Görünən qalır | «Ətraflı»ya keçir / qeyd |
|---|---|---|---|---|---|
| 1 | üz | `lovhe` İki yarıq lövhəsi | — | — | üz səhifədən çıxarıldı (müəllifin qərarı, 2026-12-07) |
| 2 | üz | `marsrut` Səkkiz addım | ✓ | hamısı | |
| 3 | 1.1 | `laplas` Laplas demonu | ◐ | bilyard, «zamanı geri çevir», xəta seçimi (10⁻⁹) | `t` sürgüsü; zaman, demonun xətası, başlanğıc xəta göstəriciləri. Ontoloji / epistemik fərqin əsas aləti |
| 4 | 1.2 | `dunyalar` W və W′ | ◐ | «Deterministik / Stoxastik qanun» seçimi, dünyaların xətləri | `t₀` və «Dünya sayı» sürgüləri; W(t₀) − W′(t₀), max \|W − W′\| göstəriciləri. Montague–Erman tərifi fəlsəfi mərkəzdir |
| 5 | 1.4 | `xaos` Deterministik, amma proqnozlaşdırılmaz | ◐ | iki ikiqat rəqqas yan-yana, ayrılma | bucaq və 10^k sürgüləri; Δθ, proqnoz üfüqü. `lorenz` ilə eyni fikri deyir: ikisindən rəqqas qalsın, daha intuitivdir |
| 6 | 1.4 | `parcalanma` Tək atom təsadüfi, nümunə dəqiq | ◐ | tək atom və nümunə yan-yana | «Atom sayı» sürgüsü; beş göstərici (N/N₀, T / proqnoz…). Dissertasiyanın əsas fikrini ilk dəfə göstərir |
| 7 | 1.4 | `matris-2x2` Determinizm × proqnoz (Şəkil 1) | ✓ | hamısı | konseptual 2×2 |
| 8 | 1.6 | `tezlik` Tezlik ½-ə yaxınlaşır | ◐ | tezlik xətti; nəticədə «bu, ehtimalın nə olduğunu demir» önə çıxır | n, σ = 1/(2√n). Tezlik yaxınlaşması beş alətdə təkrarlanır; burada fəlsəfi çərçivədə ilk dəfədir |
| 9 | 2 | `tarix` Antik zərurətdən kvant inqilabına | ✓ | hamısı | |
| 10 | 2.3 | `norton` Nortonun günbəzi | ◐ | günbəz, kürə, bir başlanğıcdan çoxlu gələcək | `T` sürgüsü; t, r(t), r″, √r göstəriciləri. Norton (2008) fəlsəfə məqaləsidir, alət qalır; mətndəki r″ = √r toxunulmur |
| 11 | 2.3 | `lorenz` Lorenz attraktoru | ○ | — | `xaos` ilə eyni fikir; 3D attraktor, döndərmə, e^0,9 fəlsəfi oxucuya yeni fikir vermir. Lorenz adı mətndə və `matris-2x2`-də qalır |
| 12 | 3 | `stern-gerlax` Stern–Gerlax təcrübəsi | ◐ | maqnit, iki ləkə (heç vaxt arada deyil), nəticə axını, ↑ tezliyi | θ sürgüsü, ardıcıl maqnitlər (SG z / x), cos²(θ/2) proqnozu. 3-cü addımın öz nümunəsidir; Born \|α\|² yoxlaması burada qalır |
| 13 | 3.3 | `blox` Blox sferası | ○ | — | 3D sfera, H ∝ σz rejimləri, beş göstərici. Eyni fikri (U deterministik, R təsadüfi) `ikili` (3.6) konseptual verir |
| 14 | 3.4 | `born` Born qaydası | ○ | — | `stern-gerlax` ilə eynidir (θ → ↑ tezliyi → \|α\|²); 3.4-ün 50% nümunəsi `stern-gerlax`-da θ = 90°-dir |
| 15 | 3.6 | `ikili` U və R zaman oxunda | ✓ | hamısı | 3-cü addımın fəlsəfi nəticəsi |
| 16 | 3.7 | `qeyri-mueyyenlik` Dalğa paketi | ◐ | dar paket ↔ geniş impuls, bir sürgü | forma seçimi; Δx, Δp, Δx·Δp/ħ, ölçmələrdən hesablanan. Bölmənin fəlsəfi fikri (üç oxunuş, determinizmi təkzib etmir) alətdə yoxdur: nəticə cümləsinə əlavə etmək olar — müəllifin qərarı |
| 17 | 3.8 | `iki-yariq` Tək elektron interferensiyası | ◐ | elektronlar bir-bir, ekran, histoqram, 4 kadr, «Detektor D» (zolaqlar solur) | d, a sürgüləri; λL/d, kontrast V (proqnoz / ölçülən); güllə / dalğa rejimləri (video artıq göstərir). İndi ən ağır alətdir |
| 18 | 4.1 | `olcme` Ölçmə problemi addım-addım | ✓ | hamısı | altı addım mətnin öz sözləridir |
| 19 | 4.2 | `pisik` Şrödingerin pişiyi | ◐ | qutu, dörd interpretasiyanın oxunuşu | t / T sürgüsü; amplitudalar, p(t) (yüngül dəyişiklik) |
| 20 | 4.3 | `modlin` Modlinin trilemması (Şəkil 2) | ✓ | hamısı | |
| 21 | 4.4 | `dekogerensiya` Dekogerensiya | ◐ | toqquşmalar artdıqca interferensiyanın sönməsi; «bütövlükdə hələ superpozisiya» (nəyi həll edir, nəyi etmir) | üç sürgü; \|ρ₀₁\|, Tr ρ², sıxlıq matrisi |
| 22 | 5.1 | `epr` EPR | ✓ | hamısı | |
| 23 | 5.3 | `korrelyasiya` E(θ) = −cos θ | ○ | — | `chsh` ilə eyni nəticə (2 və 2,83); E(θ) mətndə düstur kimi var |
| 24 | 5.3 | `chsh` CHSH oyunu | ◐ | Alisa və Bob oyunu, «Lokal model / Kvant cütlər», S göstəricisi: ≤ 2 və 2,83 | 16 lokal cədvəl, Bob +1 tezlikləri (siqnalsızlıq), cüt sayı. 2 və 2,83 görünən qalmalıdır |
| 25 | 5.4 | `eksperimentler` Bell eksperimentləri | ✓ | hamısı | tarixi, konseptual |
| 26 | 5.5 | `dord-yol` Dörd yol (Şəkil 3) | ✓ | hamısı | |
| 27 | 5.6 | `peres-mermin` Doqquz ədəd, altı şərt | ✓ | hamısı | tapmacadır, düstur yox; Koxen–Spekker fəlsəfi cəhətdən əsasdır |
| 28 | 6.2 | `bom` Bom trayektoriyaları | ✓ | hamısı | determinizmin ən aydın şəkli; üç göstərici istəsəniz «Ətraflı»ya keçər |
| 29 | 6.3 | `everett` Everett budaqlanması | ◐ | budaqlanan ağac, «mən hansı budaqdayam?» | n, p sürgüləri; sayla / çəki ilə orta tezlik. «30% nə deməkdir» sualı fəlsəfidir, nəticədə qalır |
| 30 | 6.4 | `grw` GRW | ✓ | hamısı | 10¹⁶ s, 10⁻⁷ s mətnin öz rəqəmləridir və arqumentin özüdür |
| 31 | 6.7 | `retro` Retrokauzallıq | ✓ | hamısı | |
| 32 | 6.8 | `cedvel` Müqayisəli cədvəl | ✓ | hamısı | |
| 33 | 6.8 | `xerite` İnterpretasiyalar xəritəsi (Şəkil 4) | ✓ | hamısı | |
| 34 | 6.9 | `ekvivalentlik` Empirik ekvivalentlik | ✓ | hamısı | natamam müəyyənlik — elm fəlsəfəsinin mərkəzi mövzusu, ən uyğun alətlərdən |
| 35 | 7.2 | `irade` İradə azadlığı xəritəsi | ✓ | hamısı | |
| 36 | 7.3 | `zaman` Zamanın üç modeli | ✓ | hamısı | |
| 37 | 7.6 | `demon-taleyi` Laplas demonunun taleyi | ✓ | hamısı | |
| 38 | 8 | `uc-seviyye` Üç səviyyəli nəticə | ✓ | hamısı | |
| 39 | 8 | `arqument` Arqument xəritəsi | ✓ | hamısı | |
| 40 | 8 | `movqe` Mövqe seçici | ✓ | hamısı | |

**Yekun:** ✓ 23 · ◐ 13 · ○ 4. Video (`iki-yariq`, 3.8) qalır: orada yalnız \|ψ\|² və P₁ + P₂ var, hər ikisi sözlə
izah olunur.

## İş ardıcıllığı (təsdiqdən sonra)

1. `frame()`-də «Ətraflı» qatı — bir dəyişiklik, ◐ alətlər onu işlədir.
2. ○ dörd alət: kitabdan ```` ```sim ```` blokları çıxır, `aletler.md`-də «qalereya» qeydi; testlər qalır.
3. ◐ on üç alət: hər birində «Ətraflı»ya keçən sürgü və göstəricilər işarələnir; telefonda və qalereyada yoxlanır.
