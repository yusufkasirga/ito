# Destination pages: provinces and districts

Goal: a guide page under `/destinations/<slug>` for each of Türkiye's 81 provinces, plus the districts that are travel destinations in their own right. One new page a day at most. Publishing fewer is expected when a place cannot be verified.

## Where a page lives

One file per place in `app/(en)/destinations/entries/<slug>.ts`, exported as a `Destination` and added to the array in `app/(en)/destinations/entries/index.ts`. Add the place to `DESTINATIONS` in `app/(en)/all-turkiye-destinations/page.tsx`. Sitemap, FAQ and breadcrumb schema, related guides and the pairing links are generated from the entry. The entry is plain data, so it can move to a new page template without rewriting.

## What every page must carry

- `intro`: three paragraphs that could only be written about this place.
- `practical`: when to go, time to allow, getting there (nearest airport with code, real transfer times).
- `attractions`: eight, each with at least one checkable fact (date, distance, status).
- `districts`: five or six districts or nearby routes, saying which sights are where.
- `faq`: five questions a foreign visitor would actually search for.
- `sources`: the pages the facts were checked against, and `reviewed` with the check date.
- `pairWith`: existing slugs only. Add the new slug to one or two neighbouring pages so links run both ways.

## Plans

Each entry ends with `plans`: short itineraries for 1, 3 and 7 days (`{ days, title, summary, todo[], eat[] }`). Every `todo` item uses sights and districts already on the page, in a drivable order. Where the place does not fill the time, say so in `summary` and widen the plan to the region (Kayseri's week includes Cappadocia), or use shorter lengths such as 1, 2 and 4 days. `eat` names local dishes and products only, never restaurants, and each must be checkable: prefer foods registered as geographical indications with the Turkish Patent and Trademark Office (search `ci.turkpatent.gov.tr` or news of the registration) and add the source to `sources`. No prices.

## Gallery

The image-led template tells the place section by section, so each entry also carries `gallery`: five or six verified photos (`public/images/dest/<slug>/<nn>-<subject>.jpg`, 1920 px wide), the first being the establishing shot. Each has `alt`, the `subject` it illustrates and a `credit`. Aim for six to eight landscape frames at least 1920 px wide; portrait frames only suit district cards. The first frame opens the page full-screen, so prefer one whose upper half is calm or dark (sky, sea, a plain wall), because the city name is set over it. The template matches a photo to a section when `subject` appears inside an attraction or district name, so write `subject` exactly as that name (for example `Mount Erciyes`, `Talas`). Checked and rejected so far: photos titled Uzuncaburç or "Roman columns, Mersin" on Pexels that actually show the Temple of Apollo at Side, and ski photos with fir forest (Erciyes has no trees). Still missing: Kültepe, Soğanlı and food for Kayseri; the sinkholes, Tarsus, Kanlıdivane and Anamur for Mersin; a close view of the Buruciye, Kangal and Şarkışla for Sivas; Göğceli Mosque, the Samsun and Gazi museums, Amisos Hill, Havza and Ladik for Samsun; Liva Paşa Mansion, Mahmut Bey Mosque, Taşköprü, Gideros and food for Kastamonu; Kartalkaya, the Yıldırım Bayezid Mosque in Mudurnu, Bolu city, Akkaya, Gerede and Mengen for Bolu; Antioch of Pisidia, the oil rose fields, Gölcük crater lake, Yazılı Canyon and Zindan Cave for Isparta; Yazılıkaya, the Sphinx Gate at Alacahöyük, the Boğazköy Museum, İncesu Canyon, Kapılıkaya, İskilip and Şapinuva for Çorum; Sultanhanı and Ağzıkarahan caravanserais, Aşıklı Höyük, Saratlı, Eğri Minare and food for Aksaray; Gümüşler Monastery, the Sungur Bey Mosque, the Hüdavend Hatun Tomb, Tyana, Bor, Göllüdağ, Old Andaval and food for Niğde. The dark timber lake house that Pexels often titles Lake Abant is the guesthouse at Gölcük, so do not use it for Abant. Also rejected: 35319703, titled Kastamonu Castle, shows another town (white clock tower under a bare yellow hill), and 38051284, a bay tagged Kastamonu that does not match Gideros. The Pexels aerial 32569410, titled Lake Eğirdir, shows Kovada Lake (checked against satellite imagery). Not used for Isparta because the place could not be confirmed: 39331559 (islands in a lake, titled Eğirdir) and 39446775 (a harbour below houses, titled Eğirdir). The Pexels photo 38328302, titled Alacahöyük, shows the storerooms of the Great Temple at Hattusa. Not used for Çorum because the place could not be confirmed: 28899575 (a lake titled İskilip), 19310617, 14588409 and 12813527; 33190270, 33190279 and 16913536 come up in Hattusa searches but show Dara. Not used for Aksaray: 14124503 (titled Sultanhanı, but its location says Kayseri, so it may be the other Sultan Han near Bünyan), 11622950 (titled Hasan Dağı, peaks not confirmed) and 36590510 (a waterfall, not confirmed as Ihlara); 41559798 shows Harran, 18807809 the Mama Hatun tomb in Tercan and 28473315 Erzurum. Not used for Niğde: 37827834, titled Alaaddin Mosque, shows a small mosque with a porch, not the Seljuk one, 39360914 (a waterfall, place not confirmed) and 16789140 (titled Mount Hasan, peak not confirmed). Photos by Uğur Kahraman (28217280, 28190649, 28190553) were left out because the profile asks for permission first. The wooden walkway photos titled Valla Canyon show Horma Canyon. Gökpınar Lake in Gürün was left off the Sivas page because no source for it could be opened on the day (the unlabelled Pexels aerial 36884069 probably shows it).

## Rules

- Every date, distance, height and status comes from a source opened on the day. Prefer the Ministry of Culture and Tourism (`turkishmuseums.com/museums?s=<province>`, `kvmgm.ktb.gov.tr` for the UNESCO lists), the airport operator and the municipality. If a fact cannot be confirmed, leave it out.
- Report closures and restorations that the source shows.
- No prices. No invented first-hand visits. No em dashes, no stock phrases, no promotional paragraph about ITO.
- Byline is "ITO Editorial Team" (rendered by the template).
- Every page ships with a photo of the place itself: `public/images/dest/<slug>.jpg` (about 2560 px wide), the slug added to `lib/destinationPhotos.ts`, an alt text in `app/(en)/destinations/photography.ts` and in `destinationDescriptions` in `app/(en)/blog/articlePresentation.ts`, a focus point in `lib/imageFocus.ts` when the subject is off-centre, and the credit in `docs/launch/image-credits.md`. Source is Pexels: find the photo page by web search (`pexels.com <place>`), download from `images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=2560`, then look at the file and confirm it shows the place named. No recognisable faces. If no verifiable photo exists, the page waits and the next place in the order is taken instead.
- A district gets its own page only if it has enough of its own to fill the template. Otherwise it stays a `districts` item on the province page.
- Before writing, search `content/library/` and `content/blog/en/` for existing guides to the place and make sure the page links to them and does not repeat them.

## Order

By foreign visitor demand, not alphabet.

Provinces with no page yet (39): Kütahya, Manisa, Tokat, Ordu, Giresun, Malatya, Elazığ, Batman, Ağrı, Tekirdağ, Kırklareli, Kocaeli, Sakarya, Yalova, Bartın, Zonguldak, Burdur, Kahramanmaraş, Erzincan, Tunceli, Iğdır, Ardahan, Uşak, Karaman, Bilecik, Düzce, Gümüşhane, Bayburt, Çankırı, Yozgat, Kırşehir, Kırıkkale, Siirt, Muş, Bingöl, Hakkâri, Şırnak, Kilis, Osmaniye.

Provinces covered only through a district or site page, to get a province page later (7): Muğla, Aydın, Balıkesir, Denizli, Nevşehir, Karabük, Adıyaman.

District candidates: Çeşme and Alaçatı, Ürgüp, Kemer, Belek, Selçuk, Urla, İznik, Amasra, Midyat, Halfeti, Şile and Ağva, Eğirdir, Kaş's Kekova, Ayder.

## Checks before a pull request

`npm run lint`, `npm run build`, then open the page locally and read it once from top to bottom.
