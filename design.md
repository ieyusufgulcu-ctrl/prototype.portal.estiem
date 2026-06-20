# ESTIEM Portal Design Notes

Bu dosya portalin tasarim dilini sabit tutmak icin kullanilir. Amac eski `my.estiem.org` hissini modernlestirmek, ama ESTIEM kimligini kaybetmemektir.

## Genel tasarim karakteri

- Modern, guvenilir, network odakli, enerjik.
- SaaS dashboard kadar temiz; ogrenci organizasyonu kadar sicak.
- Landing page degil, dogrudan kullanilabilir portal.
- Kartlar ve tablolar islevsel olmali; dekoratif kalabalik yapilmamali.
- ESTIEM yesili ana renk, diger marka renkleri vurgu/bolum ayrimi icin kullanilmali.

## Renkler

Ana tokenlar su an `app/globals.css` icinde:

```css
--estiem-green: #205e44;
--estiem-green-dark: #184e38;
--estiem-grey: #808285;
--estiem-red: #761214;
--estiem-orange: #f78f1e;
--estiem-dark-blue: #0c2b5e;
--estiem-baby-blue: #3491bd;
--ink: #16201d;
--muted: #6c7674;
--line: #e4e8e7;
--soft: #f4f6f5;
--card: #ffffff;
```

Kullanim:

- Navbar: ESTIEM green zemin, beyaz logo/nav text.
- Top ribbon: 4px marka renk seridi.
- Bolum renkleri: event department chip'leri ve kart pattern'lerinde.
- Kritik/destructive aksiyonlar: ESTIEM red.
- Pozitif/primary aksiyonlar: ESTIEM green.

## Tipografi

- Varsayilan: `Open Sans`, yoksa system sans.
- Portal UI icinde dev headline kullanma; kompakt ve okunur basliklar tercih et.
- Kart basliklari 2-3 satira kadar esneyebilir ama chip/meta/action alanlarini ezmemeli.
- Letter spacing negatif olmasin.

## Layout kararları

- Desktop genislikte event grid hedefi: 4 kolon.
- Container max width yaklasik `1340px`.
- Cards radius: 8px veya daha az.
- Section'lari gereksiz card icine alma.
- Toolbar'lar yatay, okunur ve taranabilir olmali.
- Mobile'da grid tek kolon, tablet'te 2 kolon, desktop'ta 3-4 kolon.

## Event cards

Kartlarin rolü: hizli karar verme.

Zorunlu bilgiler:

- Department/type chip
- Application status chip
- Event title
- Organizer / Local Group
- Date
- Location / online
- Fee
- Participants / places
- CTA: Apply, Details, View application, Manage

Gorsel:

- Hedef oran 3:2.
- 3:2 disi gorseller `contain` olabilir, bos alanlar department pattern/soft background ile cozulmeli.
- Gorsel kirpiliyorsa onemli text/logolar kaybolmamali.

## Navigation

Ana nav:

- Events
- Local Groups
- ESTIEM Groups
- ESTIEMers

Sag taraf:

- Global search icon
- Notification center
- Profile menu
- Back to ESTIEM

Global search sadece hizli erisimdir. ESTIEMers directory'nin yerine gecmez.

## Local Groups tasarim notlari

Liste:

- Eski kartlardaki E watermark fikri korunabilir ama daha modern kullanilmali.
- Local Group kartinda sehir, ulke, region, LR, mail, member count, exchange status gosterilebilir.
- Map/list/card view ileride eklenebilir.

Detay:

- Sadece Quick Facts yetersiz.
- Board, leaders, socials, story/about, last events, exchange info, contact actions, location/map, recent activity gibi alanlar olmali.
- LG kendi sayfasini kisisellestirebilmeli.

## ESTIEM Groups tasarim notlari

Liste:

- Eski tablo tek basina fazla kuru.
- Group type, visibility, join policy, relation, member count, admin ve sync status okunur olmalı.
- Admin/contact/join/exit aksiyonlari acik ayrilmali.

Detay:

- Description
- Group admin
- Visibility / subscription / sender restrictions
- Authorized senders
- Members preview
- Recent activity veya related resources
- Join/exit/contact admin aksiyonlari

## ESTIEMers tasarim notlari

Bu ekran admin panel degil, uye directory'sidir.

Beklenenler:

- Search by name, email, LG, role, interest
- Filters: Local Group, region, role, membership status, country, availability
- Card/grid + compact list toggle
- Person card: avatar, name, LG, member type, current roles, contact shortcuts
- Profile detail: bio, LG, contact, socials, roles, ESTIEM background, attended events, upcoming participation
- Profile edit: member self-service gibi hissettirmeli; photo, identity/contact/bio/interests/privacy alanlari kompakt formlarla duzenlenmeli ve sagda canli public preview olmali.
- Profil fotografi member-managed olmali; upload/crop/remove/visibility akisi kompakt ve guvenli hissettirmeli.
- Verified roles self-edit ile degil, ilgili LG/committee/admin source'u ile degisir; edit UI bunu nazik ama net gostermeli.
- Account settings, profile edit'in devamı gibi davranmali: notification preferences, privacy defaults, connected accounts, sessions/security ve danger zone alanlarini compact portal UI icinde gostermeli.

## Etkilesim kalitesi

Prototipte gercek calismasi iyi olanlar:

- Search/filter
- View switcher
- Dropdownlar
- Tabs
- Notification/profile/global search popover
- Empty states
- Stepper/checklist akislari
- Side panel/modal/toast feedback

Hover/focus durumlari butun buton ve linklerde belirgin olmali. Keyboard ve mobile kullanimi bozulmamali.

## Admin / organizer tasarim notlari

- Admin Hub, auth gelene kadar butun role-based admin girislerini toparlayan ana kontrol merkezi olmali: LG admin, event builder, approval queue, organizer review, group admin ve central oversight.
- Role & Permission Matrix UI'da gorunur olmali; bu matrix backend/auth tasarimina geciste prototip sozlesmesi gibi davranacak.
- Event Builder sayfasi public event sayfasindan farkli olmali: form, preview ve checklist ayni ekranda okunmali.
- Event Builder direct publish yapmamali; checklist tamamlaninca draft event type'a gore dogru approval route'una gonderilmeli.
- Approval queue, approver icin operasyonel olmali: search/filter, status tab'leri, event ozeti, risk/eksik alanlar, karar notu, approve/request changes/reject aksiyonlari.
- LG Admin sayfasi public Local Group profile'in yonetim yuzu olmali: profile, board, members, exchange ayni tasarim ailesinde ama daha operasyonel.
- Admin ekranlari yine ESTIEM portal diliyle kompakt kalmali; generic SaaS settings page gibi davranmamali.

## Kacinilacaklar

- Tek renk yesil tonlarina bogulmus UI.
- Asiri yuvarlak, generic AI/SaaS kartlari.
- Dekoratif gradient blob/orb.
- 5 kolon event grid.
- Chip overlap.
- Cok buyuk hero/marketing sayfasi hissi.
- Eski portalin birebir kopyasi.
