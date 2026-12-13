# A323TG Digitala verktyg · Block 1 (Block A, Modul 1–5)

Producerat 2026-12-08. Komplett modulmaterial för Block A: Informationshantering och digitalt samarbete.

## Innehåll

| Modul | Canvas | Föreläsning (PPT + talmanus) | Övning | Quiz | Stödfiler |
|---|---|---|---|---|---|
| 1 Din digitala ingenjörsvardag | 10 befintliga sidor, **oförändrade** | 12 bilder | (befintlig aktivitet) | 6 frågor | – |
| 2 Filer, format och metadata | 9 sidor | 15 bilder | M2_Formatlabbet.html | 6 frågor | Exempelpaket Byggnad B (zip) |
| 3 Strukturera information | 8 sidor | 13 bilder | M3_Filnamnsverkstaden.html + agenten Projektledaren | 6 frågor | Kaosmappen (zip), checklista docx/pdf |
| 4 Molnlagring och säker åtkomst | 8 sidor | 12 bilder | M4_Molnkollen.html | 6 frågor | Steglista OneDrive docx/pdf |
| 5 Digitalt samarbete och överlämning | 9 sidor | 13 bilder | M5_Samarbetsdesignern.html | 6 frågor + **Checkpoint A, 50 frågor** | – |

Varje modulmapp har `00_LAS_MIG.txt` med DigComp 3.0-koppling, kursmål, sidordning, tid och redaktörsnoteringar.

```
Modul_N_.../
  00_LAS_MIG.txt
  Canvas/        HTML att klistra in via HTML-vyn i Canvas (inline CSS, ingen JS)
  Forelasning/   MN_Forelasning_*.pptx (HB-mallen, talmanus i anteckningar) + MN_Talmanus_ElevenLabs_v4.md
  Ovningar/      Fristående interaktiva HTML-filer (laddas upp under Filer och länkas)
  Quiz/          Excel (blad Frågor, Instruktion, Kontroll) + QTI-zip för import
  Stodfiler/     Exempelfiler och checklistor
  Agent/         (Modul 3) A323TG_M03_Projektledaren.html, oförändrad
```

## Så används filerna

- **Canvas-sidor:** öppna HTML-filen, kopiera allt, klistra in i Canvas HTML-redigerare. Ersätt platshållare `[LÄNK …]` med riktiga länkar.
- **Interaktiva övningar:** Canvas tar bort JavaScript i sidor. Ladda därför upp HTML-filen under Filer och länka till den (öppnas i ny flik). Övningarna sparar och skickar inget.
- **Quiz:** Inställningar → Importera kursinnehåll → *QTI .zip-fil*. Kontrollera frågorna efter import.
- **Checkpoint A:** importera `Modul_5_.../Quiz/Checkpoint_A_QTI.zip`. Den innehåller en frågegrupp där 15 av 50 väljs. Sätt 70 % (10,5 av 15) som modulkrav och lås Inlämning 1 bakom kravet. Kontrollera urvalsantalet efter import.
- **Talmanus:** en sektion per bild, med ljudtaggar för ElevenLabs v4/v3 i hakparentes, t.ex. `[curious]`, `[short pause]`, `[thoughtful]`. Pauser och betoning görs med taggar och ellips. SSML `<break>` stöds inte i v3/v4. Taggarna är borttagna i PPT-anteckningarna.

## Antaganden (granska gärna)

1. **Block 1 = Block A** (Modul 1–5) enligt kursdesign v3.1.
2. **Kursmål** följer kursplanens numrering (1.1–3.2), inte designens.
3. **DigComp 3.0 är primärt.** 2.2 nämns bara som svensk läsresurs.
4. **Studenttid 60–85 min per modul** enligt projektinstruktionen. Kursdesignen anger 20–30 min per modul. Tiderna i LAS_MIG kan behöva kortas.
5. **Checkpoint A: 15 av 50 frågor, 70 %, obegränsade försök.** Designen anger 12 av minst 20.
6. **Inga nya examinerande moment.** Övningar, quiz och checkpoint är träning.
7. **Agenten Projektledaren** används oförändrad i Modul 3. Inga nya agenter skapades; interaktivitet ligger i fristående HTML-övningar.
8. **Bilder:** Wikimedia Commons gick inte att nå från arbetsmiljön. Illustrationer är egna HTML/CSS-figurer och diagram. PPT-mallens fotografier är nedskalade (max 2560 px, JPEG 85) för att filerna ska bli ~13 MB i stället för 30 MB.
9. **Genomgående case:** energiutredningen av Byggnad B (M2–M5), korrosionslabbet (M3, så att agentens lösning inte avslöjas) och solcellsutredningen (M5). Alla personer och data är fiktiva.

## Kvalitetskontroll

- Alla fem PPT validerade mot mallen (PASSED) och granskade visuellt efter rendering.
- Interaktiva övningar testade i headless Chrome (JS körs, inga fel).
- Quiz: rätt svar fördelat jämnt på A–D. Rätt svar är längst i 0–2 av 6 per modulquiz och i 12 av 50 i Checkpoint A (nära slumpnivån 25 %). Några rätta svar är medvetet längst och några kortast, så att längden inte blir en ledtråd åt något håll. Se bladet Kontroll i varje Excel.
- Faktauppgifter kontrollerade 2026-12-07: OneDrive-papperskorg 93 dagar för arbets-/skolkonton (om admin inte ändrat), återställning av OneDrive upp till 30 dagar (Microsofts support); ElevenLabs ljudtaggar (ElevenLabs dokumentation).

## Kända problem i befintligt material (ej ändrat)

- **Modul 1, sida 07:** ingressen säger "DigComp 2.2", texten säger 3.0. PDF-knappen har `role="link"` i stället för ett riktigt `<a>`.
- **Modul 1, sida 01:** nämner "Digital coach" som inte finns i sidlistan.
- **Agenten Projektledaren:** `completionSignal` i agent-config innehåller rester av HTML-klasser från en redigerare, och avslutningsfraserna skiljer sig ("Uppgiften slutförd" kontra "Övningen är klar."). Fungerar troligen ändå men bör rensas.

## Att göra före publicering

- Lägg in HB Play-inspelningar och PDF-länkar på föreläsningssidorna.
- Kontrollera OneDrive-funktionernas namn mot HB:s aktuella svenska gränssnitt och om länktypen "Alla" är avstängd.
- Lägg in skärmbilder från HB:s miljö på Modul 4 sida 07.
