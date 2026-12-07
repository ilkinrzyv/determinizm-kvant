# 2-ci addım. Tarixi fon: antik zərurətdən kvant inqilabına

Determinizm və indeterminizm mübahisəsi antik atomistlərdən başlayır; kvant fizikası onu metafizikadan laboratoriyaya keçirdi. Bu addım göstərir ki, klassik fizika da tam deterministik deyildi və kvant fizikasının yeniliyi ehtimalın fundamental səviyyəyə daxil olmasıdır.

```sim tarix
```

## 2.1. Antik dövr: zərurət və "meyl"

- **Levkipp və Demokrit (e.ə. V əsr):** hər şey atomların zəruri hərəkəti ilə baş verir. Levkippə aid fraqmentə görə, heç nə təsadüfən olmur, hər şey bir əsasa görə və zərurətlə baş verir.
- **Epikür (e.ə. 341–270) və Lukretsi (e.ə. I əsr):** atomlar vaxtaşırı, heç bir səbəb olmadan cüzi yayınma — *clinamen* — edir. Lukretsinin "Şeylərin təbiəti haqqında" poemasının II kitabında bu yayınma həm dünyanın yaranmasını, həm də iradə azadlığını izah edir. Bu, fiziki indeterminizmin tarixdə ilk sistemli versiyasıdır və o, məhz azadlığı xilas etmək üçün irəli sürülmüşdü.
- **Stoiklər (Xrisipp, e.ə. III əsr):** universal determinizm (tale) qəbul edilir, lakin insan razılığının daxili səbəb kimi rolunu saxlayan azadlıq anlayışı da qorunur. Bu, kompatibilizmin ilk formalarından biridir.
- **Aristotel:** "Şərh haqqında" əsərinin 9-cu fəslində gələcək təsadüfi hadisələr problemini ("sabah dəniz döyüşü olacaq") qaldırır və məntiqi determinizmə qarşı çıxır.

Maraqlıdır ki, iki min ildən çox sonra kvant təsadüfü yenidən iradə azadlığı ilə əlaqələndirildi, Epikürə qarşı irəli sürülən etiraz isə eynilə yeni formada geri qayıtdı (bax: 7.2).

## 2.2. Yeni dövr: mexaniki dünya mənzərəsi

- **Spinoza ("Etika", 1677, I hissə, 29-cu teorem):** təbiətdə təsadüfi heç nə yoxdur; hər şey ilahi təbiətin zərurətindən irəli gəlir.
- **Leybnis ("Monadologiya", 1714, §32):** kafi əsas prinsipi — heç bir fakt kafi əsas olmadan mövcud deyil.
- **Nyuton ("Prinsiplər", 1687):** hərəkət tənlikləri ikinci tərtib diferensial tənliklərdir; mövqe və sürət verildikdə trayektoriya adətən birmənalı müəyyən olunur.
- **Laplas (1814):** bu mənzərənin ən radikal ifadəsi — "demon".
- **Kant ("Xalis ağlın tənqidi", 1781):** üçüncü antinomiya təbiət səbəbiyyəti ilə azadlıq arasındakı ziddiyyəti göstərir. Kantın həlli belədir: fenomenlər dünyası deterministikdir, azadlıq isə noumenal səviyyədə mümkündür.

## 2.3. Klassik fizikanın özündə determinizmin çatları

Klassik fizika populyar təsəvvürdə olduğu qədər deterministik deyil. Bu nəticə kvant müzakirəsi üçün vacibdir: determinizm "klassik norma", indeterminizm isə "kvant istisnası" deyil.

**Nortonun günbəzi (John Norton, 2008).** Xüsusi formalı günbəzin zirvəsində sükunətdə duran kürə Nyuton qanunlarına görə istənilən T anında, heç bir səbəb olmadan, istənilən istiqamətdə sürüşməyə başlaya bilər. Uyğun vahidlərdə hərəkət tənliyi və onun həlləri belədir:

$$\frac{d^{2}r}{dt^{2}} = \sqrt{r},\quad\quad r(t) = \left\{ \begin{matrix}
0, & t \leq T \\
\frac{(t - T)^{4}}{144}, & t \geq T
\end{matrix} \right.$$

::: {.izah sim="norton"}
Sözlə
:   Günbəzin zirvəsindəki kürənin təcili zirvədən məsafənin kvadrat kökünə bərabərdir. Bu tənliyin həlli yeganə deyil: kürə ya həmişə sükunətdə qalır, ya da istənilən T anında özbaşına hərəkətə başlayır.

Simvollar
:   - $r$ — kürənin günbəz səthi boyunca zirvədən məsafəsi.
    - $\frac{d^{2}r}{dt^{2}}$ — təcil: məsafənin zamana görə ikinci törəməsi.
    - $\sqrt{r}$ — günbəzin formasından gələn qüvvə (uyğun vahidlərdə): zirvədə sıfırdır, uzaqlaşdıqca böyüyür.
    - $T$ — hərəkətin başladığı an; ixtiyaridir.
    - $\frac{(t - T)^{4}}{144}$ — T anından sonrakı yol: yavaş başlayır, sonra sürətlənir.

Nümunə
:   Həll yoxlanılır: $r = (t - T)^{4}/144$ üçün təcil $(t - T)^{2}/12$-dir, $\sqrt{r}$ də $(t - T)^{2}/12$-dir. T = 2 seçilsə, t = 8 anında kürə zirvədən 9 vahid uzaqdadır; T = 5 seçilsə, eyni anda cəmi 81/144 ≈ 0,56 vahid. Bu həllərin hamısı, $r(t) = 0$ da, eyni başlanğıcdan çıxır: zirvədə sükunət.

Determinizm üçün
:   Klassik Nyuton qanunu burada Montequ–Erman tərifini (1.2) pozur: eyni vəziyyətdən sonsuz sayda gələcək çıxır. Səbəb r = 0 nöqtəsində Lipşits şərtinin ödənməməsidir.
:::

Burada T ixtiyaridir; r(t) = 0 da həll olduğu üçün eyni başlanğıc şərtdən sonsuz sayıda gələcək çıxır. Səbəb budur ki, tənliyin sağ tərəfi r = 0 nöqtəsində Lipşits şərtini ödəmir və həllin yeganəlik teoremi işləmir.

```sim norton
```

**Toqquşmasız sinqulyarlıqlar.** Erman (1986) sonsuzluqdan heç bir səbəb olmadan peyda olan cisimləri "kosmik işğalçılar" adlandırmışdı. Zhihong Xia (1992) belə ssenarinin Nyuton qravitasiyasında riyazi cəhətdən mümkün olduğunu sübut etdi: beş cisimdən biri sonlu zamanda sonsuz uzaqlığa qaça bilər, zaman geriyə çevrildikdə isə sonsuzluqdan "səbəbsiz" gəlir.

**Deterministik xaos.** Anri Puankare (Henri Poincaré) 1890-cı ildə üç cisim problemində, Lorenz isə 1963-cü ildə atmosfer modelində göstərdi ki, determinizm saxlanılsa da, proqnoz itə bilər.

```sim lorenz
```

**Statistik mexanika.** Lüdviq Bolsman (Ludwig Boltzmann) və Ceyms Maksvellin (James Clerk Maxwell) qaz nəzəriyyəsində ehtimal fundamental deyildi. Mikroskopik səviyyə deterministik qəbul edilir, ehtimal isə milyardlarla molekulun vəziyyətini bilməməyimizi ifadə edirdi.

Nəticə: XIX əsrin sonunda ehtimal fizikada geniş istifadə olunurdu, lakin həmişə məlumatsızlığın ifadəsi kimi. Kvant fizikasının yeniliyi ehtimalın ilk dəfə fundamental, aradan qaldırıla bilməyən səviyyədə meydana çıxmasıdır.

## 2.4. Kvant inqilabı (1900–1935)

Kvant nəzəriyyəsinin yaranması determinizm baxımından aşağıdakı mərhələlərdən keçdi:

| İl | Hadisə | Determinizm üçün əhəmiyyəti |
|-------|------------------------|------------------------------------------|
| 1900 | M. Plank: enerjinin kvantlanması | Təbiətdə diskretlik ideyası |
| 1902 | E. Rezerford və F. Soddi: radioaktiv çevrilmə qanunu | Fərdi atomun parçalanma anı heç bir məlum səbəblə müəyyən olunmur |
| 1905 | A. Eynşteyn: işıq kvantları | Dalğa–hissəcik ikiliyinin başlanğıcı |
| 1913 | N. Bor: atom modeli və kvant sıçrayışları | Elektronun nə vaxt və hansı orbitə sıçrayacağı izah olunmur |
| 1917 | A. Eynşteyn: spontan şüalanma | Eynşteyn elementar proseslərin vaxtının və istiqamətinin "təsadüfə" buraxılmasını nəzəriyyənin zəif cəhəti sayırdı |
| 1925 | V. Heyzenberq: matris mexanikası | Yalnız müşahidə olunan kəmiyyətlərə əsaslanan nəzəriyyə |
| 1926 | E. Şrödinger: dalğa tənliyi | Halın deterministik təkamül tənliyi |
| 1926 | M. Born: statistik interpretasiya | Ehtimal fundamental qanuna çevrilir |
| 1927 | V. Heyzenberq: qeyri-müəyyənlik münasibətləri | Laplasın "dəqiq bilinən indiki an" fərziyyəsi sual altına düşür |
| 1927 | Beşinci Solvey konqresi | Bor–Eynşteyn debatının başlanğıcı |
| 1932 | C. fon Neyman: "Kvant mexanikasının riyazi əsasları" | Gizli parametrlərin "mümkünsüzlüyü" iddiası (sonradan əsassız çıxdı) |
| 1935 | Eynşteyn–Podolski–Rozen məqaləsi; Şrödingerin pişiyi | Natamamlıq arqumenti və ölçmə problemi |

Bu dövrdən üç mövqe sonrakı bütün mübahisənin çərçivəsini müəyyən etdi:

- **Born (1926)** statistik interpretasiyanı təqdim edərkən özünün atom dünyasında determinizmdən imtina etməyə meyilli olduğunu yazırdı. O dərhal əlavə edirdi ki, bu, fəlsəfi sualdır və onu təkcə fiziki arqumentlər həll edə bilməz. Bu məqalə göstərəcək ki, həmin qeyd yüz il sonra da qüvvədədir.
- **Eynşteyn** 4 dekabr 1926-cı il tarixli məktubunda Borna yazırdı ki, kvant mexanikası təsirlidir, lakin daxili səs ona bunun hələ "həqiqi şey" olmadığını deyir. O, "Qocanın", yəni Allahın zər atmadığına əmin idi.
- **Heyzenberq (1927)** qeyri-müəyyənlik münasibətlərindən radikal nəticə çıxardı: "indikini dəqiq bilsək, gələcəyi hesablaya bilərik" şəklindəki səbəbiyyət qanununda yanlış olan nəticə deyil, şərtin özüdür. O, kvant mexanikasının səbəbiyyət qanununun etibarsızlığını qəti müəyyən etdiyini iddia edirdi (bu nəticənin tənqidi üçün bax: 3.7).
