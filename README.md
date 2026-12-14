# A323TG Digitala verktyg – kurssajt

Statisk webbplats för kursen A323TG Digitala verktyg (Högskolan i Borås, 4.5 hp). Ren HTML/CSS/JavaScript, inget byggsteg, inga externa beroenden, inga trackers. Alla sökvägar är relativa, så hela mappen fungerar under en valfri undermapp på t.ex. GitHub Pages.

Uppdaterad 13 december 2026.

## Mappstruktur

- `index.html` – startsida: kurskarta över block A–D och repetition, per-block progressbar med modulstatus och "· Quiz"-länk per modul (✓ efter klarat quiz), snabbknappar för Checkpoints (Canvas), Inlämningar (Canvas) och Schema (KronoX).
- `kurskarta.html` – interaktiv kurskarta: hela kursflödet block för block med moduler, lokal progression (✓ per klarat quiz), progressbar per block och "Fortsätt med Modul X"-knapp (`js/kurskarta.js`, läser `data/modules.json` + `a323tg:v2`).
- `block-a/` … `block-d/`, `repetition/` – en översiktssida per block. Block D innehåller Modul 15–20 (före detta Block E är ihopslaget hit; `block-e/` är borttagen).
- `block-X/modul-N-.../` – en mapp per modul med alla kunskapssidor.
- `files/` – central mapp under root för allt nedladdningsbart material (övningar, stödfiler, AI-agenter, exempelpaket). Varje modul har en förteckning på `files/<block>/index-modul-N.html`, där `<block>` är block-mappen (block-a, block-b, block-c, block-d eller repetition). Förteckningarna länkas från blocköversikten. Quiz-filer (xlsx/QTI) är borttagna från sajten eftersom quizen körs direkt på `quiz.html`.
- Inlämningarna ligger ihop med respektive checkpoint-sida i slutmodulen (`modul-5/09_checkpoint_a.html`, `modul-10/06_checkpoint_b.html`, `modul-14/09_checkpoint_c.html`); själva inlämningen sker i Canvas (länk från `config.json`).
- `css/style.css` – all stil (HB:s färger).
- `js/main.js` – allt interaktivt: lokal progression (statusbar i sidhuvudet + per-block progressbar på startsidan), quiz-CTA på modulsidor, videoplatshållare, Canvas-länkar, delade agentknappar (Visa öppnar agentfilen, Ladda ner tvingar nedladdning via blob-fil).
- `js/quiz.js` – renderar modulquizen på respektive `quiz.html` (en fråga i taget, direkt återkoppling, sparar lokalt).
- `data/modules.json` – block- och modulstruktur.
- `data/quiz-1.json` … `quiz-21.json` – modulquiz per modul (källfiler; Modul 21 = Missuppfattningsjakten, 16 påståenden).
- `data/quiz-all.js` – alla 21 quiz samlade i en JS-fil (`window.A323TG_QUIZ`) som laddas av quiz-sidorna, så quizen även fungerar utan fetch (t.ex. via file://).
- `block-X/modul-N-.../quiz.html` – en quiz-sida per modul (1–21), genererad från samma mall.
- `config.json` – ALLT som ändras från år till år: kursår, Canvas-länkar, HB Play-embedlänk + titel per modul, bas-URL.
- `settings.html` – redigera config.json i webbläsaren och ladda ner en ny fil.
- `canvas_lankar.html` – färdiga länkar och HTML-snuttar att klistra in i Canvas, inklusive villkor för checkpoint/upplåsning.

## Publicering (GitHub Pages)

1. Skapa ett repo och ladda upp hela denna mapp.
2. Settings → Pages → Deploy from a branch, main + `/ (root)`.
3. Sajten nås på `https://<anvandarnamn>.github.io/<repo>/`.
4. Fyll i `kurs.bas_url` i config.json (via settings.html) om adressen skiljer sig.

## Årsrutin

1. Öppna `settings.html`, fyll i nytt kursår, Canvas-länkar (Canvas start, inlämningar 1–3, övningstenta, checkpoint A–D) och per modul HB Play-embedlänk (Kaltura) + filmtitel.
2. Ladda ner `config.json` och ersätt filen i repot via GitHubs webbgränssnitt (Code → config.json → pennan → Commit).
3. Klart.

## Inbäddning av föreläsningsvideor (HB Play / Kaltura)

I HB Play: dela videon och kopiera embed-länken (börjar med `https://api.kaltura.nordu.net/...` eller motsvarande). Klistra in hela länken plus filmens titel i settings.html för rätt modul. Föreläsningssidan bäddar då in videon i en ruta med rundade hörn. Saknas länken visas ingen videoruta.

## Canvas-länkar och villkor

Öppna `canvas_lankar.html`: där listas varje moduls sid-URL, HTML-snutt och klartext med Kopiera-knapp, "Kopiera alla" och nedladdning av `canvas_lankar.txt`. Sidan påminner också om att ställa in i Canvas: Checkpoint A låser upp Inlämning 1, Checkpoint B låser upp Inlämning 2, Checkpoint C låser upp Inlämning 3, Checkpoint D (samma på sista sidan i Modul 18 och Modul 20) låser upp övningstentan.

## Lokal progression (utan inloggning)

- Ingen inloggning och inget namn behövs. Besökta sidor, klarade modulquiz och senast öppnade sida sparas i webbläsarens localStorage.
- På startsidan visas per block en progressbar med modulstatus och en "· Quiz"-länk per modul (✓ efter klarat quiz).
- I sidhuvudet på alla sidor finns en miniprogressbar ("Moduler klara: X/21") som uppdateras direkt när ett quiz sparas, plus en "Fortsätt"-knapp som leder till första modulen utan klarat quiz.
- Startsidan och blocköversikterna har direkta länkar till respektive Checkpoint/övningstenta i Canvas (via `data-canvas` + config.json). Schema-knappen länkar till KronoX (`kurs.kronox` i config.json).
- Progression äldre än 90 dagar rensas automatiskt.
- Exportera/importera som kod eller fil vid byte av enhet. Datan finns bara lokalt; inget skickas någonstans; inga bedömande poäng sparas.

## Quiz

Varje modul (1–21) har en egen quiz-sida `quiz.html` i modulmappen, nåbar via en CTA-ruta längst ner på modulens sammanfattningssida och via "· Quiz"-länken på startsidan. Quizet visar en fråga i taget med direkt återkoppling (rätt/fel + förklaring), räknar poäng och sparar resultatet lokalt; modulen markeras då med ✓ på startsidan och progressbaren i sidhuvudet uppdateras direkt. Frågorna ligger i `data/quiz-all.js` (byggd från `data/quiz-N.json`), så sidan fungerar även utan serverfetch. Modul 21:s quiz är Missuppfattningsjakten (16 sant/falskt-påståenden från hela kursen), nu direkt på quiz-sidan istället för en separat agentfil. Checkpoint A–D och övningstentan (M21) ligger kvar i Canvas och låser upp inlämningarna där; sajten länkar dit via `config.json` (Checkpoint D finns på sista sidan i både Modul 18 och Modul 20, samma länk).

## AI-agenter

AI-agenterna (`A323TG_M*.html`) öppnas i webbläsaren från respektive modulsida, och varje agentlänk har också en "Ladda ner agenten (Spara som)"-knapp som laddar ner filen lokalt.

## Val och avvägningar

- Block D och E är ihopslagna till Block D (Modul 15–20); `block-e/` är borttagen. Checkpoint D och E är ihopslagna till ett enda Checkpoint D (sista sidan i både Modul 18 och Modul 20, filen `09_checkpoint_d.html`); båda länkar till `checkpoint_d` i config.json.
- Länkar till inlämningar går direkt till Canvas (`data-canvas`), inte till de lokala HTML-sidorna (sidorna finns kvar för kontext).
- Inlämning 1 saknades i grundmaterialet och har utformats utifrån Modul 5:s förberedelsesida (digital projekt- och filstruktur i HB:s OneDrive, öppnas efter Checkpoint A).
- Checkpoint/övningstenta är kvar i Canvas; deras xlsx/QTI-filer är borttagna från sajten.
- Ingen tentamensmaterial eller lärarfacit finns i sajten.
- Mojibake i källmaterialet har rättats i HTML-sidorna.

## Kända kvarvarande punkter i materialet (flaggas, ej ändrade)

- M1 sida 07 säger "DigComp 2.2" i ingressen och har en PDF-knapp utan riktig länk.
- M1 sida 01 nämner en "Digital coach" som inte finns i materialet.
- Agenten Projektledaren (M3) har rester av HTML-klasser i vissa slutfraser.
- Svenska menynamn i Word/Excel är inte verifierade mot HB:s installation.

## Tillgänglighet

Tangentbordsnavigering, synlig fokus, rubrikstruktur, alt-texter, kontrast enligt HB:s palett, prefers-reduced-motion, aria-live för quiz-återkoppling och progressbar med aria-attribut.

## Testat / inte testat

Testat: alla interna länkar löser upp (261 HTML-sidor, varav 21 quiz-sidor och 22 filförteckningar i `files/<block>/`), JSON-filer validerade, JS syntaxkollad (node --check) och byte-identisk med den kontrollerade kopian, svarsfördelning i quiz-JSON mot xlsx-kontrollblad, quiz-all.js validerad (21 moduler; 1–20 med 6 frågor vardera, Modul 21 med 16 påståenden). Ej testat i riktig webbläsare: localStorage-flödet i praktiken, inbäddning av riktiga Kaltura-videor, skärmläsare.

## 2026-12-13: ny design

Designen (css/style.css) är nu hämtad från designmallarna i `../Mallar/` (HB:s grafiska profil: profilfärger + toningar, bakgrund Morgonsol 10%, brödtext sans-serif, rubriker serif, Gesta på knappar). Ett kompatibilitetslager längst ner i style.css täcker de äldre klasserna. Innehållet är oförändrat från Orginaldata.

2026-12-13: Hela sajten ombyggd utifrån Mallar-designen (mall.css tokens i css/style.css) med kursinnehållet från Orginaldata. Startsida, blocköversikter och kurskarta är genererade från data/modules.json; alla modulsidor, quiz, inlämningar och filindex har samma mall-chrome (hero, panel, pagenav i sticky header).

2026-12-13 (senare):rensning efter foersta bygget - alla inline style="" borttagna fraan innehallssidor (designen styrs nu helt av mall.css), pagenav i headern inte laengre ljus sticky-bar, profilechip faor pill-styling som .chip, main.js laegger inte till dubbel Quiz-laenk i modulraderna, statisk progressbar borttagen (main.js renderar secprog), inlaemningar laenkar nu till egna sidor (block-X/inlamning-N/index.html) istaellet foer Canvas.
- 2026-12-13: Canvas-bannern på inlämningssidorna borttagen (main.js); Inlämning 1-3 mergade in i checkpoint-sidorna (modul-5 sida 8, modul-10 sida 5, modul-14 sida 8); länkar i index/block-sidor uppdaterade; fristående inlamning-N/ togs bort.
- 2026-12-13: Checklista med ☐ på sammanfattnings-/aktivitetssidor gjord om till mallens ul.checklist (CSS-ritad checkboxa, ingen ☐-text); "Nästa steg" är nu notebox ok; "modulens quiz i Canvas" ändrad till "modulens quiz" (quizet körs på webbsidan).
- 2026-12-13: "Moduler: 15 · 16 · …"-raden på startsidans blockkort borttagen (main.js indexExtras + .secprog-mods CSS).
- 2026-12-13: Panelrubriker får konsekvent 34px (h2) / 26px (h3) ovanför (första direkta rubriken undantagen); inbäddade iframes (TED-sidan) fyller nu panelbredden i 16:9.
- 2026-12-13: Modulsidor delade upp i flera plattor (en .panel per h2-sektion, som i mallen); etiketten "Nu börjar Modul 1" borttagen på modulstart.
- 2026-12-13: Föreläsningsplatshållare omgjorda till mallens .video-slot/.placeholder (mörk 16:9-ruta, stor play-ikon) på 21 sidor; initVideo läser nu config.hb_play[modul-N] (settings.html/config.json): giltig URL blir iframe, annars visas platshållaren med ev. konfigurerad titel.
- 2026-12-13: Fixade syntaxfel i main.js (fel citattecken på secprog-innerHTML gjorde hela skriptet obrukbart, progressbaren försvann); progressbaren sätts nu före modullistan som i mall 01; modulnummer-fallback i initVideo fixad.
2026-12-13: Quiz placerad i pagerkedjan direkt före checkpoint i alla checkpoint-moduler (5, 10, 14, 18, 20): sidan före checkpoint pekar nu på quiz.html, och quiz.html har fått pager tillbaka till föregående sida samt "Nästa sida" till checkpoint-sidan. 08_checkpoint_a.html återställd efter ett avbrutet skript (sammanförd checkpoint+inlämning 1 enligt mall, oförändrad design). Länkkontroll: inga brutna lokala länkar. Startsida: brödtext under "Om kursen" (ämnesområdena), välkomstpanelen kortad till mallens två meningar.
2026-12-13: Global ändring enligt mall - alla "Rubrik -> Text"-rader (<div><div><strong>..</strong><p>..</p></div> samt <br>-varianter) konverterade till .grid > .card med roterande färgklasser (c-mint, default, c-brons, c-rosig, c-knoppa, c-honung). 142 filer, 156 rader, 0 kvar, div-balans oförändrad per fil, länkkontroll clean.
2026-12-13: Checkpoint/inlämningssidor (A/B/C samt D i modul 18 och 20) enligt mall 09: stor btn full "Starta Checkpoint X i Canvas" direkt efter hero, för A/B/C även "Lämna in Inlämning N i Canvas" före pager. Hero h1 = "Inlämning N · titel", eyebrow får " · INLÄMNING N", hero-lead = inlämningslead, duplicerad h2+lead i inlämningspanelen bort, mittlänken "Starta Checkpoint" bort, <h2>Checkpoint X</h2> tillagd i första panelen, titel ändrad. .btnrow/.btnrow.bot tillagd i style.css. Div-balans verifierad per fil.
2026-12-13: Omordning i checkpoint-modulerna så sammanfattning och quiz alltid ligger före inlämning/checkpoint-sidan, som nu är sista sidan: modul 5 (08 sammanfattning, 09 checkpoint A), modul 10 (05 info inlämning 2, 06 checkpoint B), modul 14 (08 sammanfattning, 09 checkpoint C), modul 18 (08 sammanfattning, 09 checkpoint D), modul 20 (08 sammanfattning, 09 checkpoint D). Pagerkedja: föregående sida -> quiz.html -> sammanfattning -> checkpoint/inlämning -> blocköversikt. Pagenav-etiketter, eyebrow SIDA N AV M, cur-markering, externa länkar (index.html, block-*/index.html) och "sida N i Modul"-texter uppdaterade. Länkkontroll clean.
2026-12-13: Pushade Webbsida/ till GitHub-repot agatefilm/Digitala-verktyg (branch main) sa att innehallet ligger i repo-roten och index.html blir startsida vid GitHub Pages. 292 textfiler i 5 commits ("Webbsida del N/5"). Tog bort allt tidigare innehall (Mallar/, Orginaldata/, Grundmaterial/, Webbsida/) fran repot. Binara filer (59 st: docx/pdf/xlsx/zip/png/jpg) kunde inte pushas via connectorn (endast textinnehall) - pusha dem lokalt med git om de ska med.
2026-12-14: Quiz-status fix enligt mall (01-startsida/02-blocksida): quiz.js sparar nu alltid resultatet med ok-flagga (alla ratt = godkand); main.js räknar bara godkanda quiz som "klara" i chipp och blocksektioner, och markerar rader med modrow/quizlink done (Quiz ✓) eller fel (Quiz ✗); blockoversikter (block-a..d, repetition) far ocksa klar/fel-klass pa korten. node --check OK pa main.js och quiz.js.
2026-12-14: Responsiv mobilvy i css/style.css (@media max-width:700px): .site-top döljs helt i mobiläge, samt mindre padding/marginaler och enkelkolumn för pagewrap, grid-kort, modrow, blocksec, notebox, qcard, quizhero, pager, ctas, details, kblock; tabeller min-width 480px. CSS-balans kollad (338/338).
2026-12-14: Mobil-audit klar. Alla 256 html har viewport-meta; verktygsfiler i files/ använder flex-wrap/overflow:hidden och är OK. I @media 700px lades till: overflow-x:hidden + overflow-wrap mot horisontell scroll, kompaktare pagenav/crumbs, agentdl tvingas smalare (!important mot inline min-width), input/select/textarea 16px mot iOS-zoom, mindre sidfot. CSS-balans 345/345.
2026-12-14: Progressionkod pa startsidan (klientsidan, localStorage a323tg:v2): ny js/progress-code.js med encode/decode (21 tillstand 0/1/2 som bas-3-tal < 3^21, kodas som 36 bitar base64url = 6 tecken; exempel AAAAAA/AAAAAB/AAAAtk/JvfFKy), tester i tests/progress-code.test.js (alla godkanda, node). js/main.js: textruta + Kopiera-knapp i header-chippen pa startsidan (visar aktuell kod, Enter/change applicerar inskriven kod, ogiltig kod markeras röd), #KOD i URL lases och appliceras pa startsidan, indexExtras/blockExtras görs idempotenta. index.html: body.start + script progress-code.js. css/style.css: codebox-stilar samt body.start-regler i mobil (header syns pa startsidan i mobil), braces 366/366. node --check OK. Pushas till GitHub.
2026-12-14: Mobil vy pa startsidan (body.start): i headern syns nu ENBART kodrutan (codeinput); varumarke, "Moduler klara", progressbar, Fortsatt-knapp (chipmain) och Kopiera-knappen dols i @media 700px. js/main.js: chipinnehall wrappas i span.chipmain. css braces 366/366. node --check OK. Pushas till GitHub.
2026-12-14: BASE-fix: scriptSrc klipps pa ? och # innan BASE beräknas (cache-bust ?v= pa js/main.js gjorde annars att BASE blev js/ och kodrutan försvann). Fixad i js/main.js och js/kurskarta.js (Webbsida + Mallar). index.html har nu ?v=20261215 pa css/js. node --check OK. Pushas till GitHub.
2026-12-14: Header: kodrutan centrerad i mobilvyn (body.start, justify-content:center) och nytt mellanlage @media max-width:1000px som komprimerar headern tidigare (mindre brand/chip/kodruta). Cache-bust bumpad till ?v=20261216 i index.html. CSS-balans OK. Pushas till GitHub.
2026-12-14  pagenav sorterad i modul 5, 10, 14, 18, 20 (sida 8 fore 9, sida 5 fore 6 i toppnavigationen)
2026-12-14  KronoX-länken lästes från fel sökväg i config (config.kronox istället för config.kurs.kronox) i main.js, nu fixat. Alla fetch av config.json/modules.json cache-bustas nu med ?v=20261217 och cache:no-cache (main.js, kurskarta.js, settings.html, canvas_lankar.html). Alla html-sidor har fått ?v=20261217 på css/js-referenser.
2026-12-14  Nya canvas-nycklar checkpoints/inlamningar (oversiktssidor i Canvas) i config.json; startsidans knappar data-canvas=checkpoints/inlamningar; fält i settings och rader i canvas_lankar. VER bumpad till 20261218 (alla fetches + alla html ?v=).
2026-12-14  Quiz-CTA visas inte langre pa checkpoint/inlamningssidor (09_checkpoint_*/06_checkpoint_b); bara pa sammanfattningssidan. VER bumpad till 20261219.
2026-12-14  Tom panel pa checkpoint-sidorna (modul 5/10/14) ifylld med rubrik "Inlamning 1/2/3" + intro pekande pa Canvas-knappen langst ner.

2026-12-14: Agentknappar enligt mall: "Visa <namn> i webbläsaren" (öppnas i ny flik) + "Ladda ner <namn> (HTML-fil)" för A323TG_*.html; övriga filer från files/ får download-attribut. VER=20261220, ?v=20261220 i alla html.

2026-12-14: Modulstartsidor: metaraden (tid, DigComp, kursmål, inlämning) flyttas upp i hero:n som badges (pills) under lead-texten, enligt mall. initHeroBadges() i main.js. VER=20261221, ?v=20261221 i alla html.

2026-12-14: Interaktiva ovningar (files/.../M*.html) baddas in direkt pa modulsidorna via initEmbeddedOvingar() i main.js (fetch + DOMParser, CSS scope:ad till .ovning, inline-script kor i sidkontext). Lanken "Oppna ... (interaktiv HTML-fil)" ersätts av ovningen; fallback-lank finns kvar. VER=20261222, ?v=20261222 i alla html, .ovning-regel i style.css.

2026-12-14: Agentknappar: text-indent kompenserar letter-spacing (centrerad text i .btn.full) och .agentdl far margin-top:10px (luft mellan Visa/Ladda ner). VER=20261223, ?v=20261223 i alla html.

2026-12-14: Agentknappar i .btnstack (flex-kolumn, gap 10px, lika bredd, samma border) sa Visa/Ladda ner ligger kant i kant. VER=20261224, ?v=20261224 i alla html.

2026-12-14: Tog bort gamla .agentdl-regler (margin-left:8px och mobil-padding) som gjorde Ladda ner-knappen skev. VER=20261225, ?v=20261225 i alla html.

2026-12-14: HB Play: hela <iframe>-inbaddningskoden kan klistras in i settings (src plockas ut automatiskt, &amp; dekodas); samma utvinning i initVideo. config.json modul-1 fick fungerande widgetId 0_u4mwq952 och rak & i url; titelstatt. VER=20261226, ?v=20261226 i alla html.

2026-12-14: Video: iframe fyller hela video-slot med rundade kanter (ingen mörk ruta runt); placeholder behaller mörk bakgrund. Samma CSS i Mallar/mall.css och iframe-src-utvinning i Mallar settings+main.js. VER=20261227, ?v=20261227 i alla html.

2026-12-14: Settings HB Play: en stor textarea per modul; src OCH title plockas ut automatiskt (extractEmbed/extractEmbedTitle), samma i Mallar. VER=20261228, ?v=20261228 i alla html.
2026-12-14: Interaktiva ovningar inbakade direkt pa modulsidorna (build-time, scopead CSS under .ovning + reset sa sajten rubrikstil inte lacker in); ursprungliga M*.html borttagna fran files/ och repo (agentfiler A323TG_* kvar). Ingen js/css-andring, ingen VER-bump.

2026-12-14: Rättningsrunda efter granskning (backup i ../_Backup/Webbsida_2026-12-14_fore_rattning).
- Trasig HTML: Referenslabbet (M12) hade sidmallen inklistrad i sin JS, 19 föreläsningssidor hade "/div>"-text, fyra övningar hade trasiga emojis. Rubrikhopp och saknade p-taggar rättade. "cirka cirka" bort.
- config.json: nya nycklar `kurs.uppdaterad` (visas i sidfoten via data-kurs="uppdaterad"), `progression` (quiz_godkand_procent, checkpoint_procent, tidigare_nyckel), `canvas_etiketter` och `canvas_villkor` (styr settings.html och canvas_lankar.html). Canvas-URL:er oförändrade.
- data/modules.json: `farg` per block, `fragor` per modul (0 = inget quiz), `fragor_etikett` (t.ex. "påståenden").
- JS: antal moduler, frågor, godkäntgräns och progressionsnyckel läses från config/modules. Nyckeln är "kurs:<sökväg>:v2" så varje sajt får egen lagring; gamla a323tg:v2 migreras en gång. Globaler heter KURS_CONFIG, KURS_MODULES, KURS_QUIZ, KURS_PROGRESS. Kurskartan räknar bara godkända quiz. Quizets återkoppling syns nu (klassen .show saknades).
- quiz.html: `data-next` och `data-next-label` styr knappen efter godkänt quiz (nästa modul, eller nästa sida i checkpointmoduler).
- Agentfiler: tillbakalänk till kursen.
- Efter ändring i config.json, modules.json eller quiz-N.json: kör `node verktyg/bygg-data.js` så att data/*.js (fallback för file://) byggs om.
- VER=20261229.

2026-12-14: Tillägg efter förslag. Ny sida M20 03b_upphovsratt_och_licenser.html (sida 4 av 10; övriga M20-sidor omnumrerade i pagenav/eyebrow, filnamnen oförändrade). Ny begrepp.html (100 begrepp, sök + filter per modul, #mN), länkad från startsidan (Om kursen), M21 sida 2 och alla sammanfattningssidor (M10: sida 5). Ny js/interaktiv.js med självskattning (M1 sida 4 sparar "start", M21 sida 2 jämför) och studieplanerare (M18 sida 5, .ics-export). CSS tillagd i style.css. VER=20261230.
2026-12-14: Quiz: hero-h1 far inte langre .pagewrap h1 bruna kantlinje (rad 184 i css/style.css nu .pagewrap .quizhero h1 med ho gre specificitet + border-bottom:0); textlankarna Tillbaka till Modul/Till startsidan borttagna fran alla 21 quiz-sidor. Samma CSS-fix i Mallar/css/style.css (VER 20261230 dar). VER=20261231 i Webbsida.
