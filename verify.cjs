#!/usr/bin/env node
/* verify.cjs – Platsvärdet. Kontrollerar innehåll, logik, röst och katalogkrav. */
'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const PUB = path.join(__dirname, 'public');
const read = (f) => fs.readFileSync(path.join(PUB, f), 'utf8');
let pass = 0, fail = 0;
function ok(cond, msg) {
  if (cond) { pass += 1; } else { fail += 1; console.log('FEL: ' + msg); }
}
function eq(a, b, msg) { ok(JSON.stringify(a) === JSON.stringify(b), msg + ' (fick ' + JSON.stringify(a) + ')'); }

const sandbox = { window: {} };
vm.runInNewContext(read('data.js'), sandbox);
const D = sandbox.window.PV;
const html = read('index.html');
const css = read('styles.css');
const app = read('app.js');
const rosten = read('ljud/rosten.js');
const linesJs = read('ljud/lines.js');

/* ---- 1. struktur ---- */
ok(D && Array.isArray(D.rundor), 'data.js saknar rundor');
eq(D.nivaer.length, 3, 'tre nivåer');
eq(D.rundor.length, 15, 'femton uppgifter');
[1, 2, 3].forEach((n) => eq(D.rundor.filter((r) => r.niva === n).length, 5, 'fem uppgifter på nivå ' + n));
ok(typeof D.talOrd === 'function', 'talOrd saknas');
ok(typeof D.FEL1 === 'string' && D.FEL1.length > 10, 'FEL1 saknas');
ok(typeof D.SLUT === 'string' && D.SLUT.length > 10, 'SLUT saknas');

/* ---- 2. bygg-uppgifter (heltal) ---- */
const hela = D.rundor.filter((r) => r.typ === 'bygg' && !r.dec);
ok(hela.length >= 5, 'minst fem bygg-uppgifter med heltal');
hela.forEach((r) => {
  eq(r.tal, r.hund * 100 + r.tio * 10 + r.ett, 'tal = hundra*100+tio*10+ett för ' + r.tal);
  [r.hund, r.tio, r.ett].forEach((v) => ok(Number.isInteger(v) && v >= 0 && v <= 9, 'kolumnvärde 0-9 i ' + r.tal));
  ok(r.hund >= 1, 'minst ett hundrablock i ' + r.tal);
  ok(r.talaFraga.indexOf(D.talOrd(r.tal)) >= 0, 'talaFraga nämner talordet för ' + r.tal);
  ok(r.rattText.indexOf(D.talOrd(r.tal)) >= 0, 'rattText nämner talordet för ' + r.tal);
  ok(r.hint.length > 10, 'hint finns för ' + r.tal);
});

/* ---- 3. bygg-uppgifter (decimal) ---- */
const dec = D.rundor.filter((r) => r.typ === 'bygg' && r.dec);
ok(dec.length >= 3, 'minst tre decimaluppgifter');
dec.forEach((r) => {
  eq(r.tal, r.ett + ',' + r.tiondel, 'decimaltal = ettor,tiondelar för ' + r.tal);
  ok(r.ett >= 0 && r.ett <= 9, 'ettor 0-9 i ' + r.tal);
  ok(r.tiondel >= 1 && r.tiondel <= 9, 'tiondelar 1-9 i ' + r.tal);
  ok(r.rattText.indexOf('tiondel') >= 0, 'rattText förklarar tiondelar för ' + r.tal);
});

/* ---- 4. läs-uppgifter ---- */
const las = D.rundor.filter((r) => r.typ === 'las');
ok(las.length >= 3, 'minst tre läs-uppgifter');
las.forEach((r) => {
  eq(r.kort.length, 3, 'tre talskort i ' + r.ratt);
  eq(new Set(r.kort).size, 3, 'korten är unika i ' + r.ratt);
  ok(r.kort.indexOf(r.ratt) >= 0, 'rätt kort finns bland korten i ' + r.ratt);
  eq(r.ratt, String(r.hund * 100 + r.tio * 10 + r.ett), 'rätt kort = blockens värde i ' + r.ratt);
  r.kort.forEach((k) => ok(/^\d+$/.test(k), 'kortet ' + k + ' är ett heltal'));
});

/* ---- 5. nollfällor (det appen finns för) ---- */
const byggNoll = hela.filter((r) => r.tio === 0 || r.ett === 0).length;
ok(byggNoll >= 3, 'minst tre bygg-uppgifter med nolla (fick ' + byggNoll + ')');
const lasMellanNoll = las.filter((r) => r.hund > 0 && r.tio === 0 && r.ett > 0).length;
ok(lasMellanNoll >= 2, 'minst två läs-uppgifter med nolla i mitten (fick ' + lasMellanNoll + ')');
const harNollDistraktor = las.filter((r) => r.kort.some((k) => k.length !== r.ratt.length)).length;
ok(harNollDistraktor >= 3, 'korten innehåller nollfällor (olika längd) i minst tre uppgifter');

/* ---- 6. talord mot facit ---- */
const facit = { 0: 'noll', 100: 'hundra', 130: 'hundratrettio', 205: 'tvåhundrafem', 306: 'trehundrasex',
  407: 'fyrahundrasju', 470: 'fyrahundrasjuttio', 500: 'femhundra', 520: 'femhundratjugo',
  640: 'sexhundrafyrtio', 918: 'niohundraarton', 999: 'niohundranittionio' };
Object.keys(facit).forEach((n) => eq(D.talOrd(Number(n)), facit[n], 'talOrd(' + n + ')'));

/* ---- 7. repliker och rösttäckning ---- */
const talade = [];
D.nivaer.forEach((n) => talade.push(n.tala));
D.rundor.forEach((r) => talade.push(r.talaFraga, r.rattText, r.hint));
talade.push(D.FEL1, D.SLUT);
eq(talade.length, 50, 'exakt 50 talade rader i data.js');
talade.forEach((t) => ok(typeof t === 'string' && t.trim().length > 5, 'raden är inte tom: ' + t));
const unika = Array.from(new Set(talade));
const map = JSON.parse(linesJs.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
eq(Object.keys(map).length, unika.length, 'lines.js har en nyckel per unik replik');
unika.forEach((t) => {
  ok(map[t], 'saknar mp3-nyckel: ' + t.slice(0, 40));
  if (map[t]) {
    const f = path.join(PUB, 'ljud', map[t] + '.mp3');
    ok(fs.existsSync(f) && fs.statSync(f).size > 1500, 'mp3 saknas eller är tom: ' + map[t] + '.mp3');
  }
});
ok(Object.keys(map).filter((t) => t.indexOf('?') >= 0).length >= 4, 'frågorna är inlästa (minst fyra frågetecken)');

/* ---- 8. ingen talsyntes någonstans ---- */
['data.js', 'app.js', 'styles.css', 'index.html', 'ljud/rosten.js', 'ljud/lines.js'].forEach((f) => {
  ok(read(f).indexOf('speechSynthesis') === -1, 'speechSynthesis får inte finnas i ' + f);
});
ok(rosten.indexOf('Audio(') >= 0, 'rosten.js spelar mp3 via Audio');
ok(app.indexOf('window.__rost') >= 0, 'app.js talar via window.__rost');
ok(app.indexOf("console.warn('saknar mp3:'") >= 0, 'app.js varnar tyst när mp3 saknas');

/* ---- 9. katalogkrav i index.html ---- */
ok(html.indexOf('lang="sv"') >= 0, 'html lang=sv');
ok(html.indexOf('viewport-fit=cover') >= 0, 'viewport-fit=cover');
ok(html.indexOf('site.webmanifest') >= 0, 'manifest länkat');
ok(html.indexOf('https://www.skolappar.org/kotten.js') >= 0, 'kotten.js inlagd');
ok(html.indexOf('Positionssystemet och hur det används för att beskriva hela tal och tal i decimalform.') >= 0,
  'Lgr22-citatet står ordagrant');
ok(html.indexOf('OmniVoice') >= 0 || html.indexOf('omni') >= 0, 'röstattribution nämnd');
ok(html.indexOf('aria-label') >= 0, 'aria-label finns');

/* ---- 10. inga externa resurser utom kotten.js ---- */
['index.html', 'app.js', 'styles.css'].forEach((f) => {
  /* appens egen adress, delningsbild och katalogsida på skolappar.org är länkar, inga resurser som laddas */
  const urls = (read(f).match(/https?:\/\/[^\s"')]+/g) || []).filter((u) => u.indexOf('www.skolappar.org/kotten.js') === -1 && !/^https:\/\/([a-z0-9-]+\.)*skolappar\.org\//.test(u));
  eq(urls, [], 'externa länkar i ' + f);
});

/* ---- 11. tryckytor och skärmpassning i CSS ---- */
ok(/\.knappar button\s*{[^}]*width: 60px[^}]*height: 60px/.test(css), '+/- är 60x60');
ok(/\.kort\s*{[^}]*min-height: 68px/.test(css), 'talskort minst 68 px höga');
ok(/\.chip\s*{[^}]*min-height: 44px/.test(css), 'chip minst 44 px');
ok(css.indexOf('padding-left: calc(80px') >= 0, 'Kottens hörn reserverat i headern');
ok(css.indexOf('prefers-reduced-motion') >= 0, 'respekterar prefers-reduced-motion');
ok(/\.stor\s*{[^}]*min-height: 64px/.test(css), 'spela/klar-knappen minst 64 px');

/* ---- 12. testkrok ---- */
ok(app.indexOf('window.__PV_test') >= 0, 'testkrok finns');
ok(app.indexOf("rapp('round_start')") >= 0 && app.indexOf("rapp('round_done'") >= 0, 'kodsnuttens event rapporteras');
ok(app.indexOf("rapp('sound_off')") >= 0, 'sound_off rapporteras');

/* ---- 13. kortbild ---- */
const kort = path.join(__dirname, 'kort.png');
ok(fs.existsSync(kort), 'kort.png saknas');
if (fs.existsSync(kort)) {
  const b = fs.readFileSync(kort);
  ok(b.readUInt32BE(16) === 1200 && b.readUInt32BE(20) === 900, 'kort.png är 1200x900');
}

console.log('\n' + pass + ' kontroller ok, ' + fail + ' fel');
process.exit(fail === 0 ? 0 : 1);
