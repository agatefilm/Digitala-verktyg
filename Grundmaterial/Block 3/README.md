# A323TG Digitala verktyg · Block 3 (Block C, Modul 11–14)

Producerat 2026-12-08. Komplett modulmaterial för Block C: Data, analys och visualisering. Samma format och mappstruktur som Block 1.1 och Block 2.

## Innehåll

| Modul | Canvas | Föreläsning (PPT + talmanus) | Övning | AI-agent | Quiz | Stödfiler |
|---|---|---|---|---|---|---|
| 11 Data som strukturerad information | 8 sidor | 12 bilder | M11_Datadetektiven.html | ingen | 6 frågor | Energidata med 12 fel, facit, checklista för datakvalitet |
| 12 Formler och cellreferenser | 8 sidor | 12 bilder | M12_Referenslabbet.html | Excelhandledaren | 6 frågor | Övningsfil i 5 steg + facit, formelöversikt, ledtrappa (AI-fritt alternativ) |
| 13 Bearbeta och analysera data | 9 sidor | 11 bilder | M13_Formelfelsokaren.html | ingen | 6 frågor | Kvartalsdata 540 rader + facit, felsökningschecklista |
| 14 Visualisering och tolkning | 9 sidor | 12 bilder | M14_Diagramdoktorn.html | ingen | 6 frågor + **Checkpoint C, 50 frågor** | Diagramövning, exempel på observation och övertolkning |

Dessutom: `Inlamning_3/` med **utkast** till uppgiftstext (`Inlamning_3.html`), datasetet `ByggnadB_Driftdata_2026H1` (xlsx + csv, 1 450 rader, åtta rum, januari–juni) och en **lärarnotering** med de 12 avsiktliga avvikelserna och stöd för AI-granskningen.

Varje modulmapp har `00_LAS_MIG.txt` med DigComp 3.0-koppling, kursmål, sidordning, tid och redaktörsnoteringar.

```
Modul_N_.../
  00_LAS_MIG.txt
  Canvas/        HTML att klistra in via HTML-vyn i Canvas (inline CSS, ingen JS)
  Forelasning/   MN_Forelasning_*.pptx (HB-mallen, talmanus i anteckningar) + MN_Talmanus_ElevenLabs_v4.md
  Ovningar/      Fristående interaktiva HTML-filer (laddas upp under Filer och länkas)
  Agent/         (M12) agentfil byggd från A323TG_AI-agent_mall_HB.html
  Quiz/          Excel (blad Frågor, Instruktion, Kontroll) + QTI-zip för import
  Stodfiler/     Övningsfiler, facit, checklistor (xlsx, docx + pdf)
```

## Så används filerna

- **Canvas-sidor:** klistra in HTML i Canvas HTML-redigerare. Ersätt `[LÄNK …]`, `[PDF-LÄNK]`, `[TALMANUS-LÄNK]`, `[QUIZLÄNK]`, `[LÄNK TILL CHECKPOINT C]` och `[TID OCH PLATS]` (M12 sida 01).
- **Övningar och agent:** ladda upp under Filer och länka. Övningarna sparar och skickar inget. Excelhandledaren öppnas i Copilot (HB-konto) genom att bifoga HTML-filen.
- **Quiz:** importera QTI-zip och kontrollera frågorna efter import.
- **Checkpoint C:** importera `Modul_14_Visualisering_och_tolkning/Quiz/Checkpoint_C_QTI.zip`. Frågegruppen väljer 15 av 50. Sätt 70 % som krav och lås Inlämning 3 bakom det.
- **Facit** (M11, M12, M13) och exempelsamlingen (M14) läggs i modulposter som låses upp efter "markera som klar" på aktivitetssidan.
- **Lärarnoteringen** i Inlamning_3 ska inte publiceras för studenter.

## Antaganden (granska gärna)

1. **Block 3 = Block C** (Modul 11–14) enligt kursdesign v3.1.
2. **Kursmål** följer kursplanens numrering: 1.2 datahantering, 2.4 kalkylprogram, 2.6 AI, 3.1 värdera. Inlämning 3 examinerar **2.4 och 2.6** enligt kursplanen (designens tabell säger 2.3 och 2.5, med äldre numrering).
3. **DigComp 3.0 är primärt.** Designen anger DigComp 2.2-koder. I 3.0 ligger kalkylprogram och formler under 1.3 (CS1.3.11), så modulerna är mappade om: M11 1.3, 1.2, 5.1 · M12 1.3, 3.4, 5.1 · M13 1.3, 3.4, 5.1 · M14 3.2, 1.2, 3.1.
4. **Gemensamt case:** Byggnad B, nu med givardata per rum och dygn. Samma generator ger M11, M13 och Inlämning 3, så siffrorna hänger ihop. B214-värdena 12–25 januari bygger på mätdatan i Modul 2. All data är fiktiv.
5. **Omfång:** designen anger 20–30 minuter per modul. Modulerna är utbyggda till 60–85 minuter, som Block A och B.
6. **Quiz:** designen anger 3 (M11) och 5 (M12–14) frågor. Alla har 6.
7. **Checkpoint C: 15 av 50, 70 %**, som Checkpoint A och B. Designen anger 15 av minst 25.
8. **Agent bara i M12** (designen anger HTML-agent och ledtrappa där). Övriga moduler har interaktiva övningar.
9. **Inlämning 3:** bladstruktur, AI-regeln och det fiktiva AI-förslaget är förslag.

## Kvalitetskontroll

- Alla fyra PPT renderade och granskade visuellt (titel på slideLayout3, ljusa bilder på slideLayout18, mörka på slideLayout10). Varje fil cirka 12,7 MB.
- Interaktiva övningar testade i headless Chrome med simulerade klick: inga konsolfel, all återkoppling visas.
- Formler i övnings- och facitfiler omräknade i LibreOffice utan felvärden. Facitvärden kontrollerade mot data.
- Quiz: rätt svar fördelat på A–D. Rätt svar är ensamt längst i 1 av 6 per modulquiz och i 11 av 50 i Checkpoint C.
- Svenska funktionsnamn (SUMMA, MEDEL, ANTAL, ANTALV, ANTAL.OMF, SUMMA.OMF, MEDEL.OMF, AVRUNDA m.fl.) kontrollerade.
- DigComp 3.0-koder kontrollerade mot ramverkets PDF.

## Kända begränsningar

- **Svenska felvärden och menyval** (#DIVISION/0!, #VÄRDEFEL!, #NAMN?, #REFERENS!, "Från text/CSV") är inte kontrollerade i HB:s aktuella Excel-version. Engelska namn står inom parentes.
- **F4** för att växla referenstyp gäller Windows. På Mac kan kortkommandot skilja sig.
- **Excelhandledaren** innehåller inget facit, men källkoden är läsbar.
- **Diagram:** egna figurer med fiktiva data (Wikimedia Commons gick inte att nå).

## Att göra före publicering

- Lägg in HB Play-inspelningar på föreläsningssidorna (sida 06 i M11, M12, M14, sida 07 i M13).
- Byt alla platshållare efter uppladdning.
- Testa Excelhandledaren i Copilot med testfallen i M12:s 00_LAS_MIG.txt.
- Granska och färdigställ `Inlamning_3/Inlamning_3.html`.
