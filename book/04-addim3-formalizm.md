# 3-cü addım. Kvant mexanikasının formal strukturu: deterministik nüvə və ehtimali qabıq

Kvant mexanikası eyni zamanda həm deterministik, həm də indeterministik nəzəriyyədir: halın təkamülü tam deterministikdir, ölçmə nəticələri isə yalnız ehtimalla verilir. Bu addımda formalizm sadə bir nümunə — elektronun spininin ölçülməsi (Stern–Gerlax tipli təcrübə) — üzərində izah olunur. Ölçmənin nəticəsi yalnız iki qiymət ala bilər: "yuxarı" (↑) və ya "aşağı" (↓).

```sim stern-gerlax
```

## Addım 3.1. Kvant halı

Sistemin vəziyyəti Hilbert fəzasında vektorla — kvant halı və ya dalğa funksiyası ilə — təsvir olunur. Klassik fizikada vəziyyət hissəciklərin mövqe və impulslarıdır. Kvant fizikasında isə vəziyyət mümkün ölçmə nəticələrinin ehtimallarını kodlaşdıran riyazi obyektdir.

## Addım 3.2. Superpozisiya

Elektron "yuxarı" və "aşağı" halların superpozisiyasında ola bilər:

$$\left| \psi \right\rangle = \alpha\,\left| \uparrow \right\rangle + \beta\,\left| \downarrow \right\rangle,\quad\quad|\alpha|^{2} + |\beta|^{2} = 1$$

::: {.izah qat="laplas" sim="stern-gerlax"}
Sözlə
:   Elektronun spin halı iki əsas halın, ↑ və ↓-un, α və β çəkiləri ilə cəmidir. Çəkilərin modul kvadratlarının cəmi 1-dir.

Simvollar
:   - $\left| \psi \right\rangle$ — elektronun spin halı (Dirak işarəsi).
    - $\left| \uparrow \right\rangle$, $\left| \downarrow \right\rangle$ — iki əsas hal: ölçmədə ↑ və ↓ nəticələrinə uyğun gələn hallar.
    - $\alpha$, $\beta$ — ehtimal amplitudaları: kompleks ədədlər.
    - $|\alpha|^{2} + |\beta|^{2} = 1$ — normallaşma şərti: 3.4-də bu iki ədəd ↑ və ↓ ehtimallarına çevrilir, ehtimalların cəmi isə 1 olmalıdır.

Nümunə
:   Spin z oxuna θ = 60° bucaq altında hazırlanıbsa, $\alpha = \cos 30^{\circ} = \sqrt{3}/2$ və $\beta = \sin 30^{\circ} = 1/2$ olur: $|\alpha|^{2} + |\beta|^{2} = 3/4 + 1/4 = 1$. θ = 90° olduqda $\alpha = \beta = 1/\sqrt{2}$ alınır: 3.4-dəki 50%-lik misal.

Determinizm üçün
:   Superpozisiya "elektron əslində ya ↑, ya ↓-dir, biz bilmirik" demək deyil. Hal tam müəyyəndir və deterministik dəyişir; qeyri-müəyyən olan yalnız ölçmənin nəticəsidir.
:::

Burada α və β kompleks ədədlərdir və ehtimal amplitudaları adlanır. Superpozisiya "elektron əslində ya yuxarı, ya aşağıdır, biz sadəcə bilmirik" demək deyil. Belə statistik qarışıq başqa istiqamətdə aparılan ölçmələrdə superpozisiyadan fərqli nəticələr verərdi və interferensiya təcrübələri bu fərqi eksperimental olaraq aşkar edir.

## Addım 3.3. Şrödinger tənliyi: deterministik təkamül

Ölçmə aparılmadıqca hal Şrödinger tənliyi ilə dəyişir:

$$i\hslash\,\frac{\partial}{\partial t}\,\left| \psi(t) \right\rangle = \widehat{H}\,\left| \psi(t) \right\rangle\quad \Longrightarrow \quad\left| \psi(t) \right\rangle = e^{- i\widehat{H}t/\hslash}\,\left| \psi(0) \right\rangle$$

::: {.izah qat="laplas" sim="blox"}
Sözlə
:   Halın zamanla necə dəyişəcəyini sistemin Hamilton operatoru tam müəyyən edir. İlkin hal məlumdursa, istənilən sonrakı və əvvəlki andakı hal birmənalı hesablanır.

Simvollar
:   - $\left| \psi(t) \right\rangle$ — sistemin $t$ anındakı halı (dalğa funksiyası).
    - $\frac{\partial}{\partial t}$ — zamana görə dəyişmə sürəti.
    - $\widehat{H}$ — Hamilton operatoru: sistemin enerjisini və ona təsir edən sahələri təsvir edir.
    - $\hslash$ — Plank sabiti ($h/2\pi$): kvant hadisələrinin miqyasını göstərən ədəd.
    - $i$ — xəyali vahid: $i^2 = -1$.
    - $e^{-i\widehat{H}t/\hslash}$ — ilkin hal $\left| \psi(0) \right\rangle$-ı $t$ anındakı hala aparan dəyişmə; onda təsadüfi heç nə yoxdur.

Nümunə
:   Maqnit sahəsi z oxu boyuncadırsa və spin bu oxa bucaq altında hazırlanıbsa, tənlik spinin istiqamətinin z oxu ətrafında sabit sürətlə fırlandığını verir. Hansı anda hansı istiqamətdə olacağı əvvəlcədən dəqiq bilinir; $t$-ni $-t$ ilə əvəz etsək, keçmiş hal alınır.

Determinizm üçün
:   Bu, Laplas qatıdır: tənlikdə təsadüf yoxdur. Təsadüf yalnız ölçmədə, Born qaydasında (3.4) yaranır.
:::

Bu tənliyin üç xassəsi determinizm üçün həlledicidir:

- **Deterministikdir:** ilkin hal ψ(0) və Hamilton operatoru H məlumdursa, istənilən t anında hal birmənalı müəyyən olunur. Öz-qoşma Hamilton operatoru üçün həllin yeganəliyi Stoun teoremi ilə təmin olunur.
- **Dönəndir:** zamanı geri çevirmək mümkündür; keçmiş hal da birmənalı bərpa olunur.
- **Xəttidir:** superpozisiyanın təkamülü təkamüllərin superpozisiyasıdır. Bu xassə 4-cü addımdakı ölçmə probleminin mənbəyidir.

```sim blox
```

Dalğa funksiyası səviyyəsində kvant mexanikası Laplas üçün ideal mənzərədir. Erman (2007) qeyd edir ki, bu səviyyədə kvant mexanikası bəzi baxımlardan klassik mexanikadan daha "səliqəli" deterministikdir: Nortonun günbəzinə bənzər yeganəlik pozuntuları burada standart şəraitdə yaranmır.

## Addım 3.4. Ölçmə və Born qaydası: ehtimal

Spin ölçüldükdə nəticə ya ↑, ya da ↓ olur, heç vaxt superpozisiya müşahidə olunmur. Nəticənin ehtimalı Born qaydası ilə verilir:

$$P( \uparrow ) = \left| \left\langle \uparrow \middle| \psi \right\rangle \right|^{2} = |\alpha|^{2},\quad\quad P( \downarrow ) = |\beta|^{2}$$

::: {.izah qat="born" sim="stern-gerlax"}
Sözlə
:   Ölçmədə ↑ alınma ehtimalı halın ↑ amplitudası α-nın modulunun kvadratına bərabərdir; ↓ üçün eyni qayda β ilə işləyir.

Simvollar
:   - $P(\uparrow)$ — ↑ nəticəsinin ehtimalı: eyni hazırlanmış çoxlu elektronda ↑-ların payı.
    - $\left\langle \uparrow \middle| \psi \right\rangle$ — $\psi$ halının ↑ halı üzərinə proyeksiyası; bu ədəd α-ya bərabərdir.
    - $|\ldots|^{2}$ — kompleks ədədin modulunun kvadratı: mənfi olmayan adi (həqiqi) ədəd; hal 3.2-dəki kimi normallaşdırıldığı üçün burada 0 ilə 1 arasında olur.
    - $\alpha$, $\beta$ — 3.2-dəki amplitudalar; $|\alpha|^{2} + |\beta|^{2} = 1$ olduğuna görə iki ehtimalın cəmi 1-dir.

Nümunə
:   $\alpha = \sqrt{3}/2$ və $\beta = 1/2$ olarsa, $P(\uparrow) = 3/4$, yəni 0,75, $P(\downarrow) = 1/4$, yəni 0,25. Min elektrondan təxminən 750-si ↑ verər, amma hansıların ↑ verəcəyini düstur demir. Stern–Gerlax alətində θ = 60° məhz bu haldır.

Determinizm üçün
:   Bu, Born qatıdır: düstur tək nəticəni yox, yalnız tezliyi proqnozlaşdırır. Təsadüf nəzəriyyəyə məhz burada daxil olur.
:::

Məsələn, α = β = 1/√2 olduqda hər nəticənin ehtimalı 50%-dir. Eyni şəkildə hazırlanmış min elektronun təxminən yarısı ↑, yarısı ↓ verəcək. Lakin konkret elektronun hansı nəticəni verəcəyini nəzəriyyə müəyyən etmir və standart formalizmdə bundan artıq məlumat yoxdur.

```sim born
```

Maraqlıdır ki, Born (1926) bu qaydanı məqaləsinin korrekturası zamanı əlavə etdiyi qeyddə dəqiqləşdirmişdi: əsas mətndə ehtimal amplitudanın özünə, qeyddə isə onun kvadratına mütənasib götürülürdü.

## Addım 3.5. Kollaps (reduksiya) postulatı

Ölçmədən dərhal sonra hal alınmış nəticəyə uyğun hala keçir: ↑ alınıbsa, \|ψ⟩ → \|↑⟩ olur və təkrar ölçmə eyni nəticəni verir. Con fon Neyman (John von Neumann, 1932) bu iki fərqli prosesi aydın şəkildə ayırmışdı:

| Xassə | Şrödinger təkamülü (fon Neymanın "2-ci prosesi") | Kollaps (fon Neymanın "1-ci prosesi") |
|----------------|-------------------------------|-------------------------|
| Xarakter | Deterministik | İndeterministik (ehtimali) |
| Davamlılıq | Davamlı | Sıçrayışlı |
| Zamana münasibət | Dönən | Dönməz |
| Riyazi forma | Xətti, unitar | Qeyri-xətti, proyeksiya |
| Nə vaxt baş verir? | Ölçmə olmadıqda | Ölçmə zamanı |

## Addım 3.6. Aralıq nəticə: ikili nəzəriyyə

"Kvant mexanikası deterministikdirmi?" sualı bu formada natamamdır. Düzgün sual belədir: determinizm nəyə aid edilir? Halın təkamülünə aid edilsə, cavab "bəli"dir; ölçmə nəticələrinə aid edilsə, standart formalizmdə cavab "xeyr"dir.

```sim ikili
```

Sonrakı bütün mübahisə bu iki prosesin münasibəti ətrafında gedir. Kollaps real fiziki prosesdirmi, yoxsa sadəcə biliyimizin yenilənməsidir? Əgər real prosesdirsə, nə vaxt və niyə baş verir? Bu suallar 4-cü addımda ölçmə problemi kimi qarşımıza çıxacaq.

## 3.7. Qeyri-müəyyənlik prinsipi: tez-tez yanlış başa düşülən nəticə

Heyzenberqin münasibəti Kennard (1927) və Robertson (1929) tərəfindən ciddi riyazi formada isbat olunmuşdur:

$$\Delta x\,\Delta p\; \geq \; \frac{\hslash}{2},\qquad\qquad \Delta A\,\Delta B\; \geq \; \frac{1}{2}\,\left| \left\langle \left\lbrack \widehat{A},\widehat{B} \right\rbrack \right\rangle \right|$$

::: {.izah sim="qeyri-mueyyenlik"}
Sözlə
:   Eyni hazırlanmış çoxlu hissəcikdə mövqe ölçmələrinin səpələnməsi ilə impuls ölçmələrinin səpələnməsinin hasili ħ/2-dən kiçik ola bilməz. İkinci düstur eyni qaydanı istənilən iki kəmiyyət üçün ümumiləşdirir.

Simvollar
:   - $\Delta x$ — mövqenin standart meyli: ölçmə nəticələrinin orta qiymət ətrafında nə qədər səpələndiyi.
    - $\Delta p$ — impulsun (kütlə × sürət) standart meyli.
    - $\hslash$ — Plank sabiti ($h/2\pi$).
    - $\widehat{A}$, $\widehat{B}$ — istənilən iki ölçülən kəmiyyətin operatorları.
    - $[\widehat{A},\widehat{B}] = \widehat{A}\widehat{B} - \widehat{B}\widehat{A}$ — kommutator; $\langle \ldots \rangle$ — orta qiymət.

Nümunə
:   Mövqe və impuls üçün $[\widehat{x},\widehat{p}] = i\hslash$, ona görə ikinci düstur birincini verir: $\frac{1}{2}|i\hslash| = \hslash/2$. Paket iki dəfə daraldılsa, Δp üçün alt hədd ħ/(2Δx) iki dəfə artır; Qauss paketində Δp də məhz iki dəfə böyüyür.

Determinizm üçün
:   Bu, ansamblın statistikası haqqında riyazi teoremdir (statistik oxunuş). Özlüyündə determinizmi təkzib etmir: de Broyl–Bom nəzəriyyəsində dəqiq trayektoriyalar var və münasibət yenə ödənir (6.2).
:::

Bu münasibətin üç oxunuşu mövcuddur:

1.  **Pozuntu oxunuşu** (Heyzenberqin 1927-ci il "mikroskop" arqumenti): ölçmə sistemi pozur, ona görə də mövqe və impulsu eyni vaxtda dəqiq ölçmək olmur. Bu, epistemik oxunuşdur və müasir fizikada natamam sayılır.
2.  **Statistik oxunuş:** eyni hazırlanmış sistemlər ansamblında mövqe və impulsun səpələnmələri birlikdə ixtiyari kiçik ola bilməz. Bu, riyazi teoremdir və heç bir interpretasiyadan asılı deyil.
3.  **Ontoloji oxunuş** (Kopenhagen): hissəciyin eyni anda dəqiq mövqeyi və impulsu sadəcə mövcud deyil.

```sim qeyri-mueyyenlik
```

Vacib nəticə: qeyri-müəyyənlik prinsipi özlüyündə determinizmi təkzib etmir. De Broyl–Bom nəzəriyyəsində hissəciklərin hər an dəqiq trayektoriyası var, lakin həmin nəzəriyyə qeyri-müəyyənlik münasibətlərini tam ödəyir (bax: 6.2). Heyzenberqin 1927-ci ildə səbəbiyyətin qəti olaraq etibarsız olduğu barədə nəticəsi epistemik fərziyyədən ontoloji nəticəyə keçid idi və bu keçid məntiqi cəhətdən zəruri deyil.

## 3.8. İndeterminizmin "üzü": tək elektron interferensiyası

Akira Tonomura və həmkarları (1989) elektronları ikiqat yarıq qurğusundan bir-bir buraxırdılar. Hər elektron ekranda təsadüfi görünən bir nöqtəyə düşür; minlərlə elektrondan sonra isə interferensiya zolaqları yaranır.

```video iki-yariq
caption: Video (1 dəq 32 san, səssiz): iki yarıq təcrübəsi — güllələr, dalğa görünüşü, elektronlar bir-bir və yol məlumatı. Aşağıdakı alətdə eyni təcrübəni özünüz idarə edə bilərsiniz.
label: İki yarıq təcrübəsi: dalğa və hissəcik görünüşü (video)
```

```sim iki-yariq
```

Bu təcrübə kvant indeterminizminin klassik nümunəsidir: fərdi hadisə səviyyəsində təsadüf, kollektiv səviyyədə dəqiq statistik qanunauyğunluq. Lakin bu təcrübə də interpretasiyaya açıqdır: Bom nəzəriyyəsində hər elektronun düşəcəyi yer onun bilinməyən başlanğıc mövqeyi ilə tam müəyyən olunur.
