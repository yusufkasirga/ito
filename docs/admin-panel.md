# Başvuru yönetim paneli

Güncelleme 30 Kasım 2026. Panel adresi `/admin`. Kullanıcı adı yoktur ve giriş yönetici şifresiyle yapılır. Ziyaretçiler hesap oluşturmaz. Başvurular **private Vercel Blob** içinde saklanır.

## Kurulum

1. Vercel'de `ito` projesinin **Storage → Create Storage → Blob** adımından erişimi **Private** olan bir store oluşturun veya bu özelliğe ayrılmış mevcut private store'u bağlayın. Public store kullanmayın.
2. Production ortamına gerçek başvurular için ayrılmış store'u bağlayın. Hazırlık testi için erişim korumalı bir Preview dağıtımına ayrı bir private store bağlayın. Mevcut SDK, Vercel üzerinde platformun OIDC kimliğini ve store bağlantısını kullanır. Bağlantının eklediği `BLOB_STORE_ID` ve `BLOB_WEBHOOK_PUBLIC_KEY` ayarlarını koruyun. Development erişimini yerel test gerektiğinde ekleyin.
3. Aynı ortamlarda iki yönetici sırrını ayarlayıp yeniden dağıtın. İlgili ortam değişkenleri:

| Değişken | İçerik |
| --- | --- |
| `BLOB_STORE_ID` | Store bağlantısının otomatik eklediği kimlik; Vercel OIDC yetkilendirmesiyle kullanılır |
| `BLOB_WEBHOOK_PUBLIC_KEY` | Vercel'in bağlantı sırasında eklediği platform ayarı; yönetici şifresi değildir |
| `ITO_ADMIN_PASSWORD_HASH` | `lib/admin-auth.mjs` içindeki `hashPassword` fonksiyonuyla üretilmiş scrypt özeti: `salt:key` biçiminde 32 hex karakter tuz ve 64 hex karakter türetilmiş anahtar |
| `ITO_ADMIN_SESSION_SECRET` | Kriptografik rastgele en az 32 bayt; örneğin `randomBytes(32).toString('hex')` ile üretilmiş gizli değer |
| `BLOB_READ_WRITE_TOKEN` | İsteğe bağlı, Vercel dışındaki yerel çalışma için gizli fallback; Vercel üzerinde zorunlu değildir |

Şifreyi güvenli bir parola yöneticisinde tutun. Düz metin şifreyi, hash üretim girdisini, session secret'ı, isteğe bağlı Blob anahtarını veya platformun OIDC token'ını Git'e, dokümana, PR'a veya herkese açık loglara eklemeyin. Bu sunucu değişkenlerinin hiçbirine `NEXT_PUBLIC_` prefix'i vermeyin. OIDC token'ını elle kopyalayıp sabitlemeyin; SDK platform kimliğini kendisi kullanır. Mevcut Web3Forms bildirim yapılandırması ayrı kalır; onun form anahtarı yönetici erişimi sağlamaz. Storage/erişim ayarları tamamlanmadan panelin etkin olduğunu söylemeyin.

## Günlük kullanım

- Şifreyle girişten sonra son oluşturulan veya güncellenen **200** kayıt yüklenir ve başvuru tarihine göre yeniden eskiye gösterilir. Arama, durum filtreleri ve sayaçlar yalnızca yüklenen bu kayıtları kapsar; tüm zamanlara ait analitik değildir.
- Durumlar: **Yeni**, **İletişime geçildi**, **Tamamlandı**. Ekip notu en fazla **5.000 karakterdir**; ödeme bilgisi, pasaport veya tıbbi belge eklemeyin.
- E-posta ve WhatsApp bağlantıları görüşmeyi başlatmak üzere ilgili uygulamayı açar; panel kendiliğinden mesaj göndermez.
- Yeni formlarda önce kalıcı başvuru kaydı oluşturulur. Ziyaretçinin seçtiği gezi ayrıntıları veya ilettiği genel soru yetkili panelde başvuruyla birlikte gösterilir. Web3Forms başvurunun tüm ayrıntılarını ekibin e-posta kutusuna (itineraryofturkiye@gmail.com) gönderir; e-postayı yanıtlamak doğrudan ziyaretçiye yazar (26 Aralık 2026'dan beri). Web3Forms ücretsiz planda sunucudan gelen gönderimleri reddettiği (403) için e-postayı sunucu hazırlar, ziyaretçinin tarayıcısı gönderir (26 Aralık 2026 düzeltmesi; öncesinde hiçbir bildirim e-postası çıkmamıştı). Tarayıcı gönderimi engellerse (ör. reklam engelleyici) e-posta gelmez ama kaydedilmiş başvuru panelde kalır; bu yüzden paneli de düzenli kontrol edin. Kayıt başarısızsa form başarılı sayılmaz.
- Eski, yalnızca e-postaya iletilmiş formlar otomatik içe aktarılmaz. Test, yanlışlıkla gerçek müşteriye veya ekibe e-posta göndermeyecek şekilde yapılmalıdır.

Oturum HttpOnly cookie ile en fazla **8 saat** sürer. Çıkış mevcut tarayıcıdaki cookie'yi kaldırır. Tüm açık oturumları geçersiz kılmak için **hem şifre hash'ini hem session secret'ı değiştirin ve yeniden dağıtın**; yalnız şifre değişimi mevcut imzalı cookie'leri geçersiz kılmaz. Form kötüye kullanımına karşı uygulama ham IP'yi başvuru kaydına yazmaz; oran sınırlama için anahtarlı bir hash kullanır. Vercel'in altyapı logları ayrı bir veri işlemidir.

## Haftalık başvuru sayıları

`/api/admin/report` adresi, içinde bulunulan hafta ile ondan önceki dört tam haftanın başvuru sayılarını verir: toplam, sayfa, dil ve başvuru kapısı (form, teklif okuma, 15 dakikalık görüşme, uygunluk testi, karşılaştırma, genel soru) kırılımıyla. Haftalar İstanbul saatiyle pazartesiden pazara sayılır. Yanıtta yalnızca sayılar bulunur; ad, e-posta, telefon ya da not yer almaz.

- Ekibin deneme kayıtları sayılmaz ve `tests` alanında ayrı gösterilir. Bir kayıt, adında "test", "testi", "deneme" ya da "silinebilir" sözcüğü geçiyorsa veya e-postası ekibin kendi adresi ya da `example.*` ise deneme sayılır. Deneme yaparken ada "test" yazın.
- Adres, panel oturumuyla ya da `ITO_REPORT_TOKEN` ortam değişkenindeki anahtarla (`?key=` ya da `Authorization: Bearer`) açılır. Anahtar en az 32 karakterdir, yalnızca bu sayıları açar; başvuru ayrıntılarına ve panele erişim vermez. Değişken tanımlı değilse adres yalnızca panel oturumuyla çalışır. Anahtarı değiştirmek için değişkeni yenileyip yeniden dağıtın.
- Her okuma bir Blob listeleme işlemi ve dönemdeki her başvuru için bir okuma tüketir; haftada bir çağrı kotayı etkilemez.

## Kota, saklama ve işletim

Vercel'in 26 Ekim 2026'da kontrol edilen belgelerinde Hobby için dahil Blob kotası aylık **1 GB depolama**, **10.000 basit işlem**, **2.000 gelişmiş işlem** ve **10 GB veri aktarımıdır**. Yükleme, listeleme ve store oluşturma gelişmiş işlem tüketir; paneli yenilemek ve Vercel dashboard işlemleri de kota tüketebilir. Hobby kotası aşılınca ek kullanım ücreti yerine Blob erişimi durur; sağlayıcıya göre yeniden kullanım için 30 gün beklemek gerekebilir. Pro planın ücretlendirmesi farklıdır. Planı veya ücretli seçeneği değiştirmeden önce onay alın; bu uygulama otomatik plan yükseltmez. Güncel durumu Vercel Usage ekranından izleyin. [Resmî kota ve fiyatlandırma](https://vercel.com/docs/vercel-blob/usage-and-pricing).

Panel kayıt saklama süresini uygulamaz. **Tamamlandı** durumu ve 200 kayıt görüntüleme sınırı silme işlemi başlatmaz. Başvuru verisinin sorumlusu, saklama süresi veya ölçütünü ve buna bağlı gözden geçirme tarihini veri türü bazında belirler. Envantere Blob başvuru kayıtları, ekip notları, oran sınırlama kayıtları, e-posta, WhatsApp konuşmaları, sağlayıcı günlükleri ve yedekler dahildir. Eski bildirim e-postaları başvuru ayrıntısı içerebilir.

Bir silme talebi alındığında yetkili ekip kimlik ve kayıt kapsamını doğrular, uygulanabilir saklama gerekçelerini ve sağlayıcı kopyalarını kontrol eder. Ekip, yetkili olduğu kopyalarda onaylı imha yöntemini kullanır ve sağlayıcıya ait kopyalar için ilgili sağlayıcı sürecini izler. İşlem günlüğüne başvuru referansı, tarih, işlemi yapan görevli, etkilenen sistemler ve sonucu yazın. Günlükte kişisel başvuru içeriğini yeniden saklamayın. [KVKK silme ve imha rehberi](https://www.kvkk.gov.tr/Icerik/2038/kisisel-verilerin-silinmesi-yok-edilmesi-veya-anonim-hale-getirilmesi).

## Hazırlık ortamında başvuru ve saklama doğrulaması

1. İzole Preview store, yetkili test paneli ve test gelen kutusunu doğrulayın. Sentetik başvuruda gerçek kişi bilgisi ve gerçek müşteri e-posta adresi kullanmayın.
2. Test başvurusunu gönderin. Form makbuzunu ve başvuru kaydını ayrı ayrı doğrulayın. Aynı istek kimliğinde tek kaydın oluştuğunu kaydedin.
3. E-posta bildirimi yapılandırılmışsa test gelen kutusundaki teslimi ve paneldeki bildirim durumunu karşılaştırın. E-postanın başvuru alanlarını ve doğru yanıt adresini içerdiğini kontrol edin. Bildirim başarısız olduğunda kayıt panelde durmalı ve operatör bu durumu görebilmelidir.
4. Yalnızca yetkilendirilen test kaydında saklama ve silme adımlarını uygulayın. Sonucu store, panel ve varsa eski bildirim kopyası, sağlayıcı ve yedekler için ayrı kaydedin. Test kanıtına kişisel veri veya erişim sırrı eklemeyin.

[Vercel Blob bağlantı ve ortam değişkenleri](https://vercel.com/docs/vercel-blob/using-blob-sdk) · [Web3Forms FAQ](https://docs.web3forms.com/getting-started/faq)
