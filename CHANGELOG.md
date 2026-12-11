# Changelog

Faqat kod ichida — ilova UI'sida ko'rsatilmaydi. `package.json`dagi `version`
**git'ga push qilinganda** oshiriladi (Sidebar'dagi versiya belgisi bilan bir xil
raqam) — ishlash davomida emas. Shu paytgacha to'plangan o'zgarishlar pastdagi
"Chiqarilmagan" bo'limda yig'iladi, push paytida versiya raqami beriladi.

## Chiqarilmagan

## 1.27.4

- **CI** (`.github/workflows/ci.yml`): har push va PR'da Linux'da `npm ci`, `prisma generate`, tiplar va
  to'liq `next build`. Windows'da yaratilgan lock endi Docker build'dan oldin, GitHub'da ushlanadi.

## 1.27.3

- **Xavfsizlik:** Next.js 15.5.22 → 15.5.29 (`eslint-config-next` ham). Critical zaifliklar yopildi
  (Windows serverda va AVIF rasm optimizatsiyasida autentifikatsiyasiz masofadan kod ishga tushirish).
  Kod o'zgarmadi; `package-lock.json` Linux'da qayta yaratildi.

## 1.27.2

- **`/api/health`** — sessiyasiz holat endpoint'i (monitoring hub uchun): baza (ishlamasa HTTP 503)
  va sync holati (osilib qolgan run yoki 30 soatdan ortiq yangi run yo'qligi — `degraded`).

## 1.27.1

- "Cheklangan kuzatuvchi" rolidagi foydalanuvchining menyusida rol nomi ko'rsatilmaydi.

## 1.27.0

- Yangi rol "Cheklangan kuzatuvchi": menyuda kuzatuvchining bo'limlari ko'rinadi, lekin har
  bir bo'lim (bosh panel ham) "Texnik ishlar olib borilmoqda" ekranini ochadi. Ma'lumot,
  eksport va hujjatlar bu rolga yopiq.

## 1.26.0

- Boshqaruv paneliga hudud filtri: kartalar, kategoriya taqsimoti, grafiklar, kunlik dinamika va
  xarita tanlangan hudud bo'yicha qayta hisoblanadi; reyting va maydon grafiklari tumanlar kesimiga
  o'tadi, havolalar hududni olib yuradi. Sarlavha, manba va hudud paneli sticky (sahifa bilan birga
  pastga tushmaydi).
- Hisobot sahifasiga "Savdoda xususiylashtirish", "Savdoda ijara" va "Ijara shartnomasi bor"
  kartalari (jadvaldagi JAMI bilan bir xil son, bosilganda o'sha ro'yxat).
- Hudud tanlangan xarita ochilganda o'sha hududga yaqinlashadi.

## 1.25.0

- Boshqaruv paneli xaritasiga filtr: kategoriya (tugmalar, sanoq bilan), hudud va tuman —
  faqat xaritaga ta'sir qiladi, tanlangan obyektlarga avtomatik yaqinlashadi. "Hududlar"
  (pufakchalar) rejimi olib tashlandi; qamrov izohi sarlavha qatoriga, o'ng tomonga ko'chdi.
- Xarita to'liq ekranda g'ildirak bilan Ctrl'siz kattalashadi.
- Barcha ochiladigan ro'yxatlar (filtrlar va formalar) ilova uslubidagi yangi tanlagichga
  almashtirildi.

## 1.24.2

- Obyekt sahifasidagi xarita: "Google Maps" va "Yandex Maps" tugmalari (obyekt koordinatasida
  ochiladi) va to'liq ekran rejimi (brauzer ruxsat bermasa — butun oyna bo'ylab, Esc bilan chiqish).
- Tashqi (online-ijara) bazaga ulanishlar 3 ta bilan cheklandi — u bazaning `max_connections`
  limitiga hissa qo'shmaslik uchun.

## 1.24.1

- Auksion `get-order`: "buyurtma aniqlanmadi" javobi kirill yozuvida ham taniladi (serverda shunday
  keladi) — ijara hodisalarida yangi buyurtmaning kadastri akkauntlar bo'yicha to'g'ri qidiriladi.

## 1.24.0

- Xususiylashtirish lotlari ish kuni davomida yangilanadi (Du–Ju, savdolar 10:00 da):
  bugungi/o'tgan sanali ochiq lotlar 10:20, 11:20, 12:20, 14:20, 17:20 da; barcha ochiq lotlar
  13:00 va 18:00 da; yangi lotlarni topish 12:00 va 16:00 da. Sotilgan obyekt kat 3 va
  davijara API'dan savdo kunining o'zida chiqadi; sanasi o'tib qolgan eski lotlar ham tozalanadi.
- Davlat aktivlari agentligi va Direksiya sohalari avtomatik yangilanishga (kunlik 03:00 sync,
  xususiylashtirish jadvali, ijara hodisalari) kirmaydi — faqat qo'lda.

## 1.23.0

- Ijara auksioni lotlari deyarli real vaqtda: worker har daqiqada online-ijara bazasidagi
  `auction_logs` (`e-auction_push`) hodisalarini o'qiydi va o'zgargan buyurtmaning obyektini
  auksion + ijara bo'yicha qayta tekshiradi ("Savdoda ijara", ijara lotlari, ijara shartnomasi).
  Xususiylashtirish (kat 3) kunlik sync'da qoladi — online-ijara jadvallarida u yo'q.
  Yangi jadval `ExternalCursor` (migratsiya `20261020120000_external_cursor`).
- Auksion reyestri tafsilotlari: begona akkauntdagi buyurtma ("buyurtmasi aniqlanmadi")
  endi xato emas, "topilmadi" — har kecha 3 marta qayta so'ralmaydi.
- `CLAUDE.md` ning katta bo'limlari `.claude/skills/` ga ko'chirildi (matn o'zgarishsiz).

## 1.22.1

- "Savdoda xususiylashtirish" mezoni davijara.uz bilan bir xil: faqat "arizalarni qabul qilish"
  holatidagi va savdo sanasi oldinda turgan lotlar ("yakunlandi", komissiyaga topshirilgan,
  sanasiz "Савдода" chiqadi). Lot holati "Сотилган" bo'lsa obyekt sotilgan hisoblanadi
  (buyurtma holati hali o'zgarmagan bo'lsa ham).

## 1.22.0

- "Savdoda xususiylashtirish" (kat 3) endi faqat OCHIQ lotlar: "Mol-mulk (obyekt) sotilmadi",
  "Vaqtincha to'xtatildi", "Lot bekor qilindi" va savdo sanasi o'tib ketgan lotli obyektlar
  kat 3 dan chiqadi — ijara shartnomasi bo'lsa kat 5/6, aks holda kat 11 (Bo'sh turgan).
  "Auksion savdolarida" ustuni, panel va davijara API ham shunga mos. Natija keyingi auksion
  yangilanishida (kunlik sync yoki "Holat yangilash" → Auksion) ko'rinadi.

## 1.21.2

- davijara.uz API (`/api/davijara/privatization`) endi faqat "Ijara markazi" sohasi
  obyektlarini qaytaradi (dashboard jadvalidagi "Savdoda xususiy." bilan bir xil to'plam);
  `?soha=` bilan boshqa soha yoki `?soha=all`.

## 1.21.1

- Tuzatildi: osilib qolgan sinxronizatsiya kunlik avtomatik sync va snapshotni cheksiz
  bloklardi (29.09 dan 12 kun yangilanish bo'lmagan). Barcha tashkilot xato bersa run darhol
  yopiladi; 6 soat o'sishsiz turgan run avtomatik `FAILED` qilinadi (audit log'ga yoziladi).
  Migratsiya `20261009120000_sync_run_source_progress` (faqat ustun qo'shadi).

## 1.21.0

- davijara.uz uchun API: `GET /api/davijara/privatization` — xususiylashtirish savdosidagi
  obyektlar (lot holati, narx, savdo sanasi, koordinata). Sessiyasiz, `x-davijara-token`
  sarlavhasi bilan (`DAVIJARA_API_TOKEN`; sozlanmagan bo'lsa 503). Shaxsiy ma'lumot va STIR
  berilmaydi.

## 1.20.1

- "Balansga olinganlar" jadvaliga "Yil boshidan" ustuni va kartasi — 1-yanvardan tanlangan
  sanagacha balansga olingan obyektlar.

## 1.20.0

- "Balansga olinganlar" sahifasi yana jadval ko'rinishida: hududlar × uch ustun — tanlangan
  oy, o'tgan oy va tanlangan kun. Oy tanlagich o'rniga o'zbekcha kun tanlagich (oy tanlangan
  kundan olinadi), tepada kun uchun alohida karta.

## 1.19.1

- Login sahifasi yangi dizaynda: chapda brend paneli (logotip, "Monitoring"), o'ngda forma;
  telefonda logotip forma ustida.
- Tuzatildi: tizimga kirmagan foydalanuvchiga logotip rasmlari ko'rinmasdi (middleware
  ularni ham login'ga yo'naltirardi).

## 1.19.0

- **Obyekt sahifasida alohida "Balansga olinganlik" kartasi** — sana, huquq turi yoki
  ro'yxatdan o'tish raqami, oldingi egasi, asos hujjatlar; sana bo'lmasa ham qolgan
  ma'lumot ko'rsatiladi.
- "Balansga olinganlar" hisobotida eski formatdagi kadastr javobidagi ro'yxatdan o'tish
  sanasi ham hisoblanadi — "Sanasi aniqlanmagan" kamayadi.
- **Ichki o'tkazilgan obyekt eski egasining "Balansdan chiqarilgan" ro'yxatida qoladi**
  (yangi egasi va sanasi bilan), yangi egasida esa faol obyekt sifatida turadi.
  Migratsiya `20260929120000_balance_transfer`.

## 1.18.0

- **Obyekt sahifasida balansga olinganlik ma'lumoti** — "Asosiy ma'lumotlar"da balansga
  olingan sana, huquq turi va asos hujjat(lar) (turi, raqami, sanasi) kadastrdan.

## 1.17.3

- "Balansga olinganlar": hududlar yana rasmiy tartibda (son bo'yicha saralanmaydi).

## 1.17.2

- "Balansga olinganlar" sahifasi qayta ishlandi: hududlar jadval o'rniga ikki ustunli
  reyting (son + chiziq, "Hammasi"da manbalar bo'yicha rangli bo'laklar); o'zbekcha oy
  tanlagich (Yanvar 2026 dan boshlab); tushuntirish matnlari olib tashlandi.

## 1.17.1

- **Tuzatildi: tashkilotlar orasida o'tkazilgan obyekt yo'qolib qolardi.** Eski egasida
  "balansdan chiqarilgan" bo'lib qolar, yangi egasida umuman ko'rinmasdi. Endi sinxronizatsiya
  uni yangi egasiga ko'chiradi — "Balansga olinganlar"da ham yangi egasida hisoblanadi.
  Qolib ketganlar keyingi to'liq sinxronizatsiyada o'zi tuzaladi.
- "Balansga olinganlar": standart manba — Ijara markazi; "Sanasi aniqlanmagan" kartasi
  bosilsa shu obyektlar ro'yxati ochiladi.

## 1.17.0

- **Yangi bo'lim "Balansga olinganlar"** (`/dashboard/balans`, KPI uchun) — tanlangan oyda
  balansga olingan obyektlar hududlar × manba kesimida, o'tgan oy bilan taqqoslash, har bir
  son ro'yxatga havola, ro'yxatni Excel'ga yuklash. Avval faqat super adminga ko'rinadi.
- Sana — kadastrdagi huquq ro'yxatdan o'tgan sana (`Property.balanceDate`, migratsiya
  `20260928120000_property_balance_date` mavjud obyektlarni o'zi to'ldiradi).
- Obyektlar ro'yxatida "Balansga olingan" sana filtri; Excel eksportiga shu ustun qo'shildi.

## 1.16.0

- **Yangi rol: "Imtiyoz operatori"** — faqat "Ijara imtiyozi" bo'limini ko'radi
  (obyektlar, hisobot, so'rovlar unga yopiq); tashkilot biriktirilmaydi. Migratsiya
  `20260923120000_imtiyoz_role` + `20260923120100_imtiyoz_role_section`.
- **"Ijara imtiyozi" Direksiya va Davlat aktivlari agentligi xodimlariga ko'rinmaydi**
  (menyuda ham, URL va API orqali ham).
- Excel eksportlari va hujjat yuklash manzillari endi bo'lim ruxsatini ham tekshiradi.

## 1.15.4

- **Obyekt sahifasida xaritadagi joylashuv** — "Kategoriya biriktirish" ustida kichik
  xarita, obyekt panel xaritasidagi pin bilan; ostida koordinata manbasi (kadastr
  chegarasi markazi yoki auksion loti nuqtasi). Koordinatasi yo'q obyektda shu haqda yoziladi.
- **Tuzatildi: panelning kategoriya kartalari serverda noto'g'ri sahifaga olib borardi**
  (`/obyektlar` qismi tushib qolardi). Endi ro'yxat to'g'ri ochiladi.
- Xarita sarlavhasi tuzatildi ("Obyektlarning joylashuvi" — endi deyarli barcha obyekt
  kadastr bo'yicha ko'rinadi, faqat auksiondagilar emas); xarita belgilari ekran
  o'quvchi uchun nomlandi, xarita yuklanishi barqarorlashtirildi.

## 1.15.3

- **Xaritada obyektlar joylashuv belgisi (pin) bilan ko'rsatiladi** — davijara.uz
  xaritasidagi shakl (uchi aynan obyekt nuqtasida), rangi kategoriya bo'yicha.
  Ilgari kichik doira edi. Sichqoncha ustiga kelganda belgi kattalashadi.

## 1.15.2

- **Boshqaruv paneli: "Kategoriya taqsimoti" sonlari endi hisobotning JAMI qatori
  bilan aynan bir xil.** Ilgari panel effektiv kategoriya bo'yicha sanardi va 3/5/6
  hisobotdan farq qilardi, 12 ("Bo'sh maydon bor") umuman yo'q edi. Halqa diagramma
  o'rniga ustunli grafik (kategoriyalar kesishgani uchun "butunning bo'laklari"
  bo'lolmaydi); kartalar 3 ustunda, grafik yonida (keng ekranda 50/50). Karta yoki
  ustun bosilganda hisobot katagidagi ro'yxatning o'zi ochiladi.

## 1.15.1

- **Auksion buyurtmalari: qidiruvga "Lotga qo'yilgan" sana oralig'i qo'shildi**
  (Excel eksportiga ham qo'llanadi). "Akkaunt" filtri olib tashlandi — u hudud
  bilan deyarli bir xil edi (68 196 buyurtmadan 13 tasida farq).
- Buyurtma tafsilotidan akkaunt, buyurtmachi STIR, bank va MFO olib tashlandi
  (Excel'dan ham — "Akkaunt" va "Buyurtmachi STIR" ustunlari);
  lotga qo'yilgan sana API soatni bergan bo'lsa soati bilan ko'rinadi, qayta savdoga chiqarilgan
  lotda birinchi marta qo'yilgan sana ham chiqadi.

## 1.15.0

- **Auksion buyurtmalariga ijara maydoni va kadastr raqami qo'shildi.** Ular
  ommaviy yuklashda kelmaydi — har buyurtma uchun alohida so'raladi va IKKALA
  bazaga (bizniki va tashqi `orders`) yoziladi. Ilgari buni ikkita alohida skript
  qilardi. Buyurtma qatori ochilganda va Excel'da ko'rinadi. Yangilash ommaviy
  sinxronizatsiyadan keyin avtomatik boshlanadi; birinchi to'ldirish bir necha
  bosqichda davom etishi mumkin.

## 1.14.0

- **Sessiya endi 1 soat faolsizlikdan keyin tugaydi.** Ilgari muddat berilmagan edi
  (standart 30 kun, har harakatda uzayardi) — brauzerda bir marta kirilsa, amalda
  hech qachon qayta so'ralmasdi. Muddat oxirgi harakatdan hisoblanadi.
- **Parol almashtirilsa foydalanuvchi barcha qurilmalardan chiqariladi.** Ilgari
  parol o'zgarsa ham eski sessiya ishlayverardi.
- ⚠️ Deploy paytida **hamma bir marta qayta kiradi** — eski sessiyalar yangi
  tekshiruvdan o'tmaydi (ataylab).

## 1.13.1

- **Ijara imtiyozi: shartnoma formasi noto'g'ri davr bo'yicha javob berayotgan edi.**
  Davr ko'rsatilmasa tizim **yanvar** ma'lumotini olardi (sahifadagi forma esa o'tgan oyni).
  Natijada bir xil STIR uchun forma «imtiyoz yo'q», sahifa «imtiyoz bor» deb ko'rsatishi
  mumkin edi — jonli holatda aynan shunday bo'ldi (yanvarda 2 xodim, avgustda 5 xodim).
  Endi ikkalasi ham bitta `defaultPeriod()` funksiyasidan o'tgan oyni oladi.

- **Asosiy ma'lumot topilmasa endi zaxira zanjiri ishlaydi.** `cad_data` obyektni
  topmasa avval ESKI kadastr raqami bilan qayta uriladi, so'ng API 2 ga tushiladi
  (auksion/ijara/kommunal tekshiruvlari allaqachon shunday ishlardi, asosiy
  ma'lumot esa urinmasdi va obyekt bo'sh qolib ketardi). Xato bo'lsa ekranda
  asosiy manbaning sababi ko'rsatiladi.
- **Sinxronizatsiya xatolari to'g'ri tasniflanadi.** `cad_data` xatolari «Qaysi
  API ekani aniqlanmadi / Aniqlanmadi» bo'lib chiqayotgan edi — sabab prefiks
  faqat bosh harfli kalitlarni tanirdi. Endi `2030`/`2032`/`2108` va `404`
  uchun alohida o'zbekcha tushuntirish bor (masalan «Obyekt endi bu tashkilotga
  tegishli emas — balansdan chiqqan bo'lishi mumkin»).
- **Baza zaxiralari Docker image'iga tushmaydi** — `.dockerignore` ga `*.sql.gz`
  va shu kabi qoidalar qo'shildi. Server papkasida turgan dump'lar `worker`
  image'i ichiga ko'chib qolayotgan edi.

## 1.13.0

- **Auksion buyurtmalari endi TASHQI bazaga ham yoziladi** (`project.orders`).
  Sabab: o'sha jadvaldan boshqa API'lar ma'lumot oladi — ilgari uni mustaqil
  `get-auc-order2.js` skripti to'ldirardi. Bizning `AuctionOrder` jadvali
  o'zgarishsiz qoladi: ro'yxat, filtr va Excel shundan o'qiydi (tashqi jadvalda
  akkaunt ustuni ham, indekslar ham yo'q). Sozlash — `.env` da
  `DB_HOST/DB_PORT/DB_NAME/DB_USER/DB_PASSWORD` (eski `.env.auction` bloki
  o'zgarishsiz ishlaydi) yoki `AUCTION_DATABASE_URL`. Sozlanmasa tashqi yozuv
  o'tkazib yuboriladi.
- **Sinxronizatsiya panelida tashqi bazaning holati ko'rinadi** — «Yakunlandi —
  N yozuv · tashqi bazaga N», xato bo'lsa alohida sariq qatorda. Tashqi
  bazaning nosozligi sinxronizatsiyani to'xtatmaydi: bizning reyestrimiz baribir
  to'liq yoziladi.
- **Koordinata o'qish tuzatildi.** API ba'zan ikkala koordinatani `lat`
  maydoniga birga soladi (`"40.303085, 68.415794"`) — bunday yozuvlarda
  koordinata jimgina yo'qolayotgan edi.
- Yangi bog'liqlik qo'shilmadi.

## 1.12.1

- **Nomlar soddalashtirildi.** Sidebarda «Rasmiy hisobot» → **«Hisobot»**
  (sahifaning o'z sarlavhasi ham); obyekt sahifasida «Qo'lda kategoriya
  biriktirish» → **«Kategoriya biriktirish»**.
- **Hisobot sahifasidan «Sinxronizatsiya» tugmasi olib tashlandi** — u
  sidebarda o'z bandida turibdi.
- **Kategoriya taqsimoti halqasi** qalinroq bo'ldi, markazdagi son esa
  kichraytirildi — halqa juda ingichka ko'rinayotgan edi.
- **Ijara shartnomalari grafigida oy nomlari to'liq yoziladi** («Yan 26»
  o'rniga «Yanvar»), yil esa sarlavha yonida, o'ng chetda alohida
  ko'rsatiladi. (Yil bo'yicha tanlash keyingi versiyada.)

## 1.12.0

- **Yangi bo'lim: «Auksion buyurtmalari»** (`/dashboard/auksion`). Auksion
  tizimidagi barcha buyurtmalar reyestri — 14 viloyat akkaunti bo'yicha
  **68 196 ta yozuv**. Qidiruv (lot raqami, buyurtma ID, nomi, manzili),
  viloyat/holat/tur/sana filtrlari, qatorni ochib to'liq ma'lumot va Excel
  eksporti. Ilgari bu alohida skript (`get-auc-order2.js`) edi — endi kerak emas.
  ⚠️ Bo'lim **faqat administratorlarga** ochiq: g'olib haqidagi shaxsiy ma'lumot
  (F.I.Sh., passport, JSHSHIR, telefon, manzil) saqlanadi. U jadvalda
  ko'rinmaydi — faqat qator ochilganda.
- **Reyestr har kecha soat 02:00 da o'zi yangilanadi** (joriy yil bo'yicha).
  Qo'lda yangilash uchun sahifada tugma bor va jarayon **jonli ko'rsatiladi**:
  qaysi viloyat, nechanchi sahifa, nechta yozuv saqlandi.
- **Yangilash filtri** — sana oralig'i va viloyat tanlash. Bitta viloyatni
  yangilash ~26 soniya, to'liq reyestr ~16 daqiqa.

## 1.11.3

- **Xarita ancha kattalashdi** va endi boshqarish qulayroq: kattalashtirish
  **Ctrl + g'ildirak** bilan (oddiy g'ildirak sahifani aylantiradi — ilgari xarita
  ustidan o'tayotganda sahifa "yopishib" qolardi), yon tomonda **to'liq ekran**
  tugmasi bor.
- **Tuzatildi: xarita ba'zan bo'sh yoki bitta plitka bo'lib chiqardi** —
  to'liq ekranga o'tganda ham. Ikkita alohida sabab topildi va ikkalasi ham
  bartaraf etildi (Leaflet uslublari kech yuklanishi; xarita konteynerining
  o'z klasslari qayta chizishda o'chib ketishi).
- **"Kategoriya taqsimoti"** kartalariga har bir kategoriyaning **ikonkasi**
  qo'shildi; kartalar kenglikning 2/3 qismini, halqa diagramma 1/3 qismini
  egallaydi.
- **"Ijara shartnomalari — oylar kesimi"** grafigi endi faqat **joriy yilni**
  ko'rsatadi. Ilgari oxirgi 24 oy chizilardi, lekin ma'lumot joriy yildan
  boshlangani uchun grafikning yarmidan ko'pi bo'sh nol chiziq edi.
- **"Kommunal qamrov" grafigi boshqaruv panelidan olib tashlandi**, uning o'rniga
  **"Ijaradagi maydon"** va **"Bo'sh maydon"** alohida ikki grafik chiqdi — ilgari
  ikkalasi bitta ustunda taxlangani uchun hududlarni bir-biri bilan solishtirib
  bo'lmasdi. Kommunal ma'lumotlar `Rasmiy hisobot` sahifasida o'zgarishsiz qoladi.

## 1.11.2

- **Boshqaruv paneli yangi ko'rinishda.** Asosiy ko'rsatkich kartalariga ikonka
  qo'shildi va ular sichqoncha tegizilganda jonlanadi (ko'tarilish, rangli ramka,
  yumshoq soya). Havolali kartalarda burchakda strelka chiqadi.
- **"Manba" tanlagichi** tozaroq ko'rinishga keltirildi.
- **"Rasmiy hisobot" tugmasi** boshqaruv panelidan olib tashlandi — rasmiy hisobot
  o'z sahifasida (`Rasmiy hisobot` menyusi) qoladi.
- **Sinxronizatsiya holati chizig'i** (sinxronlangan / kutilmoqda / xato) boshqaruv
  panelidan olib tashlandi — bu ma'lumot `Sinxronizatsiya` sahifasida to'liq bor.
- **"Kategoriya taqsimoti"** endi butun kenglikni egallaydi: halqa diagramma yonida
  har bir kategoriya uchun alohida karta (nom · soni · ulushi), har biri o'sha
  kategoriyaning obyektlar ro'yxatiga havola. "Hududlar reytingi" o'z qatoriga
  ko'chdi va kengroq joy oldi.

## 1.11.1

- **Tuzatildi: "Bo'sh maydon" ustuni noto'g'ri kamayib ketgan edi.** Yangi API'ga
  o'tishda yer maydoni bir joyda xom javobdan o'qilib, `lib/area.ts` ni chetlab
  o'tardi — natijada butun bazada "Bo'sh maydon" ~25% ga tushib ketgan edi.
  Tuzatildi. Tekshiruvdan keyin qolgan ~6% farq **haqiqiy** ma'lumot farqi: eski
  API foydali maydoni yo'q obyektlarning ~9% iga qiymat qo'yib berardi, yangi API
  esa ularni to'g'ri "yer uchastkasi" deb ko'rsatadi (binosi yo'q, faqat yeri bor).
- **Foydali maydon endi bino/liter bloklaridan ham o'qiladi.** Yangi API'da jamlanma
  foydali maydon `0` bo'lsa, obyektdagi ayrim binolar va ularning qismlari (liter)
  bo'yicha qiymat qidiriladi. Hozircha barcha bunday obyektlarda u ham bo'sh chiqdi
  (ular chindan ham yer uchastkasi), lekin kadastr ma'lumoti to'ldirilsa avtomatik
  hisobga olinadi.
- **Kadastrni tekshirish sahifasi** balansdan chiqqan obyekt uchun ham ma'lumot
  ko'rsatadi: yangi API STIR talab qilgani uchun bunday obyektga javob bermaydi —
  endi sahifa eski API'ga tushib xom javobni chiqaradi (faqat diagnostika sahifasida).

## 1.11.0

- **Kadastr ma'lumotlari yangi API'dan olinadi.** Obyektning asosiy ma'lumoti
  (nom, manzil, maydonlar, tuman, egasi, eski kadastr) endi `cad_data` xizmatidan
  keladi. Jonli tekshiruvda barcha maydonlar eski API bilan **100% mos** chiqdi
  (117 obyekt), shuning uchun ekrandagi sonlar o'zgarmaydi.
- **Xaritadagi koordinata qamrovi 28% dan ~95% ga chiqdi.** Ilgari koordinata faqat
  auksionga chiqarilgan obyektlarda bor edi va u auksion lotining nuqtasi edi. Endi
  u **kadastrning o'z chegarasidan** olinadi — ya'ni deyarli har bir obyekt xaritada
  o'z joyida ko'rinadi. Auksion koordinatasi zaxira sifatida qoladi.
- **Yangi ma'lumot: obyektdagi cheklovlar (hibs/xatlov).** Kadastr javobi bilan birga
  saqlanadi — obyektlarning yarmidan ko'pida mavjud. Hozircha xom holda saqlanmoqda,
  keyingi versiyada ro'yxat va obyekt sahifasida ko'rsatiladi.
- Manzil endi to'liqroq: hudud, tuman, mahalla, ko'cha va uy raqamidan quriladi.
- ⚠️ Yangi API tashkilot STIRini talab qiladi, shuning uchun **balansdan chiqqan
  obyektning yangi egasini aniqlash** eski API orqali ishlashda davom etadi —
  `.env` dagi eski API sozlamalarini o'chirmang.

## 1.10.1

- **Tuzatildi: yangi vizual panel serverga chiqarilgan zahoti hamma rolga ochilib
  ketgan edi.** U `/dashboard` marshrutida turgan, bu esa "o'zak" (`core`) bo'lim —
  ya'ni "Bo'limlar" sahifasidan yopib ham bo'lmasdi. Endi panel **alohida bo'lim**
  sifatida boshqariladi va standart holatda **faqat super adminga** ko'rinadi;
  super admin uni `/dashboard/sections` orqali kerakli rollarga ochadi — xuddi
  boshqa yangi bo'limlar kabi.
- Panel ochilmagan foydalanuvchi `/dashboard` ga kirganda **rasmiy hisobotga**
  (eski ko'rinish) yo'naltiriladi va menyusida panel bandi umuman ko'rinmaydi —
  ya'ni u uchun hech narsa o'zgarmaydi.

## 1.10.0

- **Yangi asosiy sahifa: vizual boshqaruv paneli.** `/dashboard` endi 25–30 ustunli
  hisobot jadvali emas — 6 ta KPI karta, 4 ta grafik (kategoriya taqsimoti, hududlar
  reytingi, maydon balansi, kommunal qamrov), obyektlar xaritasi va ijara shartnomalari
  trendi. Eski rasmiy hisobot shakli (uchta jadval) o'z joyida qoladi —
  `/dashboard/hisobot` ga ko'chdi, sidebarda alohida bandda.
- **Obyektlar xaritasi.** Auksionga chiqarilgan obyektlarning geografik joylashuvi —
  klasterlangan nuqtalar (davijara.uz naqshi) yoki hududlar rejimi (`?xarita=hudud`).
  ⚠️ Koordinata faqat **auksion lotining nuqtasi** (kadastr chegarasi emas) va faqat
  auksionga chiqqan obyektlarda mavjud (~31% qamrov) — xarita sarlavhasida doim ochiq
  yoziladi. Mavjud bo'lganlar bazadan (auksion API javobidan) backfill qilindi, hech
  qanday yangi tashqi so'rov yubormasdan.
- **Ijara shartnomalari trendi** — oxirgi 24 oy, haqiqiy hodisa sanasi bo'yicha
  (`RentContract.contractDate`). Sanasi ko'rsatilmagan shartnomalar alohida ko'rsatiladi.
- **Kunlik snapshot — kelajak trendlari uchun.** Har kuni soat 02:00 da (kunlik
  sinxronizatsiyadan oldin) "Jami", "Bo'sh turgan" va "Ijaraga berilgan" ko'rsatkichlari
  saqlanadi. ⚠️ Tarixni backfill qilib bo'lmaydi — grafik kamida ikki kunlik o'lchov
  to'plangach ochiladi, shu paytgacha "Birinchi o'lchov: ..." deb ko'rsatiladi.
  `/dashboard/sync` da admin uchun "Kunlik snapshot olish" tugmasi (birinchi kun yoki
  jadval o'tkazib yuborilgan kun uchun).
- **Tuzatildi: hudud bo'yicha ro'yxatga o'tishda respublika darajasidagi tashkilotlar
  ("Markaziy apparat") noto'g'ri qo'shilib ketardi.** Masalan Toshkent shahri ustunida
  47 ta obyekt ko'rsatilib, ro'yxatga o'tilganda 71 ta chiqardi (24 tasi Agentlikning
  markaziy apparati obyektlari, ular alohida hisoblanishi kerak edi). Bu xato rasmiy
  hisobot sahifasida ham bor edi — ikkalasida ham tuzatildi.
- **Tuzatildi: "Davlat aktivlari agentligi" / "Direksiya" sohalarida hududlar reytingi
  grafigi noto'g'ri sonlar ko'rsatardi** (yer uchastkalari binolar bilan birga
  sanalgani uchun, masalan Andijonda ustun 256 ko'rsatib, ro'yxat 9 ta obyekt berardi).
  Endi bu sohalarda grafik butunlay binolar bo'yicha quriladi.
- **Tuzatildi: Excel eksportida ba'zi dashboard filtrlari (ijaraga berilgan, effektiv
  kategoriya, kommunal xizmat) hisobga olinmasdi** — eksport ekrandagi ro'yxatdan
  ko'proq qator bilan chiqardi.

## 1.9.0

- **Yangi bo'lim: "Bo'limlar" — ko'rinishni boshqarish (faqat super admin).**
  Endi qaysi sahifa qaysi rolga ko'rinishi **bazadan** boshqariladi, deploysiz.
  Yangi sahifa serverga chiqarilganda avval **faqat super admin** ko'radi;
  tekshirilgach, super admin uni `/dashboard/sections` orqali kerakli rollarga ochadi.
  O'zgarish darhol kuchga kiradi — qayta deploy shart emas.
- **Menyu va ruxsat endi bitta manbadan** (`src/lib/sections.ts`). Ilgari ular mustaqil
  edi: sidebar'dagi menyu bandi va sahifadagi haqiqiy ruxsat bir-biridan ajralib qolgan
  edi — masalan "Bildirishnomalar" menyuda ikki rolga ko'rinsa ham, manzilni to'g'ridan-
  to'g'ri yozgan istalgan rol sahifani ochardi. Endi ikkalasi ham bir joydan keladi.
- Ruxsat etilmagan sahifaga kirishga urinilganda **"Sahifa topilmadi"** ko'rsatiladi —
  bo'limning borligi ham oshkor qilinmaydi.
- ⚠️ Super admin har doim **barcha** bo'limlarni ko'radi (rejimdan qat'i nazar) —
  aks holda o'zini shu sozlamadan qulflab qo'yishi mumkin bo'lardi.

## 1.8.0

- **Yangi bo'lim: "Ijara imtiyozi" (ПҚ-3782)** — sidebarda alohida menyu, hamma rolga ochiq.
  Ijarachining STIR yoki JSHSHIR raqami bo'yicha 50% lik ijara imtiyozini tekshiradi:
  xodimlarning kamida 30% ini nogironligi bo'lgan shaxslar tashkil etsa, imtiyoz beriladi.
  Xodimlar ro'yxati Soliq bazasidan, nogironlik holati TIEK reyestridan olinadi.
  Ilgari bu alohida ilova edi (o'z serveri, o'z logini, o'z bazasi) — endi dashboard ichida,
  bitta login bilan. **Obyektlar va kategoriyalarga hech qanday aloqasi yo'q.**
- **Uzilish hech qachon rad javobiga aylanmaydi.** Tashqi baza javob bermasa yoki xodimlar
  ro'yxati to'liq yuklanmasa, natija "Imtiyoz qo'llanilmaydi" emas, **"Hozircha aniqlanmadi"**
  bo'ladi — nima aniq noto'g'ri ketgani ro'yxat qilib ko'rsatiladi va "Qayta tekshirish"
  tugmasi chiqadi. Rad javobida bu tugma **umuman yo'q**: operator rad javobini vaqtinchalik
  nosozlik deb tushunib qolmasin.
- **Qayta tekshirish faqat tekshirilmagan xodimlarni qayta so'raydi** — muvaffaqiyatli
  javoblar keshda qoladi. Jonli o'lchov: 5 xodimli tekshiruvda qayta urinishda reyestrga
  5 ta emas, **1 ta** so'rov ketdi.
- **Tekshiruvlar tarixi** — kim, qachon, qaysi raqamni tekshirgan va qanday javob berilgan.
  Har bir yozuvni ochib, o'sha paytdagi natijaning **o'zgarmagan nusxasini** ko'rish mumkin
  (chop etish bilan). Filtrlar: STIR/JSHSHIR, natija turi, sana oralig'i. CSV eksport bor.
  Jurnal **faqat to'ldiriladi** — yozuvni o'zgartirish yoki o'chirish yo'li yo'q.
- **Shartnoma formasi uchun ochiq manzil o'zgardi** — eski alohida serverdagi
  `:3008/api/v1/check-discount/:tin` o'rniga endi
  `davijara.uz/obyektlar/api/imtiyoz/check-discount/:tin`. Javob shakli o'zgarmagan.
  ⚠️ Formani yangi manzilga o'tkazmasdan eski serverni to'xtatmang — `DEPLOY.md` §2 ga qarang.
- ⚠️ **Deploy:** `.env.production` ga beshta yangi o'zgaruvchi qo'shilishi kerak
  (`IMTIYOZ_*`), tafsilotlar `DEPLOY.md` da. Worker birinchi ishga tushganda YATT indeksini
  quradi (bir necha daqiqa) — shu tugamaguncha 14 xonali JSHSHIR tekshiruvlari
  "aniqlanmadi" beradi, 9 xonali STIR esa darhol ishlaydi.

## 1.7.1

- **Bug fix: "Sotilgan" biriktirilgan obyektni qaytarib bo'lmasdi** — "Kategoriyani
  bekor qilish" bloki chiqmasdi. Sabab: shart EFFEKTIV kategoriya bo'yicha edi
  (`9` yoki `10`), bu esa "9/10 hech qachon integratsiyadan kelmaydi" degan taxminga
  tayanardi. Kat 1 qo'shilgach taxmin buzildi. Endi shart qo'lda biriktirilgan
  kategoriya (`manualCategoryCode`) bo'yicha — server tekshiruvi bilan bir xil.
- **Biriktirishlar tarixida endi sana bilan birga VAQT ham** ko'rsatiladi.

## 1.7.0

- **Qo'lda biriktirishga "Sotilgan" qo'shildi** — ilgari faqat "Yaroqsiz holat" va
  "Chekka hudud" bor edi. ⚠️ Ro'yxatda oddiy **"Sotilgan"** deb ko'rinadi, lekin
  saqlanganda kategoriya **"Sotilgan (Bo'lib to'lash sharti bilan)"** bo'lib yoziladi:
  qo'lda biriktiriladigan sotuv har doim bo'lib to'lash sharti bilan hisoblanadi.
  Avvalgidek — faqat "Bo'sh turgan" obyektga, asoslovchi PDF bilan; ijrochi uchun
  tasdiqlash zanjiri (Moderator → Rahbariyat) o'zgarmadi.

## 1.6.1

- **Bug fix: rasm biriktirish formasi yuborilgandan keyin noto'g'ri holatda qolishi** —
  hisoblagich "4/4" deb turar, lekin fayllar tanlanmagan bo'lardi va "+" tugmasi
  chiqmasdi. Sabab: server action tugagach React formani o'zi tozalaydi, komponent
  holati esa eski qiymatda qolib ketardi.
- **Fayl saqlashdagi ruxsat xatosi endi tushunarli** — ilgari xom
  `EACCES: permission denied, mkdir 'app'` matni foydalanuvchiga shundayligicha
  ko'rinardi. Endi xabar qaysi katalog va qaysi sozlama (`UPLOAD_DIR`) sabab
  bo'lganini aytadi.

## 1.6.0

- **Kommunal (suv/gaz/elektr) umumiy sinxronizatsiyadan uzildi** — endi u
  `FULL_ALL`/`REGION`/`SINGLE` va kunlik avtomatik sinxronizatsiyaga **kirmaydi**,
  faqat "Faqat holat yangilash"da "Kommunal" belgisi qo'lda tanlanganda ishlaydi
  (belgi ham standart holatda yoqilmagan). Sabab: bu API'lar barqaror emas va ular
  boshqa modullar bilan bitta so'rovlar to'plamiga kirgani uchun bitta HTTP 500
  BUTUN obyekt tekshiruvini yiqitardi — obyektning auksion/ijara ma'lumoti ham
  yangilanmay qolardi (jonli o'lchov: bir run'da 35 xatodan 34 tasi shundan).
- **Sinxronizatsiya xatolari endi tushunarli** — ilgari faqat "HTTP 500" yoki
  "fetch failed" ko'rinardi, ya'ni qaysi tashqi API yiqilgani ham, nima bo'lgani ham
  noma'lum edi. Endi xato uch qismdan iborat: qaysi API (o'zbekcha nomi bilan),
  nima bo'lgani (server ichki xatosi / ulanmadi / vaqt tugadi / login-parol /
  rate-limit / kadastr topilmadi) va muammo kim tomonida. Sinxronizatsiya tarixida
  va obyekt sahifasida ko'rsatiladi (faqat adminlarga).
- **Xato sababi endi sinxronizatsiya yozuvining o'zida saqlanadi**
  (`SyncRun.failureSummary`). Ilgari u obyektning oxirgi holatidan hisoblanardi va
  keyingi sinxronizatsiya obyektni yangilashi bilan yo'qolardi — natijada tarixdagi
  "xato: 33" soni bilan aniqlangan sabablar soni (8) mos kelmasdi.
- **Rasm biriktirishda "+" tugmasi** — rasmlar endi birma-bir qo'shiladi (4 tagacha),
  har birida olib tashlash tugmasi va `2/4` hisoblagichi bilan. Ilgari bitta umumiy
  maydon edi va ikkinchi marta tanlash birinchi tanlovni butunlay almashtirib yuborardi.
- **Foydalanuvchilar ro'yxatida filtr tashkilot emas, SOHA bo'yicha** (bitta sohaga
  14 hududning tashkilotlari kiradi, shuning uchun soha kesimi amaliyroq).
- **Obyekt sahifasida "Sinxron" o'rniga oxirgi sinxronizatsiya vaqti** ko'rsatiladi;
  "API orqali yangilash" tugmasi bosilganda holat ko'rinadi ("Yuborilmoqda...",
  "Navbatga qo'yildi") va 5 soniya qayta bosilmaydi — ilgari hech qanday reaksiya
  bermasdi, chunki ish fon jarayoniga (worker) o'tib ketardi.

## 1.5.0

- **Elektr — 2-bosqichli tafsilot (`het_data_detail`)** — 1-bosqich faqat abonent
  kodini berardi (nom, sarf, to'lov yo'q). Endi API 3→4 auksion zanjiri naqshida
  har bir abonent kodi uchun alohida so'rov yuboriladi va abonent ismi, manzili,
  balans, oylik sarf (kVt·soat), oxirgi to'lov sanasi, hisoblagich va tarif olinadi.
- **Elektr abonentining kadastr mosligi tekshiriladi** — tashqi API kadastrni
  taxminan moslashtiradi, ya'ni topilgan abonent ko'pincha BOSHQA obyektning uy
  xo'jaligi bo'lib chiqadi. Yangi `electricCadastreMatch` bayrog'i haqiqiy moslikni
  soxtasidan ajratadi; obyekt sahifasida va ro'yxatda alohida ko'rsatiladi.
- **"Yaqinda to'lov bo'lgan" mezoni endi gaz YOKI elektr** — ilgari faqat gaz edi.
  Ikkita yangi filtr ham qo'shildi: "Elektr sarfi bor", "Elektr abonenti kadastri mos".
- Shaxsiy ma'lumotlar (passport, PINFL, telefon) saqlashdan oldin olib tashlanadi —
  bu maydonlar hisob-kitobga kirmaydi.
- **Bug fix: gaz/elektr to'lov sanasi ro'yxatda ikki xil formatda chiqishi** —
  vendorlar sanani boshqa-boshqa formatda beradi (`DD.MM.YYYY` / `YYYY-MM-DD`),
  endi ikkalasi ham bir xil ko'rinishda.

## 1.4.0

- **Kommunal xizmatlar (suv / gaz / elektr)** — uchta yangi tashqi API orqali obyektning
  suv, gaz va elektr abonenti bor-yo'qligi tekshiriladi. Sinxronizatsiyaning **4-moduli**
  sifatida qo'shildi ("Faqat holat yangilash" bo'limida alohida belgi bilan yoqiladi va
  kunlik avtomatik sinxronizatsiyaga ham kiradi). Kategoriyaga ta'sir qilmaydi —
  mustaqil kuzatuv o'lchovi.
- **Boshqaruv panelida yangi jadval — "Bo'sh turgan obyektlarda kommunal xizmatlar"**.
  Barcha sonlar faqat "Bo'sh turgan" (11-kategoriya) obyektlar bo'yicha: soni va foydali
  maydoni, so'ng suv/gaz/elektr abonenti topilganlar, kamida bittasi, **yaqinda to'lov
  bo'lganlar** va tekshirilmaganlar. Hududlar tumanlar kesimida ochiladi, har bir son
  ro'yxatga havola, Excelga eksport qilinadi (Hududlar + Tumanlar varaqlari).
- **"Yaqinda to'lov" ko'rsatkichi** — gazning oxirgi to'lovi belgilangan oy ichida
  (standart 3 oy) bo'lgan obyektlar. "Abonenti bor" bayrog'i ancha oldin yopilgan
  hisobni ham ko'rsatardi; to'lov sanasi esa obyekt **hozir** foydalanilayotganini
  bildiradi.
- **Kommunal ro'yxat ko'rinishi** — jadvaldagi raqam bosilganda obyektlar ro'yxati
  ixcham ko'rinishga o'tadi (Kadastr · Suv · Gaz · Elektr). Xizmat katakchasi bosilganda
  o'sha xizmatning asosiy ma'lumotlari qator ostida ochiladi; obyekt sahifasiga faqat
  kadastr raqami orqali o'tiladi.
- **Obyekt sahifasida "Kommunal xizmatlar" bo'limi** — asosiy ma'lumotlardan keyin uchta
  karta (abonent, balans, oxirgi to'lov, sarf). "Bo'sh turgan" obyektda abonent topilsa
  sahifa tepasida ogohlantirish chiqadi.
- **So'rovlar oqimida kommunal ogohlantirish** — ijrochi obyektni Yaroqsiz/Chekka'ga
  o'tkazish so'rovini yuborganda, moderator va rahbariyat qaror qabul qilishdan oldin
  o'sha obyektda kommunal abonent borligini ko'radi (yaqinda to'lov bo'lsa qizil belgi).
  Ilgari bu ma'lumot faqat obyekt sahifasida bo'lgan.
- Obyektlar ro'yxatiga `?utility=` filtri qo'shildi (suv / gaz / elektr / kamida bittasi /
  yaqinda to'lov / hech biri / tekshirilmagan).

## 1.3.0

- **Balansdan chiqarilgan obyektlar** — sinxronizatsiyada obyekt manba (STIR) API 1
  ro'yxatidan tushib qolsa (odatda boshqa tashkilotga o'tkazilgan), o'chirilmaydi —
  "Balansdan chiqarilgan" deb belgilanadi va imkon bo'lsa yangi egasi (STIR/nomi)
  aniqlanadi. Bunday obyektlar asosiy dashboard hisoblariga **kirmaydi**, faqat
  Obyektlar sahifasida shu kategoriyani tanlab, **faqat admin** ko'ra oladi.
- **Yer/Bino ajratish** (Davlat aktivlari agentligi va Direksiya uchun) — obyekt
  11 ta kadastr maydoni bo'yicha yer yoki bino deb aniqlanadi; shu ikki soha uchun
  dashboard jadvalida tegishli ustunlar Yer/Bino kesimida ko'rsatiladi (jumladan
  "Ijaraga berilgan obyektlar" ustuni). Direksiyaning sinxronizatsiya doirasi
  Toshkent shahar bilan cheklandi.
- **Kadastr tekshirish** (`/dashboard/cadastre-check`, faqat admin) — kadastr
  raqami bo'yicha API 2 ga jonli so'rov yuborib, xom javobni ko'rsatuvchi
  diagnostika vositasi.
- **Moderator ko'rish doirasi kengaytirildi** — endi kuzatuvchi kabi barcha
  obyekt va so'rovlar tarixini ko'radi; tasdiqlash huquqi esa faqat o'z
  tashkiloti(lari) bilan cheklanadi ("Mening tashkilotim" tugmasi bilan qaytariladi).
- **Boshqaruv panelidagi ikkala jadval qayta dizayn qilindi** — zamonaviy,
  toza ko'rinish (sticky ustunlar, zebra qatorlar).
- **Bug fix: "Savdoda ijara" Maydon ustuni** — kichik ijara lotlari
  "ming m²"da 0,0 ga yaxlitlanib ko'rinardi, endi to'g'ri birlikda chiqadi.
- **Bug fix: sinxronizatsiya xatosi matni** (masalan "fetch failed") endi
  faqat adminlarga ko'rinadi — boshqa rollar uchun tushunarsiz va foydasiz edi.

## 1.2.0

- **Foydalanuvchi doirasi — hudud emas, tashkilot** — userlar endi hududga emas,
  bitta yoki bir nechta tashkilotga (`OrganizationSource`) biriktiriladi;
  respublika darajasidagi tashkilotlar (Agentlik, Direksiya) shu bilan bir
  nechta hududdagi obyektni to'g'ri ko'rsatadi.
- **Hududiy tashkilotga biriktirilgan foydalanuvchi uchun dashboard statistikasi**
  yangilandi — o'z tashkiloti doirasida to'g'ri hisoblanadi.
- **Docker** — pgAdmin uchun port qo'shildi (lokal DB ko'rish qulayligi uchun).
- Bir martalik tuzatish: eski manba nomlari soha nomiga moslashtirildi.

## 1.1.0

- **Tuman kesimi** — API 2 dagi `district_id` asosida `District` jadvali (205 tuman,
  mavjud 5441 obyekt backfill qilindi). Dashboard'da hudud qatorini ochib tumanlar
  statistikasini ko'rish, obyektlar ro'yxatida tuman filtri va ustuni, obyekt
  sahifasida tuman maydoni, Excel eksportida tuman ustuni.
- **Dashboard Excel eksporti — "Tumanlar" varag'i** — barcha 205 tuman hudud bo'yicha
  guruhlangan holda, "Hududlar" varag'i bilan bir xil ustunlarda.
- **"Hududlar kesimi — ijara shartnomalari" jadvalida ham tumanlar** — hudud qatorini
  ochish ikkala jadvalda ham bir vaqtda ishlaydi (bitta `?tuman=` parametri).
- **Sidebar'da versiya belgisi** — `package.json` → `version`dan avtomatik o'qiladi.
- **Tasdiqlash so'rovlari sahifasida filtr** — kategoriya, holat (faqat tarixda),
  hudud va so'rovchi (ism/login) bo'yicha. Ikkala jadval (kutilayotgan + tarix)
  bitta forma orqali boshqariladi.
- **Bug fix: dashboard manba tugmalari joyidan siljib ketishi** — sarlavha
  ostidagi matn uzunligi o'zgarganda tugmalar guruhi endi o'ng chetga qat'iy
  tekislangan, `justify-between` orqali siljimaydi.
- Dashboard manba tugmalari tartibi: **Ijara markazi** har doim birinchi,
  **Hammasi** oxirida.

- **Rollar va tasdiqlash workflow** — `RAHBARIYAT` roli qo'shildi, ikki bosqichli
  zanjir (Ijrochi → Moderator qabul qiladi → Rahbariyat tasdiqlaydi/rad etadi).
  Rad etishda sabab majburiy, kategoriya qaytarilganda ham izoh saqlanadi
  (Biriktirishlar tarixida ko'rinadi). Har bir rol uchun so'rovlar tarixi
  (`/dashboard/requests`).
- **Fayl yuklashda rasm** — asoslovchi PDF'dan tashqari 4tagacha ixtiyoriy rasm
  (JPG/PNG/WEBP), PDF hujjatning bolasi sifatida saqlanadi.
- **Docker** — production (Linux) uchun to'liq konteynerlashtirish (`web`,
  `worker`, `migrate`, `db`), Windows'dagi dev muhitiga tegmaydi. `DEPLOY.md`.
- **Manba (soha) kesimi** — dashboard endi manba bo'yicha filtrlanadi
  (Ijara markazi / Davlat aktivlari agentligi / Direksiya / Hammasi),
  drill-down havolalar va Excel eksporti ham shu kesimda.
- **Bug fix: "Bo'sh turgan" statistikasi** — karta va jadval soni orasidagi
  poyga holati (race condition) bartaraf etildi; maydon kartasi endi to'g'ri
  ustunga (kat 11, kat 12 emas) ulanadi.
- **Bug fix: sotilgan obyektlarda auksion lot ma'lumoti** — `AuctionLot`
  yozuvi endi obyekt sotilgandan keyin ham saqlanadi (ilgari qayta
  sinxronlanganda o'chib ketardi).
- **Bug fix: rol o'zgarishi** — sessiya endi rol/hududni har so'rovda DB'dan
  o'qiydi (JWT'dan emas) — eski token bilan noto'g'ri huquqda qolish bug'i
  tuzatildi.
- Manbalar sahifasida soha nomi mavjudlaridan tanlash yoki yangisini yozish
  (datalist), tashkilot to'liq nomi alohida maydon.

## 0.1.0

- Boshlang'ich versiya: 3 bosqichli sinxronizatsiya pipeline (API 1-6),
  12 kategoriya, hudud/kategoriya kesimidagi boshqaruv paneli, auksion lotlari,
  ijara shartnomalari, Excel eksporti, SUPER_ADMIN/REGION_USER/VIEWER rollari.
