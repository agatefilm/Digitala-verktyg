# A323TG Digitala verktyg · Block 2 (Block B, Modul 6–10)

Producerat 2026-12-08. Komplett modulmaterial för Block B: Skapa, värdera och kommunicera digitalt innehåll. Samma format och mappstruktur som Block 1.1.

## Innehåll

| Modul | Canvas | Föreläsning (PPT + talmanus) | Övning | AI-agent | Quiz | Stödfiler |
|---|---|---|---|---|---|---|
| 6 Strukturerade dokument | 8 sidor | 13 bilder | M6_Rubrikkollen.html | ingen | 6 frågor | Övningsfil rum 214 (manuell formatering), facit, checklista |
| 7 Bilder, tabeller och tillgänglighet | 8 sidor | 13 bilder | M7_Tillganglighetslabbet.html | ingen | 6 frågor | Övningsfil med 7 tillgänglighetsfel, facit, diagram, checklista för dokumentkvalitet |
| 8 Informationssökning | 8 sidor | 12 bilder | M8_Sokstrangsbyggaren.html | Sökcoachen | 6 frågor | Arbetsblad sökstrategi (AI-fritt alternativ) |
| 9 Källkritik och verifiering | 8 sidor | 11 bilder | M9_Kallsorteraren.html | Den opålitliga experten, 3 varianter | 6 frågor | Verifieringslogg, AI-fritt verifieringscase, **lärarfacit** |
| 10 Referenser och akademisk transparens | 6 sidor | 11 bilder | M10_Referensrattaren.html | ingen (enligt designen) | 6 frågor + **Checkpoint B, 50 frågor** | Exempel-PM med källor, figur och AI-deklaration |

Dessutom: `Inlamning_2/Inlamning_2.html`, **utkast** till uppgiftstext i samma stil som Inlämning 1.

Varje modulmapp har `00_LAS_MIG.txt` med DigComp 3.0-koppling, kursmål, sidordning, tid och redaktörsnoteringar.

```
Modul_N_.../
  00_LAS_MIG.txt
  Canvas/        HTML att klistra in via HTML-vyn i Canvas (inline CSS, ingen JS)
  Forelasning/   MN_Forelasning_*.pptx (HB-mallen, talmanus i anteckningar) + MN_Talmanus_ElevenLabs_v4.md
  Ovningar/      Fristående interaktiva HTML-filer (laddas upp under Filer och länkas)
  Agent/         (M8, M9) agentfiler byggda från A323TG_AI-agent_mall_HB.html
  Quiz/          Excel (blad Frågor, Instruktion, Kontroll) + QTI-zip för import
  Stodfiler/     Övningsfiler, facit, checklistor och arbetsblad (docx + pdf)
```

## Så används filerna

- **Canvas-sidor:** kopiera HTML-filen och klistra in i Canvas HTML-redigerare. Ersätt platshållare `[LÄNK …]` och `[QUIZLÄNK]`.
- **Övningar och agenter:** ladda upp under Filer och länka. Övningarna sparar och skickar inget. Agenterna öppnas av studenten i Copilot (HB-konto) genom att bifoga HTML-filen.
- **Quiz:** importera QTI-zip och kontrollera frågorna efter import.
- **Checkpoint B:** importera `Modul_10_Referenser/Quiz/Checkpoint_B_QTI.zip`. Frågegruppen väljer 15 av 50. Sätt 70 % som modulkrav och lås Inlämning 2 bakom kravet. Kontrollera urvalsantalet efter import.
- **Lärarfacit M9** (`M9_Lararfacit_Den_opalitliga_experten`) ska inte publiceras för studenter före aktiviteten.

## Antaganden (granska gärna)

1. **Block 2 = Block B** (Modul 6–10) enligt kursdesign v3.1.
2. **Kursmål** följer kursplanens numrering: 2.3 dokument, 2.5 söka och referera, 1.4 källkritik, 2.6 AI. Inlämning 2 examinerar 2.3 och 2.5 enligt kursplanen.
3. **DigComp 3.0 är primärt** (t.ex. CS1.1.08, CS1.2.10, CS1.2.13).
4. **Gemensamt case:** Byggnad B, delrapport rum 214, med fiktiva data från Modul 2-paketet. Genomgående i M6, M7 och M10.
5. **Agentnamn:** designens "Research assistant" heter **Sökcoachen** för att inte förväxlas med bibliotekets Primo Research Assistant.
6. **Den opålitliga experten** har tre lågriskämnen (solceller, värmepump, PLA). Varje variant har sakfel, en övergeneralisering, en påhittad referens, retorik och två korrekta påståenden. Alla fel finns i lärarfacit.
7. **Checkpoint B: 15 av 50, 70 %**, som Checkpoint A. Designen anger 15 av minst 25.
8. **Modul 10 är kortare** (6 sidor) eftersom designen anger 30 minuter och ingen agent.
9. **AI i Inlämning 2:** rutan "I den här kursen" (M10 sida 04) och AI-regeln i Inlämning 2 är förslag.

## Kvalitetskontroll

- Alla fem PPT renderade och granskade visuellt (titel på slideLayout3, ljusa innehållsbilder på slideLayout18, mörka på slideLayout10).
- Interaktiva övningar testade i headless Chrome med simulerade klick: inga konsolfel, återkoppling visas.
- Quiz: rätt svar fördelat på A–D. Rätt svar är längst i 0–2 av 6 per modulquiz och i 10 av 50 i Checkpoint B.
- Faktauppgifter kontrollerade 2026-12-08: HB:s Guide till Harvardsystemet v10.2 (2026-05-13), HB:s AI-riktlinjer, bibliotekets sidor om söktjänster och AI-söktjänster, WCAG 2.2 kontrastkrav, typisk verkningsgrad för kommersiella kiselmoduler (cirka 20–23 %), PLA:s glasomvandling (cirka 55–65 °C).

## Kända begränsningar

- **Svenska knappnamn i Word** (Formatmallar, Navigeringsfönster, Infoga beskrivning, Kontrollera tillgänglighet, Hantera källor, Infoga citat, Litteraturförteckning) är inte kontrollerade i HB:s aktuella Word-version.
- **Facit i agentfiler:** agentens dolda instruktion (M9) innehåller facit och kan läsas i källkoden.
- **HB:s källkritiska stöd:** ingen separat sida om källkritik hittades på hb.se. M9 länkar till bibliotekets guide om vetenskapliga artiklar.
- **Google Scholar och Primo** (operatorer, trunkering) bör stämmas av med biblioteket.
- Wikimedia Commons gick inte att nå; figurer är egna.

## Att göra före publicering

- Lägg in HB Play-inspelningar på föreläsningssidorna (sida 06 i M6–M9, sida 03 i M10).
- Byt alla `[LÄNK …]`-platshållare efter uppladdning av övningar, agenter och stödfiler.
- Testa agenterna i Copilot med de testfall som står i respektive 00_LAS_MIG.txt.
- Granska och färdigställ `Inlamning_2/Inlamning_2.html`.
- Låt gärna biblioteket granska M8 och M10.
