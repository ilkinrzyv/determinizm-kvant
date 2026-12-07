# 6-cı addım. İnterpretasiyalar və determinizm: müqayisəli təhlil

Eyni empirik proqnozları verən interpretasiyalar determinizm sualına bir-birinə zidd cavablar verir. Bu addımda əsas interpretasiyalar vahid meyarlar üzrə — ontologiya, dinamika, determinizm, ehtimalın statusu və qiymət — müqayisə olunur.

## 6.1. Kopenhagen interpretasiyası

- **Müəlliflər və dövr:** Bor, Heyzenberq, Born, Pauli (1920–1930-cu illər). Bu, vahid doktrina deyil, yaxın baxışlar ailəsidir.
- **Əsas ideyalar:** kvant halı ölçmə nəticələrinin ehtimallarını hesablamaq vasitəsidir; ölçmə klassik dildə təsvir olunan cihazla aparılır; tamamlayıcılıq prinsipinə görə dalğa və hissəcik təsvirləri bir-birini istisna edir, lakin birlikdə zəruridir.
- **Determinizm:** ölçmə nəticələri fundamental olaraq təsadüfidir. Born və Heyzenberq bunu ontoloji indeterminizm kimi başa düşürdülər. Heyzenberq (1958) kvant halını Aristotelin "potensiya" anlayışına bənzədirdi: hal hadisələrin özünü deyil, onların baş vermə meyllərini təsvir edir.
- **Çətinlik:** "ölçmə" və "müşahidəçi" fundamental anlayış kimi tərif olunmur; kvant və klassik təsvir arasındakı sərhədin ("Heyzenberq kəsiyi") harada keçdiyi qeyri-müəyyən qalır.
- **Status:** 2025-ci il Nature sorğusunda ən populyar interpretasiyadır (36%). Lakin onu seçənlərin yalnız 29%-i dalğa funksiyasını real obyekt, 63%-i isə ehtimallar haqqında məlumat hesab edir; bu, "Kopenhagen" adının fərqli baxışları birləşdirdiyini göstərir.

## 6.2. De Broyl–Bom (pilot-dalğa) nəzəriyyəsi

- **Tarix:** Lui de Broyl (Louis de Broglie) ideyanı 1927-ci il Solvey konqresində təqdim etmiş, Devid Bom (1952) onu ardıcıl nəzəriyyəyə çevirmişdir.
- **Ontologiya:** hissəciklərin həmişə dəqiq mövqeyi var. Dalğa funksiyası real fiziki obyektdir və hissəcikləri "istiqamətləndirir" — buna görə də "pilot dalğa" adlanır.
- **Dinamika:** dalğa funksiyası Şrödinger tənliyi ilə, N hissəciyin Q_k mövqeləri isə istiqamətləndirici tənliklə dəyişir:

$$\frac{d\mathbf{Q}_{k}}{dt}\; = \; \frac{\hslash}{m_{k}}\, Im\left( \frac{\nabla_{k}\psi}{\psi} \right)\left( \mathbf{Q}_{1},\ldots,\mathbf{Q}_{N} \right)$$

::: {.izah qat="laplas" sim="bom"}
Sözlə
:   Hər hissəciyin sürəti dalğa funksiyasının həmin anda bütün hissəciklərin mövqelərindəki formasından birmənalı hesablanır. Mövqelər və ψ məlumdursa, trayektoriyalar tam müəyyəndir.

Simvollar
:   - $\mathbf{Q}_{k}$ — k-cı hissəciyin mövqeyi; $\frac{d\mathbf{Q}_{k}}{dt}$ — onun sürəti.
    - $m_{k}$ — k-cı hissəciyin kütləsi; $\hslash$ — Plank sabiti.
    - $\psi$ — Şrödinger tənliyi ilə dəyişən dalğa funksiyası; $\nabla_{k}\psi$ — onun k-cı hissəciyin koordinatlarına görə dəyişmə sürəti (qradiyent).
    - $Im$ — kompleks ədədin xəyali hissəsi.
    - $\left( \mathbf{Q}_{1},\ldots,\mathbf{Q}_{N} \right)$ — ifadə bütün N hissəciyin eyni andakı mövqelərində hesablanır.

Nümunə
:   Bir hissəcik üçün ψ müstəvi dalğadırsa, $\psi \propto e^{ipx/\hslash}$, onda $\frac{\nabla\psi}{\psi} = ip/\hslash$ və sürət $p/m$ alınır: adi klassik sürət. İki yarıqlı təcrübədə isə ψ-nin forması trayektoriyaları ekranda zolaqlara yığır.

Determinizm üçün
:   Tam Laplas qatı: təsadüf yalnız başlanğıc mövqeləri bilməməyimizdən gəlir (kvant tarazlığı, |ψ|²). Qiyməti qeyri-lokallıqdır: bir hissəciyin sürəti istənilən qədər uzaq hissəciklərin ani mövqelərindən asılıdır.
:::

- **Determinizm:** tam deterministikdir. Kollaps fundamental proses deyil; ölçmə adi fiziki qarşılıqlı təsirdir. Effektiv "kollaps" dalğa funksiyasının boş budaqlarının hissəciklərə təsirini praktik olaraq itirməsindən irəli gəlir.
- **Ehtimalın statusu:** epistemikdir. Başlanğıc mövqelər \|ψ\|² paylanmasına uyğundur (kvant tarazlığı) və Born qaydası bu tarazlıqdan çıxır. Ehtimal Laplas ruhunda məlumatsızlıqdır, lakin bu məlumatsızlıq prinsipialdır (bax: 5.7).
- **Qiymət:** açıq qeyri-lokallıq — bir hissəciyin sürəti istənilən qədər uzaq digər hissəciklərin ani mövqelərindən asılıdır. Bu, üstün zaman qatının (ing. *preferred foliation*) tələb olunmasına və nisbilik nəzəriyyəsinin ruhu ilə gərginliyə gətirir, baxmayaraq ki, siqnal göndərməyə imkan vermir. Kvant sahə nəzəriyyəsinə genişləndirilməsi də əlavə çətinliklər yaradır.
- **Status:** Nature sorğusunda 7%.

```sim bom
```

## 6.3. Everett (çoxdünyalı) interpretasiyası

- **Tarix:** Hyu Everett III (Hugh Everett III, 1957); Brays DeVitt (Bryce DeWitt, 1970) "çoxlu dünyalar" adını populyarlaşdırdı. Müasir versiyanın əsas müdafiəçiləri Devid Doyç (David Deutsch) və Devid Uollesdir (David Wallace, 2012).
- **Ontologiya:** yalnız universal dalğa funksiyası mövcuddur və o, həmişə Şrödinger tənliyi ilə təkamül edir. Kollaps yoxdur.
- **Ölçmə:** ölçmə zamanı dünya dekogerensiya vasitəsilə praktik olaraq müstəqil budaqlara ayrılır və hər budaqda müşahidəçi bir nəticə görür.
- **Determinizm:** qlobal səviyyədə tam deterministikdir. Lakin müşahidəçinin perspektivindən paradoks yaranır: ölçmədən əvvəl "mən hansı budaqda olacağam?" sualının cavabı yoxdur. Bu, öz-yerləşmə qeyri-müəyyənliyi (ing. *self-locating uncertainty*) adlanır (Sebens və Carroll 2018).
- **Ehtimal problemi:** əgər bütün nəticələr reallaşırsa, "nəticənin 30% ehtimalı" nə deməkdir? Doyç (1999) və Uolles (2012) qərar nəzəriyyəsi əsasında rasional agentin Born çəkilərindən istifadə etməli olduğunu iddia edirlər. Tənqidçilər isə bu arqumentin dairəvi olduğunu düşünür; bu, interpretasiyanın əsas açıq problemidir.
- **Fəlsəfi paradoks:** ən deterministik interpretasiya fərdin şəxsi gələcəyini ən qeyri-müəyyən edir. Dünya bütövlükdə müəyyəndir, "mənim" taleyim isə müəyyən deyil, çünki "mən" budaqlarla birlikdə çoxalıram.
- **Qiymət:** ontoloji "israf" ittihamı (Okkam ülgücü), şəxsiyyətin eyniliyi problemi və ehtimal problemi.
- **Status:** Nature sorğusunda 15%.

```sim everett
```

## 6.4. Obyektiv (spontan) kollaps nəzəriyyələri: GRW, CSL, Diosi–Penrouz

- **Tarix:** Ciankarlo Girardi, Alberto Rimini və Tullio Veber (GRW, 1986); Filip Pərl (Philip Pearle, 1989) — davamlı spontan lokalizasiya (CSL); Layoş Diosi (Lajos Diósi, 1987, 1989) və Rocer Penrouz (Roger Penrose, 1996) — qravitasiya ilə bağlı kollaps.
- **İdeya:** Şrödinger tənliyi tam dəqiq deyil. Ona kiçik, təsadüfi, qeyri-xətti kollaps mexanizmi əlavə olunur; kollaps heç bir müşahidəçidən asılı olmayan real fiziki prosesdir.
- **Rəqəmlər (orijinal GRW):** hər hissəcik orta hesabla təxminən 10¹⁶ saniyədə, yəni yüz milyonlarla ildə bir dəfə \~10⁻⁷ m ölçüsündə lokallaşır. Tək atom üçün bu, praktik olaraq heç vaxt baş vermir. \~10²³ hissəcikdən ibarət makroskopik cihaz üçün isə kollaps təxminən 10⁻⁷ saniyədə baş verir. Beləliklə, mikroskopik superpozisiyalar saxlanılır, makroskopik olanlar isə dərhal aradan qalxır.
- **Determinizm:** fundamental, qanun səviyyəsində indeterminizm. Bu, ontoloji indeterminizmin ən aydın və ən ardıcıl versiyasıdır: təsadüf təbiət qanununun özünə yazılıb.
- **Üstünlük:** standart kvant mexanikasından fərqli proqnozlar verdiyi üçün eksperimentlə yoxlanıla bilər. Məsələn, Qran-Sasso yeraltı laboratoriyasında aparılan təcrübə Diosi–Penrouz modelinin ən sadə, "parametrsiz" versiyasını istisna etdi ([Donadi və b. 2021](https://www.nature.com/articles/s41567-020-1008-4)).
- **Qiymət:** yeni təbiət sabitləri (ad hoc görünə bilər), kiçik enerji artımı, relyativistik versiyaların qurulması çətinliyi (Tumulka 2006 qismən uğur əldə etmişdir).
- **Status:** Nature sorğusunda təxminən 4%.

```sim grw
```

## 6.5. Müşahidəçi-mərkəzli yanaşmalar: QBism və relyasion kvant mexanikası

- **QBism (kvant bayesçiliyi; Kristofer Fuks və həmkarları, 2014):** kvant halı agentin ölçmə nəticələri haqqında şəxsi inamlarını ifadə edir; Born qaydası rasional inamlar üçün normativ qaydadır, kollaps isə inamın yenilənməsidir. QBism "dünya deterministikdirmi?" sualına birbaşa ontoloji cavab vermir, lakin müəllifləri ölçmə nəticələrinin əvvəlcədən müəyyən olunmadığını və hər ölçmənin dünyada həqiqi yenilik yaratdığını vurğulayırlar.
- **Relyasion kvant mexanikası (Karlo Rovelli, 1996):** fiziki faktlar və xassələr mütləq deyil, sistemlərə nisbidir. Hadisələr fundamental olaraq təsadüfidir, lakin yalnız müəyyən sistemə nisbətən. Nəticə: indeterminizm, amma "nisbi faktlar" mənasında.
- **Ümumi qiymət:** klassik realizmin, yəni müşahidəçidən asılı olmayan vahid reallıq təsvirinin zəiflədilməsi.
- **Status:** Nature sorğusunda epistemik yanaşmalar 17%, relyasion kvant mexanikası 4% topladı.

## 6.6. Superdeterminizm

- **Müəlliflər:** Herard 't Hooft (Gerard 't Hooft, 2016), Sabina Hossenfelder və Tim Palmer (Sabine Hossenfelder, Tim Palmer, 2020).
- **İdeya:** Bell teoreminin ölçmə müstəqilliyi fərziyyəsi pozulur: eksperimentatorun parametr seçimi də, ölçülən hissəciklərin gizli parametrləri də ümumi başlanğıc şərtlərlə korrelyasiyalıdır. Bu halda nəzəriyyə həm lokal, həm də deterministik ola bilər.
- **Determinizm:** ən güclü forma — hər şey, o cümlədən eksperimentatorun "azad" seçimi, başlanğıc şərtlərlə müəyyən olunub.
- **Tənqid:** belə korrelyasiyalar "kosmik konspirasiya" kimi görünür. Bell və bir çox filosof qeyd edirdi ki, bu fərziyyə elmi metodun əsasını — randomizə edilmiş təcrübələrin etibarlılığını — sual altına qoyur. Kosmik Bell testləri belə korrelyasiyaların mənbəyini milyardlarla il geriyə itələdi. Tərəfdarlar isə bunun "konspirasiya" deyil, sadəcə başlanğıc şərtlərin qanunauyğunluğu olduğunu iddia edirlər.
- **Status:** azlıq mövqeyi. Hossenfelder və Palmer (2020) superdeterminizmi tam nəzəriyyə kimi deyil, tədqiqat proqramı kimi təqdim edirlər.

## 6.7. Retrokauzal yanaşmalar

- **Müəlliflər:** Con Kramer (John Cramer, 1986) — transaksion interpretasiya; Hyu Prays (Huw Price, 1996); Ken Uorton və Natan Arqaman (Ken Wharton, Nathan Argaman, 2020).
- **İdeya:** gələcək ölçmə parametrləri hissəciklərin keçmiş vəziyyətinə təsir edir. Bu halda Bell korrelyasiyaları işıq konusları daxilində, lakin zamanda geriyə yönəlmiş təsirlə izah oluna bilər.
- **Determinizm:** müxtəlif versiyalar mövcuddur. Determinizm anlayışının özü burada yenidən düşünülməlidir: keçmiş gələcəyi, gələcək də keçmişi qismən məhdudlaşdırır.
- **Qiymət:** gündəlik zaman istiqaməti intuisiyasına ziddir və hələlik tam işlənmiş nəzəriyyə yoxdur.

```sim retro
```

## 6.8. Müqayisəli cədvəl

| İnterpretasiya | Nədən imtina edir? | Kollaps | Fundamental determinizm | Lokallıq | Ehtimalın statusu | Əsas çətinlik |
|-----------|-------------|---------|----------|----------|-----------|-----------|
| Kopenhagen | Ölçmənin fiziki təhlilindən | Postulat | Yox | Müzakirəlidir | Fundamental (ontik və ya instrumental) | Ölçmə tərif olunmur |
| De Broyl–Bom | Dalğa funksiyasının tamlığından (A) | Effektiv | Bəli | Qeyri-lokal | Epistemik (başlanğıc şərtlər) | Nisbiliklə gərginlik |
| Everett | Tək nəticədən (C) | Yoxdur | Bəli (qlobal) | Lokal (müzakirəli) | Öz-yerləşmə qeyri-müəyyənliyi | Ehtimal problemi |
| GRW / CSL | Xətti dinamikadan (B) | Real, stoxastik | Yox | Qeyri-lokal | Ontik (qanunda) | Yeni sabitlər, relyativistik versiya |
| QBism | Halın obyektiv reallığından | İnamın yenilənməsi | Ontoloji sual qoyulmur | Lokal | Subyektiv | Realizmdən imtina |
| Relyasion | Mütləq faktlardan | Nisbi | Yox (nisbi mənada) | Lokal (iddia) | Ontik, nisbi | Faktların nisbiliyi |
| Superdeterminizm | Ölçmə müstəqilliyindən | Yoxdur | Bəli (ən güclü forma) | Lokal | Epistemik | "Konspirasiya" ittihamı |
| Retrokauzal | Keçmişdən gələcəyə yönəlmiş səbəbiyyətdən | Müxtəlif | Müxtəlif | Lokal (zamanda geriyə) | Müxtəlif | Tam nəzəriyyə yoxdur |

```sim cedvel
```

:::: figure
![İnterpretasiyalar xəritəsi · determinizm × lokallıq](img/fig-interpretasiya-xeritesi.png)

::: caption
Şəkil 4. Sadə, Laplas tipli lokal determinizm Bell testləri ilə istisna olunub: lokal qalmaq istəyən deterministik nəzəriyyə çoxlu dünyaları və ya statistik müstəqilliyin pozulmasını, qeyri-lokal olan isə parametr qeyri-lokallığını qəbul etməlidir.
:::
::::

```sim xerite
figure: 4
```

## 6.9. Empirik ekvivalentlik: fizika determinizm sualını həll edə bilərmi?

Adi laboratoriya şəraitində Kopenhagen, Bom və Everett interpretasiyaları eyni proqnozları verir. Bu, nəzəriyyənin məlumatlarla tam müəyyən olunmaması (Düem–Kuayn tezisi; ing. *underdetermination*) probleminin kvant fizikasında ən parlaq nümunəsidir: biri deterministik, digəri indeterministik olan empirik ekvivalent nəzəriyyələr mövcuddur.

```sim ekvivalentlik
```

Lakin sual tam qapalı deyil:

- Obyektiv kollaps nəzəriyyələri fərqli proqnozlar verir. GRW tipli kollaps aşkarlansa, bu, fundamental indeterminizmin lehinə güclü dəlil olardı.
- Valentini (2010) kvant tarazlığından kənar vəziyyətlərin, məsələn, erkən kainatın izlərində aşkarlanmasının Bom mexanikasının lehinə dəlil ola biləcəyini irəli sürür.
- Nature sorğusunda respondentlərin 58%-i eksperimental nəticələrin interpretasiyalar arasında seçimə kömək edəcəyini düşünür.

Hazırda seçim əsasən empirik olmayan meyarlara söykənir: sadəlik, ontoloji qənaət, lokallıq, nisbilik nəzəriyyəsi ilə uyğunluq və ölçmə probleminin ardıcıl həlli. Bornun 1926-cı ildə dediyi kimi, bu, yalnız fiziki arqumentlərlə həll olunmayan fəlsəfi sualdır. Sorğuda öz interpretasiyasının doğru olduğuna əmin olanların cəmi 24% olması da sualın həqiqətən açıq qaldığını göstərir.
