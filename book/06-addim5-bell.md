# 5-ci addım. EPR, Bell teoremi və eksperimentlər: determinizmin qiyməti

Bell teoremi və onun eksperimental təsdiqi kvant fizikasının determinizm mübahisəsinə ən dəqiq töhfəsidir. O, lokal gizli parametr nəzəriyyələrini təkzib edir, lakin determinizmin özünü təkzib etmir.

## 5.1. EPR arqumenti (1935)

Albert Eynşteyn, Boris Podolski və Natan Rozen dolaşıq iki hissəcikdən ibarət sistemə əsaslanan arqument təklif etdilər. Arqumentin məntiqi addımları belədir:

1.  **Reallıq meyarı:** sistemi heç bir şəkildə pozmadan bir kəmiyyətin qiymətini dəqiq proqnozlaşdıra biliriksə, həmin kəmiyyətə uyğun "reallıq elementi" mövcuddur.
2.  **Dolaşıqlıq:** cütün A hissəciyinin mövqeyini ölçməklə B-nin mövqeyini, A-nın impulsunu ölçməklə isə B-nin impulsunu dəqiq proqnozlaşdırmaq olar.
3.  **Lokallıq:** A üzərində aparılan ölçmə uzaqdakı B-yə təsir göstərə bilməz.
4.  Deməli, B-nin həm mövqeyi, həm də impulsu reallıq elementləridir.
5.  Kvant mexanikası isə onlara eyni anda dəqiq qiymət vermir. **Nəticə:** kvant mexanikası natamamdır.

```sim epr
```

EPR-in gizli proqramı determinizmin bərpası idi: tam nəzəriyyə ölçmə nəticələrini əvvəlcədən müəyyən edən əlavə dəyişənlərə — gizli parametrlərə — malik olmalıdır. Devid Bom (David Bohm, 1951) arqumenti sonradan spin ölçmələri dilinə keçirdi; Bell məhz bu versiyadan istifadə edəcəkdi.

## 5.2. Borun cavabı, fon Neymanın "sübutu" və Bomun nəzəriyyəsi

- **Nils Bor (Niels Bohr, 1935)** EPR-in reallıq meyarındakı "heç bir şəkildə pozmadan" ifadəsinin qeyri-müəyyən olduğunu iddia etdi. Onun fikrincə, söhbət mexaniki pozuntudan deyil, ölçmə şəraitinin özünün kəmiyyətlərin tərifinə daxil olmasından gedir; bu, tamamlayıcılıq prinsipinin nəticəsidir.
- **Fon Neyman (1932)** gizli parametrlərin mümkünsüz olduğunu "sübut etmişdi". Qrete Herman (1935) və sonradan Bell (1966) göstərdilər ki, sübut fiziki cəhətdən əsassız fərziyyəyə əsaslanır: orta qiymətlərin xəttiliyi dispersiyasız (deterministik) hallara da aid edilir. Hermanın tənqidi onilliklər boyu demək olar ki, nəzərə alınmadı.
- **Devid Bom (1952)** "mümkünsüz" sayılan deterministik gizli parametr nəzəriyyəsini faktiki olaraq qurdu. Bell sonralar yazırdı ki, 1952-ci ildə o, mümkünsüz olanın həyata keçirildiyini gördü (Bell 1982).

## 5.3. Bell teoremi (1964): addım-addım

Bell belə bir sual qoydu: Bom nəzəriyyəsinin qeyri-lokallığı onun təsadüfi qüsurudur, yoxsa istənilən gizli parametr nəzəriyyəsi qeyri-lokal olmalıdır? Cavab belədir: istənilən lokal nəzəriyyə müəyyən statistik bərabərsizliyə tabe olmalıdır, kvant mexanikası isə bu bərabərsizliyi pozur.

**Ssenari.** Mənbə dolaşıq hissəcik cütləri yaradır; hər cütün bir hissəciyi Alisaya, digəri Boba göndərilir. Alisa iki ölçmə parametrindən birini (a və ya a′), Bob isə özününkündən birini (b və ya b′) təsadüfi seçir. Hər ölçmənin nəticəsi +1 və ya −1-dir.

**Fərziyyələr.**

1.  **Gizli parametrlər:** hər cüt λ parametri ilə xarakterizə olunur və nəticələr A(a, λ), B(b, λ) funksiyaları ilə müəyyən olunur.
2.  **Lokallıq:** Alisanın nəticəsi Bobun parametr seçimindən asılı deyil və əksinə.
3.  **Ölçmə müstəqilliyi:** parametr seçimləri λ ilə statistik əlaqəli deyil.

**İsbat (Klauzer–Horn–Şimoni–Holt, 1969 forması).**

*Addım 1.* Hər cüt üçün dörd ədəd müəyyəndir: A = A(a, λ), A′ = A(a′, λ), B = B(b, λ), B′ = B(b′, λ). Onların hər biri ya +1, ya da −1-dir.

*Addım 2.* Aşağıdakı kəmiyyətə baxaq:

$$s(\lambda)\; = \; A\,(B - B')\; + \; A'\,(B + B')$$

::: {.izah qat="laplas" sim="chsh"}
Sözlə
:   Hər cüt dörd cavabı əvvəlcədən daşıyırsa (A, A′, B, B′, hər biri +1 və ya −1), bu dörd ədəddən qurulan s(λ) həmişə ya +2, ya −2 olur.

Simvollar
:   - $\lambda$ — cütün gizli parametri: cütün əvvəlcədən "yazılmış" bütün cavabları.
    - $A$, $A'$ — Alisanın a və a′ parametrlərində alacağı nəticələr; $B$, $B'$ — Bobun b və b′-də alacağı nəticələr. Hər biri +1 və ya −1-dir.
    - $s(\lambda)$ — bu cüt üçün hesablanan ədəd.

Nümunə
:   A = A′ = B = B′ = +1 olsa, s = (+1)·0 + (+1)·2 = 2. Yalnız B′ = −1 olsa, s = (+1)·2 + (+1)·0 = 2. A′ = −1, qalanları +1 olsa, s = (+1)·0 + (−1)·2 = −2. Mümkün 16 cədvəlin hamısında nəticə ±2-dir; CHSH alətinin «Ətraflı» bölməsində hamısı göstərilir.

Determinizm üçün
:   Bu, lokal deterministik modelin qatıdır: hər cüt nəticələrini əvvəlcədən daşıyır. Növbəti addımda orta qiymət S ≤ 2 həddini verir.
:::

*Addım 3.* B və B′ ya bərabərdir, ya da əks işarəlidir. B = B′ olarsa, birinci mötərizə 0, ikincisi ±2 olur; B = −B′ olarsa, birinci mötərizə ±2, ikincisi 0 olur. Hər iki halda s(λ) = ±2.

*Addım 4.* Bütün cütlər üzrə orta qiymət götürək və korrelyasiyanı E(a, b) = ⟨A·B⟩ ilə işarə edək. ±2 qiymətlərinin orta qiyməti modulca 2-dən böyük ola bilmədiyi üçün:

$$S\; = \; \left| \, E(a,b) - E(a,b') + E(a',b) + E(a',b')\, \right|\; \leq \; 2$$

::: {.izah qat="iki" sim="chsh"}
Sözlə
:   Hər cütün nəticələri onun gizli parametri λ və yalnız öz tərəfin seçimi ilə müəyyən olunursa, seçimlər də λ-dan asılı deyilsə, dörd korrelyasiyadan qurulan S ədədi 2-dən böyük ola bilməz.

Simvollar
:   - $a$, $a'$ — Alisanın iki mümkün ölçmə parametri (detektorunun istiqaməti); $b$, $b'$ — Bobun iki parametri.
    - $E(a,b)$ — korrelyasiya: Alisa $a$, Bob $b$ seçəndə nəticələrin hasilinin (+1 və ya −1) orta qiyməti. +1 nəticələrin həmişə eyni, −1 həmişə əks olduğunu, 0 isə əlaqə olmadığını göstərir.
    - $|\ldots|$ — modul: işarəsindən asılı olmayaraq ədədin böyüklüyü.
    - $\leq 2$ — lokal hədd.

Nümunə
:   Addım 3-ə görə hər cüt üçün $s(\lambda) = \pm 2$ olur. ±2-lərin orta qiyməti −2 ilə +2 arasında qalır, ona görə $S \leq 2$. Kvant cütləri isə Addım 5-dəki bucaqlarda $S = 2\sqrt{2}$, yəni təxminən 2,83 verir.

Determinizm üçün
:   Bərabərsizlik determinizmi yox, lokallığı sınayır: o, stoxastik lokal modellər üçün də doğrudur (bu bölmənin sonundakı «Mühüm qeyd»).
:::

Bu, CHSH bərabərsizliyidir: istənilən lokal gizli parametr nəzəriyyəsi onu ödəməlidir.

*Addım 5.* Kvant mexanikası sinqlet halda olan spin cütü üçün korrelyasiyanı E(a, b) = −cos θ kimi proqnozlaşdırır; burada θ parametrlər arasındakı bucaqdır. a = 0°, a′ = 90°, b = 45°, b′ = 135° seçildikdə:

$$S_{QM}\; = \; \left| - \frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{2} \right|\; = \; 2\sqrt{2}\; \approx \; 2,83\; > \; 2$$

::: {.izah qat="born" sim="korrelyasiya"}
Sözlə
:   Kvant mexanikası sinqlet cüt üçün korrelyasiyanı −cos θ kimi proqnozlaşdırır. Seçilmiş dörd bucaqda CHSH ifadəsinin dörd həddinin hər biri −√2/2-dir, cəmlərinin modulu isə 2√2 ≈ 2,83-dür: lokal hədd olan 2-dən böyük.

Simvollar
:   - $S_{QM}$ — kvant mexanikasının proqnozlaşdırdığı S.
    - $-\frac{\sqrt{2}}{2}$ — hər bir hədd. Üç cütdə bucaq fərqi 45°-dir və E = −cos 45°. Dördüncüdə, (a, b′) cütündə, fərq 135°-dir və E = −cos 135° = +√2/2, amma S-ə mənfi işarə ilə daxil olur.
    - $2\sqrt{2}$ — Tsirelson həddi: kvant mexanikasında mümkün maksimum.

Nümunə
:   √2/2 ≈ 0,707, belə dörd hədd: 4 × 0,707 ≈ 2,83. Bucaqlar başqa seçiləndə S kiçilə bilər: dörd parametr eyni olsa, hər E = −1 olur və S = |−1 + 1 − 1 − 1| = 2.

Determinizm üçün
:   Bu, Born qatıdır: ölçmə statistikasının proqnozu. 2,83 > 2 olduğu üçün bu proqnozları heç bir lokal gizli parametr modeli təkrarlaya bilməz. Hədəf lokallıqdır, determinizm deyil (bu bölmənin sonundakı «Mühüm qeyd»).
:::

```sim korrelyasiya
```

Bu qiymət kvant mexanikasında mümkün olan maksimumdur (Tsirelson həddi, 1980). **Nəticə:** kvant mexanikasının proqnozları heç bir lokal gizli parametr nəzəriyyəsi ilə təkrarlana bilməz.

```sim chsh
```

**Mühüm qeyd.** Bərabərsizlik yalnız deterministik deyil, stoxastik lokal modellər üçün də doğrudur. Bell (1976) onu "lokal səbəbiyyət" şərtindən determinizmsiz çıxarmış, Artur Fayn (Arthur Fine, 1982) isə hər iki formanın ekvivalent olduğunu göstərmişdir. Deməli, teoremin hədəfi determinizm deyil, lokallıqdır.

## 5.4. Eksperimentlər (1972–2022)

Bell bərabərsizliyinin pozulması yarım əsrlik eksperimental proqram ərzində getdikcə daha ciddi şəraitdə təsdiqləndi:

| İl | Tədqiqatçılar | Nəticə |
|-----------|--------------------------|------------------------------------|
| 1972 | S. Freedman, J. Clauser (Berkli) | Bell bərabərsizliyinin ilk eksperimental pozulması |
| 1982 | A. Aspect, J. Dalibard, G. Roger (Orsay) | Ölçmə parametrləri fotonların uçuşu zamanı dəyişdirildi; lokallıq boşluğu qismən bağlandı |
| 1998 | G. Weihs və b. (İnsbruk) | Parametrlər sürətli təsadüfi generatorla seçildi; ciddi Eynşteyn lokallığı şərtləri təmin olundu |
| 2015 | B. Hensen və b. (Delft); M. Giustina və b. (Vyana); L. K. Shalm və b. (NIST) | İlk "boşluqsuz" testlər: lokallıq və aşkarlama boşluqları eyni vaxtda bağlandı |
| 2017–2018 | J. Handsteiner və b.; D. Rauch və b. ("kosmik" Bell testləri) | Parametrlər uzaq ulduzların və milyardlarla il əvvəl şüalanmış kvazar işığının köməyi ilə seçildi |
| 2018 | Big Bell Test əməkdaşlığı | Parametrlər təxminən 100 000 könüllünün seçimləri ilə müəyyən edildi |
| 2022 | A. Aspect, J. Clauser, A. Zeilinger | Fizika üzrə Nobel mükafatı: dolaşıq fotonlarla təcrübələr və Bell bərabərsizliklərinin pozulmasının müəyyən edilməsi |

"Boşluqlar" (ing. *loopholes*) eksperimentin nəticəsini yenə də lokal modellə izah etməyə imkan verən texniki çatışmazlıqlardır. Məsələn, detektorlar fotonların bir hissəsini qeydə almaya bilər (aşkarlama boşluğu) və ya bir tərəfin parametr seçimi nəticə qeydə alınana qədər digər tərəfə işıq sürətilə çatmaq imkanı tapa bilər (lokallıq boşluğu).

```sim eksperimentler
```

## 5.5. Bell teoremi nəyi sübut edir və nəyi etmir

Bu, məqalənin ən vacib məqamlarından biridir: Bell bərabərsizliyinin pozulması "determinizm təkzib olundu" demək deyil.

**Sübut edir:** lokallıq, ölçmə müstəqilliyi və ölçmələrin tək nəticəsi fərziyyələrini birlikdə qəbul edən heç bir nəzəriyyə — deterministik və ya stoxastik — kvant statistikasını təkrarlaya bilməz.

**Sübut etmir:** determinizmin yanlış olduğunu. Determinizmdən imtina etmək Bell teoreminin nəticəsindən xilas etmir, çünki stoxastik lokal modellər də bərabərsizliyə tabedir. Əksinə, determinizmi saxlamanın dörd yolu var və hər birinin öz qiyməti mövcuddur:

1.  **Qeyri-lokallığı qəbul etmək** — de Broyl–Bom nəzəriyyəsi.
2.  **"Tək nəticə" fərziyyəsindən imtina etmək** — Everett interpretasiyası.
3.  **Ölçmə müstəqilliyindən imtina etmək** — superdeterminizm.
4.  **Retrokauzallığı qəbul etmək** — gələcək ölçmə parametrlərinin keçmişə təsiri.

:::: figure
![Bell pozulmasından sonra dörd yol · 4 fərziyyə, 4 nəzəriyyə](img/fig-bell-dord-yol.png)

::: caption
Şəkil 3. Bell pozulmasından sonra determinizmi saxlamanın hər yolu bir fərziyyədən imtina tələb edir; hər mavi qutunun son sətri həmin yolun əsas qiymətidir.
:::
::::

```sim dord-yol
figure: 3
```

Bell özü də teoremi lokallığa qarşı arqument kimi qiymətləndirirdi və ömrünün sonuna qədər Bom nəzəriyyəsinə rəğbətlə yanaşırdı.

## 5.6. Koxen–Spekker teoremi və kontekstuallıq

Saymon Koxen (Simon Kochen) və Ernst Spekker (Ernst Specker, 1967) göstərdilər ki, üç və daha çox ölçülü Hilbert fəzasında bütün kəmiyyətlərə ölçmə kontekstindən asılı olmayan dəqiq qiymətlər təyin etmək mümkün deyil. Bu nəticənin riyazi əsasını Endrü Qlison (Andrew Gleason, 1957) teoremi qoymuşdu; Bell (1966) də müstəqil olaraq oxşar nəticəyə gəlmişdi.

Deməli, istənilən deterministik gizli parametr nəzəriyyəsi kontekstual olmalıdır: ölçmənin nəticəsi təkcə sistemdən deyil, hansı digər kəmiyyətlərin birlikdə ölçüldüyündən də asılıdır. Bom nəzəriyyəsi məhz belədir. Teorem determinizmi təkzib etmir, lakin "kəmiyyətlər ölçmədən əvvəl müəyyən qiymətlərə malikdir və ölçmə onları sadəcə aşkar edir" şəklindəki klassik mənzərəni istisna edir.

```sim peres-mermin
```

Pyusi, Barret və Rudolf (Pusey, Barrett, Rudolph, 2012) müəyyən fərziyyələr altında daha bir məhdudiyyət əlavə etdilər: kvant halı sadəcə məlumat vəziyyəti ola bilməz, real fiziki vəziyyətə uyğun gəlməlidir. Bu nəticə ehtimalları sırf məlumatsızlıq kimi oxuyan bəzi deterministik modelləri də məhdudlaşdırır.

## 5.7. Operasional proqnozlaşdırılmazlıq: interpretasiyadan asılı olmayan nəticə

Ontoloji determinizm açıq qalsa da, kvant nəticələrinin proqnozlaşdırılmazlığı bütün interpretasiyalarda mövcuddur və eksperimentlə sertifikatlaşdırıla bilər. Arqument addım-addım belədir:

1.  Bell bərabərsizliyi pozulur — bu, eksperimental faktdır.
2.  Kvant mexanikasında işıqdan sürətli siqnal göndərmək mümkün deyil (siqnalsızlıq teoremi); bu, nisbilik nəzəriyyəsi ilə uyğundur.
3.  Ölçmə müstəqilliyi və tək nəticə qəbul olunursa, Bell pozulması o deməkdir ki, gizli parametrlər məlum olduqda bir tərəfin nəticəsi digər tərəfin uzaq parametr seçimindən asılı olmalıdır.
4.  Əgər kimsə gizli parametrləri bilib nəticələri əvvəlcədən hesablaya bilsəydi, bu asılılıqdan işıqdan sürətli siqnal göndərmək üçün istifadə edə bilərdi.
5.  Deməli, siqnalsızlıq şəraitində Bell korrelyasiyaları göstərən nəticələr heç kəs üçün prinsipcə proqnozlaşdırıla bilməz.

Bu nəticə interpretasiyadan asılı deyil. Bom nəzəriyyəsində nəticələr deterministikdir, amma kvant tarazlığı vəziyyətində heç bir müşahidəçi onları proqnozlaşdıra bilməz; Dürr, Qoldstayn və Zanqi (Dürr, Goldstein, Zanghì, 1992) bunu "mütləq qeyri-müəyyənlik" adlandırırlar. Valentini (1991) göstərmişdir ki, tarazlıqdan kənar hipotetik vəziyyətlərdə Bom nəzəriyyəsi işıqdan sürətli siqnala imkan verərdi. Bu da proqnozlaşdırılmazlığın siqnalsızlıqla nə qədər sıx bağlı olduğunu göstərir.

Praktik nəticə: Pironio və b. (2010) və Bierhorst və b. (2018) Bell testləri əsasında "sertifikatlı" təsadüfi ədədlər əldə etdilər. Onların təsadüfiliyi cihazın daxili quruluşuna etibar etmədən, yalnız siqnalsızlıq prinsipinə əsasən təsdiqlənir.

**Aralıq nəticə:** kvant fizikası epistemoloji indeterminizmi, yəni prinsipial proqnozlaşdırılmazlığı möhkəm şəkildə müəyyən edir; ontoloji indeterminizm isə interpretasiya məsələsi olaraq qalır.
