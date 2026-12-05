# 3-cü addım. Kvant mexanikasının formal strukturu: deterministik nüvə və ehtimali qabıq

Kvant mexanikası eyni zamanda həm deterministik, həm də indeterministik nəzəriyyədir: halın təkamülü tam deterministikdir, ölçmə nəticələri isə yalnız ehtimalla verilir. Bu addımda formalizm sadə bir nümunə — elektronun spininin ölçülməsi (Stern–Gerlax tipli təcrübə) — üzərində izah olunur. Ölçmənin nəticəsi yalnız iki qiymət ala bilər: "yuxarı" (↑) və ya "aşağı" (↓).

```sim stern-gerlax
```

## Addım 3.1. Kvant halı

Sistemin vəziyyəti Hilbert fəzasında vektorla — kvant halı və ya dalğa funksiyası ilə — təsvir olunur. Klassik fizikada vəziyyət hissəciklərin mövqe və impulslarıdır. Kvant fizikasında isə vəziyyət mümkün ölçmə nəticələrinin ehtimallarını kodlaşdıran riyazi obyektdir.

## Addım 3.2. Superpozisiya

Elektron "yuxarı" və "aşağı" halların superpozisiyasında ola bilər:

$$\left| \psi \right\rangle = \alpha\,\left| \uparrow \right\rangle + \beta\,\left| \downarrow \right\rangle,\quad\quad|\alpha|^{2} + |\beta|^{2} = 1$$

Burada α və β kompleks ədədlərdir və ehtimal amplitudaları adlanır. Superpozisiya "elektron əslində ya yuxarı, ya aşağıdır, biz sadəcə bilmirik" demək deyil. Belə statistik qarışıq başqa istiqamətdə aparılan ölçmələrdə superpozisiyadan fərqli nəticələr verərdi və interferensiya təcrübələri bu fərqi eksperimental olaraq aşkar edir.

## Addım 3.3. Şrödinger tənliyi: deterministik təkamül

Ölçmə aparılmadıqca hal Şrödinger tənliyi ilə dəyişir:

$$i\hslash\,\frac{\partial}{\partial t}\,\left| \psi(t) \right\rangle = \widehat{H}\,\left| \psi(t) \right\rangle\quad \Longrightarrow \quad\left| \psi(t) \right\rangle = e^{- i\widehat{H}t/\hslash}\,\left| \psi(0) \right\rangle$$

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
