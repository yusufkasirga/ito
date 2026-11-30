# ITO — 30 Kasım 2026 geliştirme ve doğrulama raporu

**Kapsam:** Kullanıcı deneyimi, ana sayfa, SEO, AEO, teknik mimari ve işletim kalitesi.  
**İncelenen canlı temel:** `yusufkasirga/ito`, `main`, `63cb34010b04ab2e1e3c210d219ed65b9eed32da`.  
**Temel sürümün zamanı:** 30 Kasım 2026, 08.40 Türkiye saati. Vercel dağıtımı başarılı; canlı ana sayfa ayrıca HTTP ve tarayıcı üzerinden görüldü.  
**Geliştirme dalı:** `codex/ito-quality-20261130`.  
**Kod incelemesi:** [PR #52](https://github.com/yusufkasirga/ito/pull/52)  
**Çalışan önizleme:** [ITO önizlemesi](https://ito-git-codex-ito-quality-20261130-yusufkasirgas-projects.vercel.app/)  
**Hazırlanan commit:** [ebf8e1a2](https://github.com/yusufkasirga/ito/commit/ebf8e1a2eac95b0a0ac381dd9d38130a0895ddd9)

## 1. Yönetici değerlendirmesi

28 Kasım tarihli nihai denetim gerçek sorunları gösteriyor; ancak 30 Kasım canlı sürümündeki tamamlanmış işleri de hesaba katmak gerekiyor. Güncel sürüm, ana sayfayı sunucu bileşenine taşımış, görünür arama ve ücret açıklamasını eklemiş, içerik sunumunu birleştirmiş ve sağlık hizmeti kapsamını genel bilgiyle sınırlandırmış. Bu rapordaki yeni çalışmalar bu sürümün üzerine uygulanmıştır. Önceki çalışma ağacındaki değişiklikler güncel sürümün yerine geçirilmemiştir.

Bu paketin odağı, ziyaretçinin doğru cevabı bulması, tarayıcı ve arama motoruna tutarlı belge sunulması ve başvuruların güvenilir yönetilmesidir. Sayfa, kod satırı veya stok fotoğraf sayısı kalite göstergesi olarak kullanılmamıştır. Ana sayfaya 24 doğrudan hedef eklenmiş; yeni, sabit 30 sorguluk kabul setinde arama başarısı 24/30'dan 30/30'a yükselmiştir. Beş dilde 28 konuya özgü kısa cevap, toplam 140 makale girişine uygulanmıştır. Geçmiş Antalya etkinliğinin beş dildeki girişi ayrıca arşiv özeti olarak düzeltilmiş ve doğrudan cevap sayısından çıkarılmıştır. Tam HTML taramasının AEO sonucu aşağıda ayrıca verilmiştir.

Teknik tarafta eşzamanlı düzenlemelerin birbirini ezmesi önlenmiş, kişisel alanları aktif kayıttan kaldıran yetkili silme işlemi eklenmiş, bildirim durumları ve sınırlı yeniden deneme görünür hale getirilmiştir. Makale bağlamına bağlı geri bildirim deposu ve yönetici özeti de kodlanıp sahte sağlayıcılarla test edilmiştir. Yeni geri bildirim özelliği, gerçek ortamda veri akışı ve saklama işlemi doğrulanana kadar varsayılan olarak kapalıdır.

**Yayın durumu:** Taslak PR #52 ve Vercel önizlemesi hazırdır. Son uygulama commit’inde GitHub CI başarılıdır. Canlı ana dalda birleştirme yapılmamıştır. Kayıt, bildirim, silme ve yeni geri bildirim akışının gerçek sağlayıcıyla hazırlık ortamında doğrulanması; işletim sorumlularının ve saklama politikasının belirlenmesi ayrıca gereklidir. Kod değişikliğinin hazır olması, tüm bu işletim kapılarının kapanmış olduğu anlamına gelmez.

## 2. Hedefler ve puanların doğru yorumu

| Alan | Eski rapor | İstenen hedef | Bu paketin doğrulanmış durumu |
| --- | --- | --- | --- |
| Kullanıcı deneyimi | 531/1.000 = 53,1 | Artış; ilk etap için öneri ≥80 | Eski 1.000 senaryo yok. Yeni 30 sorguda 30/30; bu UX puanının yerine geçmez. |
| Ana sayfa | 20/40 = 50 | 75–80 | 24 doğrudan hedef eklendi. Eski 40 görev olmadan aynı puan yeniden hesaplanamaz. |
| SEO | 7/9 = 77,8 | ≥85 | 849 sitemap + 16 varyant, 865 HTTP kontrolde 0 bulgu. Özgün SEO puanı yeniden ölçülmedi. |
| AEO | 544/763 = 71,3 | ≥89 | 684/763 = %89,6 görünür doğrudan cevap kapsamı; harici AI başarısı veya bütün içeriklerin doğruluk puanı değildir. |
| Teknik mimari | 3/5 = 60 | 95 | Geri bildirim deposu eklendi; ilişkisel CMS ve işletim kanıtları açık. 95 tamamlandı iddiası yok. |

Ana sayfa hedefinin eski ölçekte karşılığı 30–32 başarılı görevdir; mevcut 20 sonuca en az 10–12 gerçek görev eklenmelidir. UX için önerilen 80 eşiği, aynı 1.000 görevde en az 800 doğrudan cevap ve mevcut sonuca göre 269 ek başarı gerektirir. Bu sayılar iş listesi büyüklüğü veya tasarım beğenisi değildir.

SEO ölçeği dokuz eşit kriterden oluştuğu için bir sonraki basamak 8/9, yani 88,9'dur. AEO'da payda 763 kalırsa 89 eşiği için en az 680 doğrudan cevap gerekir; başlangıca göre 136 ek cevap demektir. Bir özetin başlığını “Quick answer” yapmak yeterli sayılmamalıdır. Yeni girişler konuya özgü öneri, seçim veya kontrol adımlarını açıkça yanıtlar; fiyat, klinik başarı ya da güncel sefer garantisi üretmez.

Eski mimari ölçeğinde beş eşit kriter vardır; basamaklar 20 puandır. Dolayısıyla bu ölçek 95 üretemez. İlişkisel CMS ve geri bildirim deposu tamamlandığında eski ölçek 5/5, yani 100 olabilir. Daha ayrıntılı ilerleme için aşağıda ayrı bir 20 kriterli işletim çerçevesi önerilmiştir. Bunun 19/20 sonucu 95'tir; eski 60 ile doğrudan aynı ölçüm gibi karşılaştırılmamalıdır.

Orijinal denetimin 1.000 oturumu, 40 ana sayfa görevi ve 200 doğal sorgusu ek dosyada yer almıyor; bağlantılar yerel Mac dosya yollarına gidiyor. Bu ham setler geldiğinde aynı sürümde, aynı kabul ölçütleriyle tekrar çalıştırılmalıdır. Eksik veri yerine yeni testlerin sonuçları yazılmamıştır.

## 3. Güncel temel sürüm ve doğrulama yöntemi

Referans sürüm, [30 Kasım main commit'i](https://github.com/yusufkasirga/ito/commit/63cb34010b04ab2e1e3c210d219ed65b9eed32da) ve [PR #51](https://github.com/yusufkasirga/ito/pull/51) üzerinden doğrulandı. Canlı ana sayfanın başlığı “Travel Guides and Personal Planning”, H1'i “Your trip to Türkiye starts here.” olarak görüldü. Arama servisindeki eski önbellek, güncel canlı durumun kanıtı olarak kullanılmadı.

İlk canlı tarama 849 sitemap adresini ve dokuz ek liste varyantını kapsadı. Yeni denetim daha fazla liste varyantı içerir; bu nedenle toplam HTTP istek sayısı ile sitemap sayısı ayrı tutulur. Tarayıcıya gönderilen ilk HTML'de 163 yerelleştirilmiş belge İngilizce kök dil etiketi taşıyordu. Beş bağlantı eski 308 adresinden geçiyordu. Geçersiz/aşırı sayfa numaralarında indeksleme ve dil eşleri politikası da tutarsızdı.

HTML ile sitemap arasındaki 694 dil bildirimi farkı “tutarlılık” olarak kaydedildi. Büyük bölümü tek dilli sayfalardaki isteğe bağlı `en` ve `x-default` tekrarlarıdır. Google, dil eşlerinin HTML, HTTP başlığı veya sitemap üzerinden bildirilmesini destekler; bunların hepsini aynı anda zorunlu kılmaz. Ayrıca ana sayfanın sonundaki `/` farkı eşdeğer URL olarak normalleştirildi. Böylece isteğe bağlı tekrarlar ve URL yazımı gerçek kırık sayfalar gibi sunulmadı. [K1]

## 4. Kullanıcı deneyimi ve ana sayfa

### Uygulanan değişiklikler

Mevcut tasarım, sunucu bileşeni, üç başlangıç yolu ve isteğe bağlı film korunarak ücret bölümünden sonra altı konu grubunda 24 doğrudan bağlantı eklendi. Gruplar yolculuk öncesi hazırlık, varış ve ulaşım, rota ve konaklama, aile ve erişim, maliyet ve özel planlama, sağlık seyahati bilgisidir. Bağlantılar bir arama sonuç sayfasına göndermek yerine ilgili kanonik rehbere ulaşır. “Where to stay” kısayolu da doğrudan İstanbul konaklama rehberine bağlandı.

Ücret açıklamasında ITO planlama bedeli ile otel, rehber ve ulaşım sağlayıcılarının ücretleri ayrı anlatılıyor. Sağlık grubunun bilgi amacı görünür metinde belirtiliyor. Bu düzenleme klinik yönlendirme, sağlık koordinasyonu veya sağlık başvurusu açmıyor; 30 Kasım ürün kararı korunuyor.

360 piksel ve altındaki ekranlarda dekoratif görsel yüksekliği ve bazı boşluklar azaltıldı. İlk ziyaret hedefinin odak görünürlüğü ve kaydırma payı düzenlendi. Amaç, kullanıcının ilk kararı ve aramayı daha erken görmesi; geniş ekran görsel düzeni korunuyor. Vercel önizlemesinde masaüstü ana sayfa, 24 bağlantı ve arama→sonuç→rehber akışı görüldü; 1.348 piksel görünümde yatay taşma yoktu. Gerçek 360/390 piksel cihaz kontrolü ve klavye akışının tamamı yayın kapısı olarak kalır. Görsel kontrolde ortaya çıkan ok karakteri sorunu ayrıca fonttan bağımsız SVG ile giderildi.

Arama motorunda yalnızca somut gözlenen eksikler düzeltildi. IstanbulCard/Istanbulkart, read/reading ve apply/application eşdeğerlikleri eklendi. Özel gezi kapsamı ve sağlık bilgi kaydı, gerçek içerikleriyle uyumlu ifadeler taşıyor. “Without domestic flights” isteği, uçuşsuz rota niyeti olarak korunuyor; sağlık konusu filtresini ya da başka ülke kapsamını aşmıyor. Ayrı tıbbi seyahat sigortası sorusu mevcut kapsam rehberine ulaşabiliyor. Bilinmeyen sorulara uydurma cevap üreten genel bir gevşetme yapılmadı.

### Sonraki kabul ölçütleri

Yeni 30 sorgu seti başlangıç ve son ölçümde değişmedi; beklenen hedefler sonuca göre yeniden tanımlanmadı. İlk üçte doğru hedef 24/30'dan 30/30'a, sıfır sonuç sayısı 3'ten 0'a geldi. Bu, seçilen 30 sorgunun başarısıdır; bütün arama trafiğine veya tüm kullanıcı deneyimine genellenemez.

Eski 40 görev geldiğinde, ana sayfadan kaydırarak tek bağlantıyla doğrudan erişim ölçülmelidir. Bir bağlantının varlığı tek başına yeterli değildir: hedef sayfanın görevi gerçekten cevaplaması, mobilde bağlantının bulunabilmesi ve yanlış hizmet beklentisi yaratmaması gerekir. İlk saha testinde farklı deneyim düzeylerinden 5–8 katılımcıyla ilk ziyaret, gece varışı, ücret kapsamı, erişilebilir rota ve sağlık bilgisi ayrımı denenebilir. Bu sayı önerilen başlangıç araştırmasıdır; istatistiksel temsil iddiası değildir.

## 5. SEO ve çok dilli belge yapısı

Dil sorunu yalnız tarayıcı açıldıktan sonra JavaScript ile düzeltilmek yerine ilk HTML'de çözüldü. İngilizce sayfa girişleri URL değiştirmeyen bir rota grubuna taşındı; Almanca, Rusça, İspanyolca, Korece ve Çince kök belgeler doğru `html lang` değerini sunuyor. Ortak bileşenler ve içerik dosyaları çoğaltılmadı. Mevcut sayfa rotaları, API yolları, sitemap, robots ve ikonlar korundu. Belge dilinin programatik olarak doğru sunulması ekran okuyucu telaffuzu için de gereklidir. [K2]

Bu çözüm tüm siteyi dinamik hale getiren bir istek-başlığı yaklaşımı kullanmaz. Bunun karşılığı, farklı kök düzenler arasındaki dil geçişinde tam sayfa yüklemesidir. Çoklu kök yapısında bulunamayan adresler için genel 404 belgesi eklenmiştir. Etkinleştirilen Next.js genel 404 özelliği yükseltmelerde ayrıca regresyon kontrolüne alınmalıdır.

Hukuk sayfalarının dil eşleri ortak haritaya bağlandı. Rehber metaverisi ile sitemap bildirimleri aynı kaynaktan tutarlı üretiliyor. Eski beş dahili adres kanonik hedefe çevrildi. Geçersiz veya aralık dışı sayfalama varyantları indeks dışı bırakılırken normal ikinci sayfanın kendine ait canonical değeri korunuyor; serbest arama ve filtreler indekslenecek yeni içerik gibi sunulmuyor.

Otomatik denetim; HTTP durumunu, başlığı, tek H1'i, açıklamayı, canonical değerini, belge dilini, JSON-LD'nin ayrıştırılabilirliğini, sitemap dil eşlerinin karşılıklılığını ve liste varyantlarını kontrol eder. JSON-LD kontrolü mevcut blokların JSON olarak ayrıştırılabilirliğini ölçer; şema anlamını veya her sayfada bulunmasını zorunlu kılmaz. İç bağlantı kuralı bilinen alias ve eski /blogs yollarını denetler; tüm olası site içi bağlantıların HTTP ile gezildiği anlamına gelmez. Eski rapor dokuz kriterin test kodunu vermediği ve URL kümeleri farklı olduğu için özgün SEO puanı 9/9 olarak yeniden ilan edilmez. Bu kontroller sıralama, dizine alınma, zengin sonuç uygunluğu veya organik trafik artışı garantisi değildir. Search Console üzerinden gerçek indeksleme, seçilen canonical ve sorgu/sayfa performansı ayrıca izlenmelidir.

## 6. AEO, içerik doğruluğu ve editoryal çalışma

28 mevcut konuya beş dilde özgül kısa cevap yazıldı; toplam 140 yeni cevap bloğu var. Ayrı bir geçmiş etkinliğin beş dildeki özeti arşiv uyarısına çevrildi ve cevap kapsamına katılmadı. Örnekler arasında havaalanı seçimi, Cappadocia'da konaklama yeri, MuseumPass hesabı, erişim ihtiyaçlarına göre müze ziyareti, tren bağlantısı ve kış giriş saatleri var. Yanıtlar mevcut gövdeyle ilişkilidir; bir paragrafı genel “özet” etiketiyle otomatik yeniden sunmak değildir. Makale sunumunda `editorial-answer` ve `summary` ayrı işaretlenir; tarama bunları ayrı sayar.

Bu sayı yapısal cevap kapsamıdır. Bağımsız anlamsal incelemede 26 İngilizce cevap ana soruya somut yanıt verirken, uçuş ve 2027 ücretleri hakkındaki iki cevap mevcut kaynakların sınırlarını açıkça belirtir. Bu iki konu için bütün seferler veya fiyatlar birincil kaynakla doğrulanmış sayılmaz; çeviriler de anadil uzmanı onayı almış gibi sunulmaz.

Tarih ve belirsizlik korunmuştur. Antalya'nın 31 Ekim–20 Kasım 2026 dönemini anlatan giriş artık geçmiş zaman aralığı olduğunu açıklar. Bildirilen 2027 müze tarifeleri kesinleşmiş canlı satış fiyatı gibi yazılmaz. Termal gezi seçenekleri bir hastalığı tedavi etme vaadi taşımaz. Kurum yazarlığı, klinik uzman incelemesi olarak gösterilmez.

Araştırma sırasında bir ek içerik düzeltmesi yapıldı: önceki Ramazan yazısı Diyanet takvimine ulaşılamadığını söylüyordu. Resmî 2027 takvimi bu çalışmada açıldı; 8 Şubat başlangıcı ve 9–11 Mart Bayram tarihleri kaynakla bağlandı. İlgili beş dilde bu sınırlı doğrulama ve gerçek erişim tarihi işlendi. Bu işlem bütün yazıların yeniden doğrulandığı anlamına gelmez. [K3]

Vize denetimi de arama kalitesinden içerik doğruluğuna uzanan önemli bir bulgu verdi. Eski İngilizce/Almanca yazıdaki ABD ve Körfez ülkeleri genellemesi, İngiliz pasaport statüsü ayrımı, Katar'ın süre tanımı ve Çin olağan pasaportuna ilişkin eski bilgi resmî MFA/eVisa metinleriyle karşılaştırılarak düzeltildi. Pasaport geçerliliği tüm eVisa başvuruları için tek bir sayı gibi anlatılmıyor; vatandaşlık, belge türü, izinli kalış ve seyahat amacı kontrol ediliyor. Turistik giriş hakkı tıbbi amaç için otomatik yeterli sayılmıyor. Bu bir genel rehber düzeltmesidir; kişiye özel giriş veya vize sonucu vaadi değildir. [K4]

Ek olarak Side Tiyatrosu için iki resmî sayfanın kapsam farkı görünür hale getirildi; örenyerinin açık olması tiyatronun içinin açık olduğuna kanıt sayılmadı. İstanbul sergi rotasındaki 22 Kasım’da bitmiş Berksoy önerisi kaldırıldı; 27 Aralık Yoko Ono ve 31 Ocak 2027 Frank Bowling tarihleri kurum sayfalarından kontrol edildi. Gümrük yazısındaki telefon kaydı anlatımı, ALO 123’ün 120 günlük kayıtsız kullanım açıklamasıyla düzeltildi. [K13–K16]

Değişen 145 içerikte güncelleme tarihi gerçek metin revizyon tarihi olan 30 Kasım 2026’dır. Yayın tarihleri ve mevcut kalite bayrakları değiştirilmedi. Yalnız yeniden açılan belirli kaynakların erişim tarihleri güncellendi; tüm kaynakların aynı gün yeniden doğrulandığı izlenimi oluşturulmadı. Yeni kaynak ekleri, önceki kaynak listesini koruyan ayrı değişiklik kaydıyla izlendi.

**Kalıcı editoryal süreç:** Her hassas veya zamanla değişen iddia için kaynak, sorumlu kişi, son kontrol tarihi, yeniden kontrol tarihi ve değişiklik gerekçesi tutulmalıdır. Vize, müze ücreti, ulaşım ve etkinlik içerikleri ayrı güncellik kuyrukları gerektirir. Sağlık içerikleri tıbbi iddia riski, kaynak eksiği ve lisanslı uzman incelemesi ihtiyacına göre önceliklendirilmelidir. Kaynak bağlantısının varlığı tek başına kaynağın iddiayı desteklediğini kanıtlamaz.

AEO kapsamı, harici yapay zekâ araçlarında alıntılanma veya önerilme ölçümü değildir. Google'ın güncel rehberi yararlı, erişilebilir ve özgün içeriği temel alır; özel bir AI dosyası veya işaretleme görünürlük garantisi sağlamaz. Google'ın Mayıs 2026 değişikliği sonrası SSS zengin sonucu desteği puan artışı olarak kullanılamaz; SSS okuyucuya yardımcı olduğu için tutulur. Search Console'un AI raporları hesapta kullanılabiliyorsa sayfa/ülke/cihaz kırılımındaki gösterimler ayrıca izlenebilir; bunlar site içi cevap sayısının yerine geçmez. [K5–K7]

## 7. Teknik mimaride uygulanan güvenilirlik değişiklikleri

**Eşzamanlı düzenleme:** Yönetici güncellemeleri kayıt sürümünü ve depolama ETag'ini birlikte kontrol eder. Eski ekrandan kaydetme başka bir operatörün notunu sessizce ezmek yerine 409 çakışması verir; arayüz taslağı korur. Eski kayıtlar sürüm 0 olarak okunabilir. Eski açık yönetici sekmesinin yeni dağıtımdan sonra yenilenmesi gerekebilir.

**Yetkili silme:** Silme işlemi oturum, aynı origin, kimlik ve sürüm denetiminden geçer. Kullanıcı arayüzü açık bir silme onayı ister. Aktif kayıttaki ad, iletişim, talep ve not alanları kaldırılır; yalnız teknik kimlik ve silme zamanı taşıyan bir işaret bırakılır. Bu işaret, eski bir isteğin aynı başvuruyu yeniden oluşturmasını engeller. Yedeklerin veya sağlayıcı kayıtlarının da silindiği iddia edilmez.

**Bildirim yaşam döngüsü:** `pending`, `sending`, `accepted`, `failed` durumları, deneme sayısı ve operatörün yeniden deneme eylemi eklenmiştir. Atomik, süreli claim eşzamanlı iki gönderimi sınırlar; eski claim sonucu yeni denemeyi ezemez. En fazla beş deneme vardır. Sağlayıcının kabulü, mesajın gelen kutusuna teslim edildiği anlamına gelmez. Belirsiz timeout sonrası dış sağlayıcı tam idempotency sunmuyorsa yinelenen bildirim ihtimali kalır.

**Başvuru kapsamı ve veri minimizasyonu:** Public form yalnız Tourism ve Other taleplerini kabul etmeye devam eder; sağlık, yatırım ve iş başvuruları tekrar açılmamıştır. Yönetici erişimi yapılandırılmadan başvuru alınmaz. Dış bildirim sağlayıcısına ad, e-posta, telefon veya talep ayrıntısı yerine mevcut genel “başvuru kaydedildi, panele bakın” mesajı gider. Başarı yanıtı kayıt başarısını ifade eder; teslim edildiği varsayımını üretmez.

**Bağlamsal geri bildirim:** Rehber yolu, dil, gerçek içerik sürümünün SHA-256 özeti, faydalı/faydalı değil seçimi ve sabit neden kodu kaydedilir. Serbest metin, isim, e-posta veya ham arama sorgusu yoktur. Aynı UUID ve aynı karar tekrarında yeni kayıt oluşmaz; farklı karar aynı kimlikle gelirse çakışma döner. Sunucu gerçek kanonik makale kimliğini doğrular, eski içerik sürümünü reddeder ve ayrı 30/saat oran sınırı kullanır. Ham IP geri bildirim belgesine yazılmaz; mevcut oran sınırlayıcı gizli anahtarlı adres özeti kullanır.

Yönetici özeti korunan API üzerinden ve kullanıcı istediğinde yüklenir. En fazla 2.000 metadata kaydı taranıp 500 yanıt okunur; sonuç örneklem sınırını açıkça belirtir. Yanıt sayısı benzersiz ziyaretçi veya temsili memnuniyet oranı değildir. 2.000 kayıt üstünde bu taramanın küresel olarak en son veya tüm yanıtları kapsadığı söylenemez. Ölçek büyüdüğünde indeksli/toplulaştırılmış bir depoya geçilmelidir.

**Devam eden sınırlar:** Blob üzerinde süreli claim ilişkisel transactional outbox değildir; otomatik kuyruk işleyicisi yoktur. Tam RBAC, kişiye bağlı operatör işlem günlüğü, otomatik saklama/silme işi, ilişkisel CMS, yedek geri yükleme ve sağlayıcı silme kanıtı bu pakette kurulmuş sayılmaz. Veritabanı seçimi, migration ve işletim modeli ayrıca tanımlanmalıdır. [K8–K9]

## 8. Teknik mimaride 95 için ayrı işletim çerçevesi

Bu çerçeve öneridir; mevcut sistemi keyfî olarak 95 gösteren bir yeniden puanlama değildir. Her kriter yalnız doğrulanmış kabul kanıtıyla 5 puan alır. 95 için en az 19 kriter geçmeli ve tüm kritik kapılar kapanmalıdır. “Kod mevcut”, “hazırlık ortamında doğrulandı” ve “canlıda izlendi” durumları ayrı tutulur.

| No | Kriter ve kabul kanıtı | Bu paket sonunda |
| --- | --- | --- |
| 1 | Sabit kaynak ve bağımlılıklarla tekrarlanabilir derleme | Üretim derlemesi geçti; 862 statik sayfa üretildi. |
| 2 | Güncel üretim bağımlılık denetimi | Üretim bağımlılık taraması: 0 bulgu. |
| 3 | Kaynak içerik kimliği, şema ve yayın doğrulaması | Mevcut süreç korunuyor; cevap alanı eklendi. |
| 4 | Doğru ilk HTML dili ve kararlı kanonik rotalar | Kod ve 865 URL denetimi geçti. |
| 5 | İlişkisel CMS ve sürümlü migration | Açık; teknoloji/işletim kararı gerekli. |
| 6 | Taslak–inceleme–yayın ve geri alma akışı | JSON hattı var; CMS editör akışı açık. |
| 7 | Kaynak–iddia–sorumlu incelemeci ilişkisi | Kısmi; hassas içerik kanıtı açık. |
| 8 | İçerik son kontrol/yeniden kontrol kuyruğu | Raporlama planı; sürekli işletim açık. |
| 9 | Özel veri deposu ve public-cache engeli — kritik | Kaynak/fixture kontrolü; gerçek ortam kapısı açık. |
| 10 | Kişiye bağlı yetki ve oturum denetimi — kritik | Mevcut tek yönetici modeli; RBAC açık. |
| 11 | Eşzamanlı kayıt güncelleme güvenliği | Sürüm/ETag ve negatif testler eklendi. |
| 12 | İdempotent kayıt ve silinen kaydın canlanmaması | Kod/test tamam; staging kanıtı açık. |
| 13 | Bildirim kuyruğu, retry ve yaş alarmı | Claim/operatör retry var; worker/alarm açık. |
| 14 | Kanıtlı saklama/silme, sağlayıcı ve yedek kapsamı — kritik | Aktif kayıt silme var; politika/işletim açık. |
| 15 | Yedek ve geri yükleme tatbikatı — kritik | Açık; hedef RPO/RTO ve gerçek restore gerekli. |
| 16 | Makale/dil/sürüme bağlı geri bildirim | Kod/test var; varsayılan kapalı. |
| 17 | Kişisel veri taşımayan olay ölçümü ve hata izleme | Mevcut analitik korunuyor; alarm/saha kanıtı açık. |
| 18 | CI'da derleme, arama ve render edilmiş HTML denetimi | İş akışı genişletildi; son uygulama commit’inde GitHub CI başarılı. |
| 19 | Gerçek ortamda kayıt–bildirim–panel–silme testi — kritik | Açık; sentetik kayıt ve yetkili staging gerekli. |
| 20 | Performans bütçesi, mobil erişim ve geri alma kanıtı | Yerel/örnek kontrol; saha p75 ve dağıtım tatbikatı açık. |

RPO, kabul edilen veri kaybı aralığı; RTO, geri dönüş süresi hedefidir. Bunları iş sahibi belirlemelidir. Trafik düşük olsa bile kimlik doğrulama, veri silme ve geri yükleme gibi kritik maddeler diğer puanlarla telafi edilemez.

## 9. İlk raporda görünmeyen veya puanla tek başına yakalanmayan işler

**Geçmiş etkinlik ve geçici fiyat yönetimi.** Bir içerik teknik olarak geçerli olabilirken karar anı geçmiş olabilir. Etkinlik bitiş tarihi, tarife yürürlük tarihi ve yeni sezon bilgisi ayrı alanlarda tutulmalı; içerik geçmişe geçtiğinde görünür durum etiketi ve güncel alternatif bağlantısı verilmelidir. Antalya girişindeki geçmiş dönem açıklaması bunun ilk somut uygulamasıdır.

**Uçuşsuz rota içeriğinde tutarlılık.** Önizlemede açılan mevcut rehber, doğrulanamayan belirli bir tren–feribot eşleşmesi ve gece treni seçeneğiyle çelişen “her aktarma günü yarım günden kısa” ifadesi içeriyordu. Bu kesin ifadeler kaldırıldı; bilet sisteminde doğrulanacak güzergâh, ayrı feribot teyidi ve gerçek kapıdan kapıya süre koşulu yazıldı. Operatör sayfasından okunabilir güncel program alınamadığı için yeni sefer veya fiyat doğrulaması iddia edilmedi.

**Aramanın anlam sınırları.** Uçuşsuz rota gibi olumsuz tercihler, tıbbi ihtiyacın türü ve başka ülke adları sıradan durak sözcükleri gibi atılmamalı. Yeni uçuşsuz rota kuralı bu sınırlı niyeti korur. Uzun vadede sorgu niyeti ve eş anlam sözlüğü içerik sahibi tarafından gözden geçirilmeli; başarısız sorular ham kişisel metin saklamadan konu kodlarına dönüştürülebilir.

**İçerik tedariki ve uzmanlık.** 400 yeni yazı veya 500 görselden önce, mevcut 763 yazının eksik cevapları ve kaynak ilişkileri tamamlanmalıdır. Klinik içerikte kurum yazarı yerine gerçekten incelemiş kişinin adı, yetkinliği ve kapsamı gerekir. Bu bilgi uydurularak eklenmemelidir. Yeni fotoğraflar için hak, kaynak, konum, alternatif metin ve kullanım amacı kayıt altına alınmalıdır.

**İşletilebilir ölçüm.** Dönüşüm olayları “arama gönderildi”, “sonuç açıldı”, “form başladı” ve “başvuru kaydedildi” gibi açık tanımlara bağlanmalı. E-posta teslimiyle kayıt başarısı ayrılmalıdır. Serbest arama metni, isim veya sağlık ayrıntısı analitik payload'ına taşınmamalı. Makale geri bildirimi anonimlik vaadiyle sunulmamalı; ilgili yol, zaman ve teknik kimlik için saklama ve erişim politikası bulunmalıdır. [K8]

**Performansın gerçek ölçümü.** LCP ≤2,5 saniye, INP ≤200 milisaniye ve CLS ≤0,1 eşikleri p75 saha verisiyle değerlendirilmelidir. Yerel HTTP yanıt süresi, bir Lighthouse puanı ya da masaüstü ekran görüntüsü bunların yerine geçmez. İlk aşamada mobil açılış görseli, font aktarımı, istemci JavaScript'i ve üçüncü taraf betikleri için bütçe belirlenmeli; gerçek cihaz verisi yeterli olduğunda izlenmelidir. [K10]

## 10. Öncelikli uygulama sırası ve tamamlanma koşulları

| Paket | İş ve sorumlu rol | Tamamlanma kanıtı | Planlama tahmini |
| --- | --- | --- | --- |
| P0-A | Yayın/hazırlık ortamı doğrulaması — geliştirici + işletim sahibi | Sentetik form, kayıt, panel, bildirim kabulü, silme, no-store ve rollback kanıtı | Ortam hazırsa 1–2 iş günü |
| P0-B | Hassas ve eski içerik incelemesi — editör + gerekli alan uzmanı | Risk sınıfı, kaynak/iddia eşlemesi, gerçek sorumlu ve kontrol tarihi | İlk öncelikli grup 3–5 iş günü |
| P1-A | Bu paketin UI, SEO ve arama değişikliklerinin yayını — geliştirici | CI, önizleme, HTTP taraması ve kabul edilen responsive kontrol | Kapılar kapanınca 1 yayın çevrimi |
| P1-B | Eski görevlerle yeniden ölçüm — ürün sahibi + QA | Aynı 1.000/40/200 setinde sonuç ve hata sınıfları | Ham set geldikten sonra 1–2 iş günü |
| P1-C | Geri bildirim pilotu — geliştirici + editör | Staging kaydı/özeti, saklama kararı, beş dil klavye kontrolü | Ortam hazırsa 1–2 iş günü |
| P2-A | İlişkisel CMS, rol ve yayın akışı — teknik sorumlu + editör | Migration, kısıtlar, yetki negatif testleri, sürüm geri alma | Kapsam netleştikten sonra 1–3 hafta |
| P2-B | Worker, gözlemleme, yedek ve silme işletimi — teknik sorumlu | Alarm tatbikatı, retry sınırları, restore ve saklama kanıtı | Altyapıya göre 3–7 iş günü |
| P3 | Kullanıcı araştırması ve saha performansı — ürün + tasarım | Gerçek görev başarısı, hata oranı, CWV p75 ve aksiyonlar | Yeterli trafik/katılımcıya bağlı |

Süreler teklif veya teslim taahhüdü değildir; mevcut kodu bilen küçük bir ekip, erişilebilir ortamlar ve içerik sahiplerinin zaman ayırdığı varsayımıyla planlama aralığıdır. Alan uzmanı bulunması, hesap erişimi veya veri taşınması bekleniyorsa süre uzar. Önce yayın güvenilirliği ve karar görevleri, sonra CMS ve sürekli işletim tamamlanmalıdır.

## 11. Son doğrulama ve sınırlar

| Kontrol | Sonuç | Kapsam / sınır |
| --- | --- | --- |
| Üretim derlemesi | Başarılı | 862 statik sayfa üretildi. |
| Otomatik testler | 165/165 | 65 blog, 18 form, 78 yönetici/depo, 4 rota kontrolü. |
| Yeni arama kabul seti | İlk 3: 30/30 | Aynı 30 sorgu; sıfır sonuç 0. Eski 1.000/200 setinin yerine geçmez. |
| Render edilmiş HTML | 865 URL, 0 bulgu | 849 sitemap hedefi ve 16 ek varyant; tanımlı teknik kurallar. |
| Doğrudan cevap kapsamı | 684/763 = %89,6 | 79 özet ayrı; beş geçmiş etkinlik uyarısı cevap kapsamına katılmadı. |
| Üretim bağımlılıkları | 0 bulgu | Başlangıç sürümü de temizdi; yeni bir kazanım olarak sayılmadı. |
| Değişen kaynaklarda lint | 0 hata | İki önceden var olan image uyarısı sürüyor. |
| GitHub CI | Başarılı | Son uygulama commit’i ebf8e1a2; run 46368135476. |
| Vercel önizlemesi | Hazır ve görüldü | Masaüstü ana sayfa, 24 hedef, arama→rehber akışı ve SVG oklar doğrulandı. |
| Mobil / saha performansı | Açık | 360/390 px cihaz, tam klavye akışı ve p75 saha verisi ölçülmedi. |
| Gerçek sağlayıcı ve veri işlemi | Açık | Fixture testleri yapıldı; canlı başvuru/silme veya gerçek bildirim gönderilmedi. |
| Üretim yayını | Taslak PR #52 | Ana dala birleştirme yapılmadı; geri bildirim varsayılan kapalı. |

Kod ve otomatik fixture testleri gerçek kullanıcı kayıtları, gerçek e-posta teslimi veya üretim hesabı işlemleri değildir. Bu çalışma geliştirme amacıyla canlı başvuru göndermemiş, gerçek kaydı silmemiş ve sağlık hizmeti kapsamını tekrar açmamıştır. Üretim bağımlılık taramasının temiz olması bütün uygulamanın güvenli olduğunun kanıtı değildir.

Yeni denetim betikleri ve işlemsel notlar depoda tutulur. `scripts/seo/audit.mjs` çalışır bir derlemenin gerçek HTML'ini okur. `scripts/search/high-intent-en-30.json` ayrı yeni arama setini tanımlar. `docs/operations/article-feedback.md` kapalı özelliğin etkinleştirme ve geri alma koşullarını açıklar. Test çıktıları hangi kaynak commit'i ve hangi vaka özeti üzerinde üretildiğiyle birlikte değerlendirilmelidir.

**Karar için gereken somut eksikler:** Orijinal 1.000/40/200 görev dosyaları; yetkili hazırlık ortamı ve sağlayıcı akışı; veri saklama/geri yükleme sorumlusu; hassas içerik incelemecisi; ilişkisel CMS'nin editör ve yetki gereksinimleri. Bunlar olmadan UX'nin eski ölçekte 80'e, ana sayfanın 75–80'e veya işletim mimarisinin 95'e ulaştığı doğrulanmış gibi yazılmamalıdır.

## 12. Kaynaklar ve kanıtlar

Önceki durumun kaynağı kullanıcı tarafından eklenen `ITO-final-master-audit.md` (28 Kasım 2026) dosyasıdır. Güncel kaynak kodu ve canlı tarama ayrı kanıt katmanlarıdır. Aşağıdaki resmî rehberler önerilerin dayanağıdır; proje testlerinin yerine geçmez.

- **K1 — Google, dil eşleri:** [Kaynak 1](https://developers.google.com/search/docs/specialty/international/localized-versions)
- **K2 — W3C, sayfa dili:** [Kaynak 1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)
- **K3 — Diyanet, 2027 dinî günler:** [Kaynak 1](https://vakithesaplama.diyanet.gov.tr/icerik.php?icerik=154)
- **K4 — Türkiye Dışişleri, vize bilgileri:** [Kaynak 1](https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa) ; [Kaynak 2](https://www.evisa.gov.tr/en/info/)
- **K5 — Google, üretken arama optimizasyonu:** [Kaynak 1](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- **K6 — Google, arama değişiklikleri:** [Kaynak 1](https://developers.google.com/search/updates)
- **K7 — Search Console, AI performans raporu:** [Kaynak 1](https://support.google.com/webmasters/answer/16984139)
- **K8 — OWASP, kayıt günlükleri:** [Kaynak 1](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
- **K9 — AWS, transactional outbox:** [Kaynak 1](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
- **K10 — web.dev, Core Web Vitals:** [Kaynak 1](https://web.dev/articles/vitals)
- **K11 — Google, yararlı ve güvenilir içerik:** [Kaynak 1](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- **K12 — Next.js, kimlik ve yetkilendirme:** [Kaynak 1](https://nextjs.org/docs/app/guides/authentication)
- **K13 — Side resmî kayıtları:** [Kaynak 1](https://www.turkishmuseums.com/museum/detail/1971-antalya-side-archeological-site/1971/4) ; [Kaynak 2](https://muze.gov.tr/muze-detay?SectionId=SDO01&DistId=SDO)
- **K14 — İstanbul sergi kurumları:** [Kaynak 1](https://www.istanbulmodern.org/en/exhibitions/semiha-berksoy-aria-of-all-colors) ; [Kaynak 2](https://sakipsabancimuzesi.org/en/sergiler-ve-etkinlikler/sergi/78) ; [Kaynak 3](https://peramuseum.org/exhibition/frank-bowling-creation-and-destruction-/1324)
- **K15 — ALO 123, cihaz kaydı:** [Kaynak 1](https://123.gov.tr/sayfa?s=sss)
- **K16 — Ticaret Bakanlığı, yolcu işlemleri:** [Kaynak 1](https://ticaret.gov.tr/gumruk-islemleri/sikca-sorulan-sorular/english/passenger-transactions)

Değişikliklerin tamamı ve yürütülebilir doğrulamalar için baştaki kod incelemesi bağlantısı kullanılmalıdır. Bu raporun puan tablosu yalnız ölçümün kapsamı kadar güçlüdür; kod, hazırlık ortamı ve canlı kullanıcı sonucu birbirinin yerine yazılmamıştır.
