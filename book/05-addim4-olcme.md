# 4-cü addım. Ölçmə problemi: determinizm mübahisəsinin mərkəzi

Ölçmə problemi kvant mexanikasında determinizm sualının əsl yeridir. Şrödinger tənliyi deterministikdirsə və ölçmə cihazları da kvant sistemləridirsə, ölçmə nəticələrinin təsadüfiliyi haradan gəlir?

## 4.1. Problemin addım-addım qurulması

1.  Elektron superpozisiyadadır: α\|↑⟩ + β\|↓⟩.
2.  Ölçmə cihazı da atomlardan ibarətdir, deməli o da kvant sistemidir. Onun göstəricisinin üç halı var: "hazır" (G₀), "↑ göstərir" (G↑) və "↓ göstərir" (G↓).
3.  Cihaz düzgün işləyirsə, ↑ elektronu göstəricini G↑ halına, ↓ elektronu isə G↓ halına keçirir.
4.  Şrödinger tənliyi xətti olduğu üçün superpozisiya cihaza ötürülür:

$$\left( \alpha\,\left| \uparrow \right\rangle + \beta\,\left| \downarrow \right\rangle \right) \otimes \left| G_{0} \right\rangle\; \overset{\; \widehat{U}\; }{\rightarrow}\; \alpha\,\left| \uparrow \right\rangle\left| G_{\uparrow} \right\rangle\; + \; \beta\,\left| \downarrow \right\rangle\left| G_{\downarrow} \right\rangle$$

::: {.izah qat="laplas" sim="olcme"}
Sözlə
:   Elektron superpozisiyadadırsa, ölçmə cihazı ilə qarşılıqlı təsirdən sonra cihaz da superpozisiyaya düşür: "↑ göstərir" və "↓ göstərir" halları elektronun çəkiləri ilə birlikdə qalır.

Simvollar
:   - $\otimes$ — iki sistemin, elektron və cihazın, birgə halı.
    - $\left| G_{0} \right\rangle$ — cihazın "hazır" halı; $\left| G_{\uparrow} \right\rangle$, $\left| G_{\downarrow} \right\rangle$ — "↑ göstərir" və "↓ göstərir" halları.
    - $\widehat{U}$ — ölçmə qarşılıqlı təsiri zamanı Şrödinger tənliyinin verdiyi təkamül (3.3).
    - $\alpha$, $\beta$ — elektronun amplitudaları; ölçmədən sonra onlar elektron və cihaz cütünə keçir.

Nümunə
:   ↑ halındakı elektron ($\alpha = 1$, $\beta = 0$) cihazı tək $G_{\uparrow}$ halına keçirir: problem yoxdur. $\alpha = \beta = 1/\sqrt{2}$ olduqda isə xəttilik nəticəni də bölür: cihaz eyni çəki ilə həm $G_{\uparrow}$, həm $G_{\downarrow}$ halındadır.

Determinizm üçün
:   Bu, Laplas qatıdır və problem də buradadır: deterministik təkamül tək nəticə vermir. Biz isə həmişə tək nəticə görürük; deməli, ya tənlik ölçmədə pozulur, ya dalğa funksiyası tam təsvir deyil, ya da hər iki nəticə həqiqətən reallaşır (4.1-in 6-cı bəndi).
:::

5.  Nəticədə cihazın özü "↑ göstərir" və "↓ göstərir" hallarının superpozisiyasına düşür. Lakin biz həmişə yalnız bir müəyyən nəticə görürük.
6.  Deməli, ya Şrödinger tənliyi ölçmə zamanı pozulur, ya dalğa funksiyası reallığın tam təsviri deyil, ya da hər iki nəticə həqiqətən reallaşır.

```sim olcme
```

## 4.2. Şrödingerin pişiyi (1935)

Ervin Şrödinger (Erwin Schrödinger) bu problemi qəsdən absurd misalla göstərdi. Qapalı qutudakı pişiyin taleyi radioaktiv atomun parçalanmasına bağlanır: atom parçalansa, mexanizm zəhəri buraxır. Şrödinger tənliyinə görə bir saatdan sonra sistem "diri pişik" və "ölü pişik" hallarının superpozisiyasıdır.

Şrödingerin məqsədi pişiyin həqiqətən "yarıdiri" olduğunu iddia etmək deyildi. O, mikroskopik qeyri-müəyyənliyin makroskopik qeyri-müəyyənliyə çevrildiyini və standart formalizmin bu keçidi necə həll etdiyinin aydın olmadığını göstərmək istəyirdi.

```sim pisik
```

## 4.3. Modlinin trilemması

Tim Modlin (Tim Maudlin, 1995) ölçmə problemini üç iddianın uyğunsuzluğu kimi formalaşdırmışdır:

- **(A) Tamlıq:** dalğa funksiyası sistemin bütün fiziki xassələrini təsvir edir.
- **(B) Xəttilik:** dalğa funksiyası həmişə xətti Şrödinger tənliyi ilə təkamül edir.
- **(C) Müəyyənlik:** ölçmələrin həmişə tək, müəyyən nəticəsi olur.

Bu üç iddia birlikdə doğru ola bilməz. Hər ardıcıl interpretasiya onlardan birini rədd etməlidir və determinizm sualının cavabı məhz hansının rədd edildiyindən asılıdır.

:::: figure
![Modlinin trilemması · 3 fərziyyə, 3 interpretasiya](img/fig-modlin-trilemma.png)

::: caption
Şəkil 2. Üç çıxışdan ikisi deterministik, biri indeterministik nəzəriyyəyə aparır: determinizmin taleyi hansı fərziyyədən imtina edildiyindən asılıdır.
:::
::::

```sim modlin
figure: 2
```

- **A-dan imtina:** dalğa funksiyasına əlavə dəyişənlər — məsələn, hissəciklərin dəqiq mövqeləri — qəbul olunur. Nəticə de Broyl–Bom nəzəriyyəsidir və o, deterministikdir.
- **B-dən imtina:** Şrödinger tənliyinə real, təsadüfi kollaps mexanizmi əlavə olunur. Nəticə GRW və CSL nəzəriyyələridir və onlar indeterministikdir.
- **C-dən imtina:** bütün nəticələr reallaşır, dünya budaqlanır. Nəticə Everett interpretasiyasıdır və o, qlobal səviyyədə deterministikdir.

Kopenhagen interpretasiyası trilemmanı "ölçmə" anlayışını ilkin, təhlil olunmayan anlayış kimi qəbul etməklə kənara qoyur. Con Bell (John Bell, 1990) bunu tənqid edərək "ölçmə" sözünün fundamental fizikanın dilindən çıxarılmasını tələb edirdi: fundamental nəzəriyyə ölçmənin nə olduğunu özü izah etməlidir.

## 4.4. Dekogerensiya: nəyi həll edir, nəyi həll etmir

Dekogerensiya nəzəriyyəsi (Zeh 1970; Zurek 1981, 2003) makroskopik superpozisiyaları niyə görmədiyimizi izah edir, lakin konkret bir nəticənin niyə reallaşdığını izah etmir.

- Ölçmə cihazı ətraf mühitlə — hava molekulları, fotonlar, istilik şüalanması ilə — daim qarşılıqlı təsirdədir. Bu təsir nəticəsində budaqlar arasındakı faza əlaqələri praktik olaraq geri qaytarılmaz şəkildə mühitə yayılır.
- Nəticədə interferensiya müşahidə olunmur və cihaz lokal olaraq klassik ehtimal qarışığı kimi görünür.
- Lakin bütövlükdə sistem və mühit hələ də superpozisiyadadır. Dekogerensiya Şrödinger tənliyinin nəticəsidir, yəni özü deterministikdir və "hansı nəticə?" sualına cavab vermir (Schlosshauer 2004).

```sim dekogerensiya
```

Buna görə dekogerensiya interpretasiyanı əvəz etmir, lakin hər müasir interpretasiyanın mühüm tərkib hissəsidir. Xüsusilə Everett interpretasiyasında budaqların nə vaxt və hansı bazisdə ayrıldığını məhz dekogerensiya müəyyən edir.
