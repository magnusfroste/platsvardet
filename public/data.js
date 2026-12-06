/* data.js – Platsvärdet. Alla repliker som appen säger står ordagrant här. */
window.PV = {
 "nivaer": [
  {
   "n": 1,
   "tala": "Nivå ett. Bygg talet. Tryck på plus och minus på varje rad och sedan på klar."
  },
  {
   "n": 2,
   "tala": "Nivå två. Läs maskinen. Räkna blocken och välj rätt tal."
  },
  {
   "n": 3,
   "tala": "Nivå tre. Decimaler. Bygg talet med ettor och tiondelar. Tryck på klar när du är klar."
  }
 ],
 "rundor": [
  {
   "niva": 1,
   "typ": "bygg",
   "tal": 520,
   "hund": 5,
   "tio": 2,
   "ett": 0,
   "talaFraga": "Bygg femhundratjugo i maskinen.",
   "rattText": "Rätt! Fem hundrablock, två tiostavar och noll ettor är femhundratjugo.",
   "hint": "Talet slutar på noll. Då behövs inga ettor."
  },
  {
   "niva": 1,
   "typ": "bygg",
   "tal": 640,
   "hund": 6,
   "tio": 4,
   "ett": 0,
   "talaFraga": "Bygg sexhundrafyrtio i maskinen.",
   "rattText": "Rätt! Sex hundrablock, fyra tiostavar och noll ettor är sexhundrafyrtio.",
   "hint": "På slutet står en nolla. Då behövs inga ettor."
  },
  {
   "niva": 1,
   "typ": "bygg",
   "tal": 407,
   "hund": 4,
   "tio": 0,
   "ett": 7,
   "talaFraga": "Bygg fyrahundrasju i maskinen.",
   "rattText": "Rätt! Fyra hundrablock, noll tiostavar och sju ettor är fyrahundrasju.",
   "hint": "I mitten står en nolla. Då behövs inga tiostavar."
  },
  {
   "niva": 1,
   "typ": "bygg",
   "tal": 306,
   "hund": 3,
   "tio": 0,
   "ett": 6,
   "talaFraga": "Bygg trehundrasex i maskinen.",
   "rattText": "Rätt! Tre hundrablock, noll tiostavar och sex ettor är trehundrasex.",
   "hint": "Nollan i mitten betyder noll tiostavar. Fyll bara hundra och ettor."
  },
  {
   "niva": 1,
   "typ": "bygg",
   "tal": 918,
   "hund": 9,
   "tio": 1,
   "ett": 8,
   "talaFraga": "Bygg niohundraarton i maskinen.",
   "rattText": "Rätt! Nio hundrablock, en tiostav och åtta ettor är niohundraarton.",
   "hint": "Fyll hundra först, sedan en enda tiostav och till sist ettorna."
  },
  {
   "niva": 2,
   "typ": "las",
   "hund": 2,
   "tio": 0,
   "ett": 9,
   "kort": [
    "209",
    "29",
    "290"
   ],
   "ratt": "209",
   "talaFraga": "Vilket tal visar maskinen? Den har två hundrablock, noll tiostavar och nio ettor.",
   "rattText": "Rätt! Två hundrablock, noll tiostavar och nio ettor är tvåhundranio.",
   "hint": "Utan nollan i mitten blir det tjugonio. Nollan måste vara med."
  },
  {
   "niva": 2,
   "typ": "las",
   "hund": 1,
   "tio": 3,
   "ett": 0,
   "kort": [
    "130",
    "13",
    "103"
   ],
   "ratt": "130",
   "talaFraga": "Vilket tal visar maskinen? Den har ett hundrablock, tre tiostavar och noll ettor.",
   "rattText": "Rätt! Ett hundrablock, tre tiostavar och noll ettor är hundratrettio.",
   "hint": "Talet slutar på noll. Det finns inga ettor."
  },
  {
   "niva": 2,
   "typ": "las",
   "hund": 4,
   "tio": 0,
   "ett": 7,
   "kort": [
    "407",
    "47",
    "470"
   ],
   "ratt": "407",
   "talaFraga": "Vilket tal visar maskinen? Den har fyra hundrablock, noll tiostavar och sju ettor.",
   "rattText": "Rätt! Fyra hundrablock, noll tiostavar och sju ettor är fyrahundrasju.",
   "hint": "Nollan i mitten behövs. Fyrtiosju är alldeles för litet."
  },
  {
   "niva": 2,
   "typ": "las",
   "hund": 3,
   "tio": 6,
   "ett": 0,
   "kort": [
    "360",
    "36",
    "306"
   ],
   "ratt": "360",
   "talaFraga": "Vilket tal visar maskinen? Den har tre hundrablock, sex tiostavar och noll ettor.",
   "rattText": "Rätt! Tre hundrablock, sex tiostavar och noll ettor är trehundrasextio.",
   "hint": "Sist står noll. Sex tiostavar och tre hundrablock blir trehundrasextio."
  },
  {
   "niva": 2,
   "typ": "las",
   "hund": 5,
   "tio": 0,
   "ett": 0,
   "kort": [
    "500",
    "50",
    "550"
   ],
   "ratt": "500",
   "talaFraga": "Vilket tal visar maskinen? Den har fem hundrablock, noll tiostavar och noll ettor.",
   "rattText": "Rätt! Fem hundrablock, noll tiostavar och noll ettor är femhundra.",
   "hint": "Bara hundrablock. Då blir det femhundra."
  },
  {
   "niva": 3,
   "typ": "bygg",
   "dec": true,
   "ett": 1,
   "tiondel": 4,
   "tal": "1,4",
   "talaFraga": "Bygg ett komma fyra. En etta och fyra tiondelar.",
   "rattText": "Rätt! En etta och fyra tiondelar är ett komma fyra.",
   "hint": "En tiondel är en tunn remsa. Maskinen ska ha fyra remsor."
  },
  {
   "niva": 3,
   "typ": "bygg",
   "dec": true,
   "ett": 2,
   "tiondel": 5,
   "tal": "2,5",
   "talaFraga": "Bygg två komma fem. Två ettor och fem tiondelar.",
   "rattText": "Rätt! Två ettor och fem tiondelar är två komma fem.",
   "hint": "Fem tiondelar är fem remsor. Två ettor står kvar."
  },
  {
   "niva": 3,
   "typ": "bygg",
   "dec": true,
   "ett": 0,
   "tiondel": 8,
   "tal": "0,8",
   "talaFraga": "Bygg noll komma åtta. Noll ettor och åtta tiondelar.",
   "rattText": "Rätt! Noll ettor och åtta tiondelar är noll komma åtta.",
   "hint": "Talet är mindre än ett. Då behövs inga ettor."
  },
  {
   "niva": 3,
   "typ": "bygg",
   "dec": true,
   "ett": 3,
   "tiondel": 2,
   "tal": "3,2",
   "talaFraga": "Bygg tre komma två. Tre ettor och två tiondelar.",
   "rattText": "Rätt! Tre ettor och två tiondelar är tre komma två.",
   "hint": "Bara två remsor. Resten är ettor."
  },
  {
   "niva": 3,
   "typ": "bygg",
   "dec": true,
   "ett": 4,
   "tiondel": 6,
   "tal": "4,6",
   "talaFraga": "Bygg fyra komma sex. Fyra ettor och sex tiondelar.",
   "rattText": "Rätt! Fyra ettor och sex tiondelar är fyra komma sex.",
   "hint": "Sex tiondelar är mer än en halv. Sex remsor."
  }
 ],
 "FEL1": "Räkna en gång till. Titta på varje rad för sig.",
 "SLUT": "Alla nivåer är klara! Du är en riktig talmästare."
};

/* svenska talord 0-999, verifieras i verify.cjs */
window.PV.talOrd = function talOrd(n) {
  const EN = ['noll','ett','två','tre','fyra','fem','sex','sju','åtta','nio'];
  const TIO = ['','','tjugo','trettio','fyrtio','femtio','sextio','sjuttio','åttio','nittio'];
  const TEEN = ['tio','elva','tolv','tretton','fjorton','femton','sexton','sjutton','arton','nitton'];
  if (n === 0) return 'noll';
  let s = '';
  const h = Math.floor(n / 100), r = n % 100;
  if (h > 0) s += (h === 1 ? 'hundra' : EN[h] + 'hundra');
  if (r === 0) return s;
  if (r < 10) return s + EN[r];
  if (r < 20) return s + TEEN[r - 10];
  const t = Math.floor(r / 10), e = r % 10;
  return s + TIO[t] + (e ? EN[e] : '');
}
;
