# Platsvärdet – KONCEPT (2026-12-06)

**En sak:** positionssystemet för hela tal och tal i decimalform. En talmaskin med
hundrablock (100), tiostavar (10), ettor (1) och tiondelsremsor (0,1).

- **Målgrupp:** matte åk 4–6 (katalogkategorier Matte / 3–6 / Spel / Alla enheter).
- **Kärnmekanik (touch först):** Nivå 1 *Bygg talet* – maskinen visar ett tal (t.ex. 407),
  barnet trycker +/− på varje kolumn tills blocken stämmer, sedan KLAR. Nivå 2 *Läs maskinen* –
  maskinen visar block, barnet väljer bland tre talskort (209 / 29 / 290 – nollfällorna).
  Nivå 3 *Decimaler* – bygga X,Y med ettor och tiondelsremsor (2,5).
- **Varför:** nollfällan (407 ≠ 47 ≠ 470) är den vanligaste platsvärdetabuggen; att
  *bygga* talet i block ger konkret handling i stället för ännu ett flervalsquiz.
- **Session:** 15 uppgifter (5 per nivå), ca 5 minuter. Belöning: 15 stjärnor
  (stjärna bara vid rätt på första försöket), slutskärm att visa hemma.
- **Lgr22 (ordagrant, MA.4-6.1.2):** "Positionssystemet och hur det används för att beskriva
  hela tal och tal i decimalform." – Punkten är olänkad i katalogen (0 av ~200 rader,
  adminytan 2026-12-06) och Matte 3–6 är tunnast av alla ämne×åldersceller (6 rader).
- **iPad:** maskinen ritad i CSS/DOM (inga bildfiler), stora +/− 64 px, KLAR 64 px,
  talskort ≥ 64 px, allting på en skärm i alla fyra storlekar.
- **Röst:** alla 50 repliker som mp3 (omni, attribution), 0 talsyntes. Fråga står alltid
  också som text (dämpade iPads). Inget tidspress, fel kostar inget.
- **Kotten:** glad/tanker/nyfiken/hejar/firar – samma SVG som hela familjen.

## Testplan (mätbara krav)
1. `node verify.cjs` – 0 fel: struktur (3 nivåer/15 uppgifter), tal=block i varje bygguppgift,
   talOrd(n) stämmer mot de handskrivna replikerna, nollfällor finns (tio=0 eller ett=0 i ≥3
   bygguppgifter, mellan-nolla i ≥2 läsuppgifter), exakt ett rätt kort, rösttäckning 50/50,
   0 talsyntes i koden, ordagrant Lgr22-citat i index.html.
2. Browser 1024×768 / 768×1024 / 390×844 / 1440×900: scrollHeight−innerHeight = 0 och
   scrollWidth−innerWidth = 0 på start och i spel.
3. Hela rundan spelad med äkta touch (`Input.dispatchTouchEvent`/pointerdown+up) på driftsatt
   URL: alla 15 uppgifter rätt + felvägen prövad (1 fel → vänlig uppmaning, 2 fel → puls
   + hint, stjärna nekad). mp3-requester > 0 i `performance.getEntriesByType('resource')`.
4. Kottens hörn tomt (80×80) i tre storlekar på start/spel/slut.
5. Kortbild 1200×900 från spelplanen (nivå 2, maskin + talskort), inget pålagt.
6. Iterera minst en gång på vad testen visar, sedan omtest.

## Valideringsgrind (go/no-go)
*Ingen delegate_task-möjlighet i denna miljö – grinden görs som skriftlig självgranskning
med samma tre frågor (avvikelse noteras i rapporten).*
- **(a) Skulle ett barn frivilligt spela 5 min?** GO: att fylla en maskin med block och se
  displayen räkna är handling, inte frågesport; nivå 2 ger "läs av"-känsla (detektiv); kort
  runda, ingen textvägg, fel kostar inget. Risk: +/−-knapparna kan kännas mekaniska – motvikt:
  displayen uppdateras direkt, Kotten reagerar, nollfällan ger små "aa"-ögonblick.
- **(b) Verkligt kunskapskrav?** GO: MA.4-6.1.2 är centrala innehåll "Taluppfattning och
  tals användning" (positionssystemet + decimalform); nollfällor och decimalbygge är det
  lärare förhör på. Punkten har noll andra appar i katalogen.
- **(c) Teknisk risk?** LÅG: samma arkitektur som de 20 sista apparna (data.js + DOM +
  förinspelad röst + verify.cjs); ingen canvasfysik, inga externa beroenden. Största risken
  är svenska talord – hanteras med generator + verifiering mot facit i verify.cjs.
- **Beslut: GO** – bygg nivå 1–3 enligt testplanen ovan.
