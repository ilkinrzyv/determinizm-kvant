# 1-ci addım. Anlayışların dəqiqləşdirilməsi

Determinizm sualına cavab verməzdən əvvəl onun dəqiq nə demək olduğunu müəyyənləşdirmək lazımdır. Ədəbiyyatdakı qarışıqlığın böyük hissəsi determinizmin proqnozlaşdırıla bilənliklə və səbəbiyyətlə eyniləşdirilməsindən yaranır.

## 1.1. Klassik formul: Laplas demonu

Pyer-Simon Laplas (Pierre-Simon Laplace) determinizmi 1814-cü ildə "Ehtimallar haqqında fəlsəfi esse" əsərində obrazlı formada ifadə etmişdir:

> Təbiəti hərəkətə gətirən bütün qüvvələri və onu təşkil edən varlıqların qarşılıqlı vəziyyətini müəyyən bir anda bilən, üstəlik bu məlumatları təhlil etməyə qadir olan zəka üçün heç nə qeyri-müəyyən olmazdı: gələcək də, keçmiş kimi, onun gözləri önündə olardı. (Laplace 1814, sərbəst tərcümə)

Sonralar bu təsəvvür "Laplas demonu" adlandırıldı. Laplasın formulunda iki fərqli iddia birləşir:

- **Ontoloji iddia:** dünyanın indiki vəziyyəti və təbiət qanunları gələcəyi birmənalı müəyyən edir.
- **Epistemoloji iddia:** kifayət qədər güclü zəka gələcəyi hesablaya bilər.

Müasir fəlsəfədə bu iki iddia ayrılır, çünki biri doğru, digəri yanlış ola bilər (bax: 1.4).

```sim laplas
```

## 1.2. Müasir formal tərif

Riçard Montequ (Richard Montague, 1974) və Con Erman (John Earman, 1986) xəttində determinizm konkret bir dünyanın deyil, qanunlar sisteminin xassəsi kimi tərif olunur. Təbiət qanunları L-ə tabe olan bütün mümkün dünyalar çoxluğunu M~L~ ilə işarə edək.

**Tərif.** L qanunları o zaman deterministik adlanır ki, M~L~-ə daxil olan istənilən iki dünya hər hansı bir anda eyni vəziyyətdə olduqda bütün digər anlarda da eyni vəziyyətdə olsun:

$$\forall\, W,W' \in \mathcal{M}_{L}:\quad\quad W\left( t_{0} \right) = W'\left( t_{0} \right)\; \Longrightarrow \; W(t) = W'(t)\quad\text{bütün }t\text{ üçün}$$

::: {.izah qat="laplas" sim="dunyalar"}
Sözlə
:   L qanunlarına tabe olan iki mümkün dünya hər hansı bir anda tam eyni vəziyyətdədirsə, onlar bütün digər anlarda da eynidir. Yəni qanunlar bir anın vəziyyətindən bütün tarixi, gələcəyi də, keçmişi də birmənalı müəyyən edir.

Simvollar
:   - $\forall$ — "istənilən", "hər bir".
    - $W$, $W'$ — iki mümkün dünya: hər biri bütün zaman boyunca bir tarixdir.
    - $\mathcal{M}_{L}$ — L qanunlarına tabe olan bütün mümkün dünyaların çoxluğu; $\in$ "daxildir" deməkdir.
    - $W(t_{0})$ — dünyanın $t_{0}$ anındakı vəziyyəti.
    - $\Longrightarrow$ — "onda", "buradan çıxır".

Nümunə
:   Nyuton mexanikasında iki dünyanın bütün hissəciklərinin mövqe və sürətləri $t_{0}$ anında eynidirsə və tənliyin həlli yeganədirsə, onların bütün keçmişi və gələcəyi də eynidir. Stoxastik qanunda isə eyni vəziyyətdən fərqli gələcəklər çıxa bilər; Nortonun günbəzi (2.3) bunun klassik fizikada da mümkün olduğunu göstərir.

Determinizm üçün
:   Tərifdə bilik, proqnoz və ya müşahidəçi yoxdur: determinizm qanunların xassəsidir. Sual tənliklərin həllinin yeganəliyi sualına çevrilir.
:::

Bu tərifin üç üstünlüyü var:

1.  Bilik, hesablama və müşahidəçi kimi epistemik anlayışlardan azaddır.
2.  Mübahisəli "səbəb" anlayışına müraciət etmir.
3.  Konkret fiziki nəzəriyyənin deterministik olub-olmadığını riyazi yoxlamağa imkan verir: sual tənliklərin həllinin yeganəliyi sualına çevrilir.

**İndeterminizm** bu şərtin pozulmasıdır: eyni başlanğıc vəziyyətindən eyni qanunlar altında fərqli gələcəklər mümkündür. Belə halda qanunlar adətən mümkün gələcəklərə ehtimal təyin edir; bu cür qanunlar stoxastik qanunlar adlanır. Erman həmçinin irəli (gələcəyə yönəlmiş) və geri (keçmişə yönəlmiş) determinizmi fərqləndirir: məsələn, kvant kollapsı irəli istiqamətdə indeterministikdir.

```sim dunyalar
```

## 1.3. Determinizmin növləri

Bu məqalənin mövzusu fiziki (nomoloji) determinizmdir. Digər növlər ondan məntiqi cəhətdən müstəqildir:

| Növ | Əsas iddia | Klassik nümunə | Bu məqalədə |
|-------------|------------------------|------------------------|-------------|
| Fiziki (kauzal, nomoloji) | Keçmiş vəziyyət və təbiət qanunları gələcəyi birmənalı müəyyən edir | Laplas, Nyuton mexanikası | Əsas mövzu |
| Məntiqi (fatalizm) | Gələcək haqqında hər mülahizə artıq indi doğru və ya yalandır | Aristotelin "sabahkı dəniz döyüşü" (Şərh haqqında, 9-cu fəsil) | 7.3 |
| Teoloji | İlahi əvvəlcədən bilmə və ya iradə gələcəyi təsbit edir | Avqustin; İslam kəlamında cəbriyyə–qədəriyyə mübahisəsi | Toxunulmur |
| Bioloji və psixoloji | Davranış genlər, mühit və ya psixi səbəblərlə müəyyən olunur | Davranışçılıq, sosiobiologiya | 7.2 |

## 1.4. Ən vacib fərq: determinizm proqnozlaşdırıla bilənlik deyil

Determinizm dünyanın necə olduğu (ontologiya), proqnozlaşdırıla bilənlik isə bizim nə bilə biləcəyimiz (epistemologiya) haqqındadır; bu iki xassə bir-birindən müstəqildir.

Birinci istiqamət: deterministik, lakin proqnozlaşdırıla bilməyən sistemlər mövcuddur. Edvard Lorenz (Edward Lorenz, 1963) atmosfer konveksiyasının sadə deterministik modelində başlanğıc şərtlərə həssas asılılığı kəş etdi. Başlanğıc məlumatdakı ən kiçik xəta zamanla eksponensial artdığı üçün tənliklər tam deterministik olsa da, uzunmüddətli proqnoz praktik olaraq mümkün deyil; bu, deterministik xaos adlanır.

```sim xaos
```

İkinci istiqamət: indeterministik, lakin statistik baxımdan dəqiq proqnozlaşdırılan sistemlər də mövcuddur. Tək radioaktiv atomun nə vaxt parçalanacağını heç bir nəzəriyyə demir, amma milyardlarla atomdan ibarət nümunənin yarımparçalanma dövrü yüksək dəqiqliklə proqnozlaşdırılır.

```sim parcalanma
```

| Sistem | Qanunların xarakteri | Proqnoz | Proqnozlaşdırılmazlığın mənbəyi |
|-----------------|----------------|----------------|-----------------------|
| Planetlərin hərəkəti (qısa müddətdə) | Deterministik | Mümkündür | — |
| Lorenz atmosferi (deterministik xaos) | Deterministik | Uzunmüddətli proqnoz mümkün deyil | Başlanğıc şərtlərə həssaslıq (epistemik) |
| Bom mexanikasında hissəcik (bax: 6.2) | Deterministik | Prinsipcə mümkün deyil | Başlanğıc mövqenin prinsipial bilinməzliyi |
| Radioaktiv nümunə (çoxlu atom) | Standart oxunuşda indeterministik | Statistik olaraq dəqiqdir | — |
| Tək atomun parçalanma anı | Standart oxunuşda indeterministik | Mümkün deyil | Ontik təsadüf (interpretasiyadan asılı) |

:::: figure
![Determinizm × proqnozlaşdırıla bilənlik · 2×2](img/fig-determinizm-proqnoz.png)

::: caption
Şəkil 1. Proqnozlaşdırıla bilənlik qanunların deterministik olub-olmamasından asılı deyil: dörd kombinasiyanın hər biri real nümunələrdə mövcuddur.
:::
::::

```sim matris-2x2
figure: 1
```

Deməli, "hadisəni proqnozlaşdıra bilmirik" faktından "hadisə determinə olunmayıb" nəticəsi məntiqi olaraq çıxmır. Kvant fizikası haqqında mübahisələrin böyük hissəsi bu qanunsuz keçiddən yaranır.

## 1.5. Determinizm və səbəbiyyət

Səbəbiyyət determinizmdən daha geniş anlayışdır: indeterministik dünyada da səbəblər ola bilər. Ehtimal səbəbiyyətində səbəb nəticənin ehtimalını artırır, onu zəruri etmir. Məsələn, radioaktiv mənbəyin yaxınlaşdırılması Geyger sayğacının tıqqıltı ehtimalını artırır, lakin hər tıqqıltının anını müəyyən etmir.

Fəlsəfi ənənədə səbəbiyyətin iki əsas modeli var:

- **Devid Hyum (David Hume, 1748):** səbəbiyyət zəruri əlaqə deyil, hadisələrin müntəzəm ardıcıllığıdır. Bu baxış ehtimal qanunlarına asanlıqla uyğunlaşır.
- **İmmanuel Kant (Immanuel Kant, 1781/1787):** səbəbiyyət təcrübəni mümkün edən apriori kateqoriyadır ("İkinci analogiya"). Kvant fizikası neo-kantçılar üçün ciddi problem yaratdı. Qrete Herman (Grete Hermann, 1935) kvant mexanikasının səbəbiyyəti ləğv etmədiyini, onu retrospektiv formada saxladığını müdafiə etdi: ölçmədən sonra nəticənin səbəbini izləmək mümkündür, amma əvvəlcədən proqnoz vermək mümkün deyil.

Maks Born (Max Born, 1926) bu ikiliyi dəqiq ifadə etmişdi: hissəciklərin hərəkəti ehtimal qanunlarına tabedir, ehtimalın özü isə səbəbiyyət qanununa uyğun yayılır. Bu fikir 3-cü addımda formalizm səviyyəsində görünəcək.

## 1.6. Ehtimalın interpretasiyaları

Kvant ehtimallarının təbiəti determinizm sualının açarıdır: ehtimal biliyimizin məhdudluğunu, yoxsa dünyanın özündəki təsadüfü ifadə edir?

| İnterpretasiya | Ehtimal nədir? | Determinizmlə münasibəti | Əsas müəlliflər |
|-----------------|-----------------------|------------------|---------------|
| Epistemik (klassik) | Məlumatsızlığımızın ölçüsü | Deterministik dünya ilə tam uyğundur | P.-S. Laplace |
| Tezlik | Uzun seriyalarda nisbi tezliyin limiti | Neytraldır | R. von Mises, H. Reichenbach |
| Meyl (propensivlik) | Fiziki şəraitin obyektiv dispozisiyası | Ontik indeterminizmi dəstəkləyir | K. Popper (1959) |
| Subyektiv (Bayes) | Rasional agentin inam dərəcəsi | Neytraldır; QBism-in əsasıdır | F. Ramsey, B. de Finetti |
| Obyektiv şans | İnamı məhdudlaşdıran fiziki kəmiyyət ("Əsas prinsip") | İndeterministik qanunlarla uyğundur | D. Lewis (1980) |

Laplasçı mənzərədə ehtimal yalnız epistemikdir. Ontik ehtimal, yəni dünyanın özünə məxsus təsadüf ideyası ilk dəfə kvant fizikası ilə ciddi elmi əsas qazandı.


```sim tezlik
```