# Block 4: Block D, Block E, repetition och tentamen

A323TG Digitala verktyg · producerat 2026-12-08 · DigComp 3.0 · kursmål enligt kursplanen (A323TG, gäller från HT 2027)

## Innehåll

| Mapp | Innehåll |
|---|---|
| Modul_15 till Modul_18 | Block D: AI, språkmodeller, säkert AI-arbetsflöde, AI för lärande. Checkpoint D i Modul_18/Quiz |
| Modul_19 och Modul_20 | Block E: informationssäkerhet och phishing, etik och hållbarhet. Checkpoint E i Modul_20/Quiz |
| Modul_21 | Repetition: karta, missuppfattningar, övningstenta (200 frågor), AI-examinator, tentamensinformation |
| Tentamen_Inspera | Frågebank för Inspera (134 frågor), QTI 2.1, Excel, bedömningsmallar, hotspotbilder, matris, försättsblad |

Varje modul har 00_LAS_MIG.txt med sidor, tider, DigComp, kursmål och redaktörsnoteringar.
Per modul: Canvas/ (HB-mall v3, endast inline CSS), Forelasning/ (pptx med talmanus i anteckningar + ElevenLabs v4-manus), Ovningar/, Agent/, Quiz/ (xlsx + QTI 1.2), Stodfiler/ (docx + pdf).

## Beslut (godkända 2026-12-08)

- Block D = M15–18, Block E = M19–20, repetitionsmodul M21. 60–85 minuter per modul.
- Checkpoint D och E: 50 frågor, 15 slumpas, 70 %, obegränsade försök (kursdesignen anger 12 av minst 20).
- Agenter: LLM inifrån (M16), Studieteknikscoachen (M18), Incidenten (M19), Etikrådet (M20), AI-examinator (M21, frivillig, inget betyg). Alla har ett alternativ utan AI.
- Övningstenta: 200 nya flervalsfrågor, fem frågegrupper per DigComp-område (40/30/40/50/40), 8/6/8/10/8 slumpas per försök.
- Inspera: designens fyra delar, där Del 1 är delad i flerval, klicka i bild och fyll i ord så att varje del har en frågetyp och samma poäng.

## Tentamen i Inspera (förslag, 50 poäng)

| Del | Frågetyp | Antal | Poäng | Banken |
|---|---|---|---|---|
| 1a | Flerval | 14 | 14 × 1 | 60 |
| 1b | Klicka i bild | 3 | 3 × 1 | 12 |
| 1c | Fyll i ord | 3 | 3 × 1 | 20 |
| 2 | Kort förklaring | 4 | 4 × 2 | 16 |
| 3 | Tillämpat kortsvar | 4 | 4 × 3 | 16 |
| 4 | Diskussion | 2 | 2 × 5 | 10 |

Förslag till betygsgränser: 3 = minst 25 p och minst 12/20 i Del 1. 4 = minst 34 p, minst 8/12 i Del 3 och minst 3/10 i Del 4. 5 = minst 42 p och minst 7/10 i Del 4. Inga minuspoäng. Se Dokument/Tentamensmatris_och_betygsgranser.

### Importvägar

1. **QTI 2.1 (QTI_2.1/)**: en zip per del. Inspera dokumenterar import av QTI 2.1/2.2 och att bara svarsmallen match_correct fungerar direkt, att textinmatning rättas automatiskt och att långsvar rättas manuellt. Flerval och fyll i ord använder match_correct. Långsvaren har maxpoäng och rättarinformation (rubricBlock för rättare) i varje fråga.
2. **Excel till QTI (Excel_till_QTI/)**: Insperas konverteringstjänst. Den måste aktiveras via Insperas Service Desk, tar inte med poäng och skapar alltid en frågesamling som heter Test from Excel. Flikens namn är questions. Radlayouten (en rad per fråga, par av OptionText och IsCorrect) är tolkad från Insperas och Coventrys beskrivningar: jämför med Insperas egen mall innan import.
3. **Klicka i bild (Del 1b)**: hotspotimport beskrivs inte av Inspera. Zip-filen innehåller hotspotInteraction med bilder, men bygg frågorna manuellt om importen inte fungerar. Bilder och koordinater: Bilder_hotspot/ och Dokument/Hotspot_byggspecifikation.

Efter import: sätt poäng per del (1/1/1/2/3/5), lägg frågorna i en mapp per del och kontrollera att alternativen blandas. Fyll i ord: importen tar säkert bara huvudsvaret. Övriga godtagna stavningar står i matrisen och behöver eventuellt läggas in manuellt.

## Kontroller som gjorts

- Övningar och agenter öppnade i Chrome (Playwright) utan konsolfel. Agenternas maskinläsbara konfiguration är giltig JSON.
- Alla QTI-filer är välformad XML. Schemavalidering mot IMS-schemat gick inte att göra (schemat kunde inte hämtas).
- Rätt svar fördelat jämnt på A–D. Rätt svar ensamt längst: Checkpoint D 14/50, Checkpoint E 14/50, övningstentan 32/200, Inspera-flerval 13/60. Ensamt kortast: 7/50, 17/50, 19/200, 11/60.
- Inga talstreck i texterna. Föreläsningarna renderade och granskade bild för bild.

## Inte verifierat

- **Import i HB:s Inspera** av QTI 2.1-paketen, och särskilt hotspot. Gör en provimport av en del först.
- **Excel-layouten** för Insperas konverteringstjänst (se ovan).
- **Canvas-import** av övningstentan med fem frågegrupper i ett test. Checkpointerna använder samma metod som Block 1–3.
- **HB:s kontaktväg till IT-support** ([KONTAKT IT-SUPPORT] i M19) och HB:s tentamensregler (länk i M21).
- Tentamensdatum, tid, lokal och hjälpmedel: platshållare. Antagande: digital salstentamen utan hjälpmedel.
- Svenska knapp- och menynamn i Microsoft 365 är inte kontrollerade i HB:s miljö.

## Generatorer

Python-generatorerna ligger i _generatorer_block4/ i projektets filer (körs från en arbetsmapp med hb.py OUT=…/Block_4).
