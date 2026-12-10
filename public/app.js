/* app.js – Platsvärdet. Positionssystemet: bygg tal i en talmaskin, läs av block, decimaler. */
(function () {
  'use strict';

  const D = window.PV;
  const $ = function (s) { return document.querySelector(s); };

  const S = {
    niva: 1, i: 0, ljud: true, fas: 'start',
    klara: {}, stjarnor: {}, forsok: 0, maxNiva: 1,
    hund: 0, tio: 0, ett: 0, tiondel: 0,
    uppg: null, ordning: []
  };
  let timer = null;

  /* ---------- Kotten (samma figur som i hela familjen) ---------- */
  function kotten(uttryck) {
    const mun = {
      glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
      hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
      nyfiken: 'M46 64 a10 10 0 0 0 20 0'
    }[uttryck] || 'M40 62 q20 16 40 0';
    const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
    return '<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">' +
      '<ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>' +
      '<ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>' +
      '<path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>' +
      '<path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>' +
      '<circle cx="60" cy="86" r="20" fill="#8A5A33"/>' +
      '<circle cx="60" cy="84" r="16" fill="#A97245"/>' +
      '<g transform="' + blick + '">' +
      '<circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>' +
      '<circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>' +
      '</g>' +
      '<circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>' +
      '<circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>' +
      '<path d="' + mun + '" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '</svg>';
  }

  /* ---------- ljud ---------- */
  let AC = null;
  function pip(frek, dur, typ) {
    if (!S.ljud) return;
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = typ || 'sine';
      o.frequency.value = frek;
      g.gain.value = 0.05;
      o.connect(g); g.connect(AC.destination);
      const n = AC.currentTime;
      o.start(n);
      g.gain.exponentialRampToValueAtTime(0.0008, n + dur);
      o.stop(n + dur + 0.02);
    } catch (e) {}
  }

  /* ---------- röst: bara förinspelad mp3, aldrig talsyntes ---------- */
  function speak(t) {
    if (!S.ljud || !t) return;
    if (window.__rost) { window.__rost(t); }
    else { console.warn('saknar mp3:', t); }
  }
  function rapp(handelse, varde) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(handelse, varde); } catch (e) {}
  }

  /* ---------- HUD ---------- */
  function uppdateraHud() {
    $('#nivaKnapp').textContent = 'Nivå ' + S.niva;
    $('#stjarnTal').textContent = Object.keys(S.stjarnor).length;
  }
  function setKotte(uttryck, text) {
    $('#kotteRuta').innerHTML = kotten(uttryck);
    if (text !== undefined) $('#fbText').textContent = text;
  }

  /* ---------- kolumner ---------- */
  function kolumner() {
    const t = S.uppg;
    const las = t.typ === 'las';
    if (t.dec) return [
      { nyckel: 'ett', namn: 'ETTA', block: 'etta', varde: las ? t.ett : S.ett },
      { nyckel: 'tiondel', namn: 'TIONDEL', block: 'tiondel', varde: las ? t.tiondel : S.tiondel }
    ];
    return [
      { nyckel: 'hund', namn: 'HUNDRA', block: 'hundra', varde: las ? t.hund : S.hund },
      { nyckel: 'tio', namn: 'TIO', block: 'tio', varde: las ? t.tio : S.tio },
      { nyckel: 'ett', namn: 'ETTA', block: 'etta', varde: las ? t.ett : S.ett }
    ];
  }

  function ritaMaskin() {
    const t = S.uppg;
    const bygg = t.typ === 'bygg';
    const wrap = $('#kolumner');
    wrap.innerHTML = '';
    kolumner().forEach(function (k, idx) {
      const kol = document.createElement('div');
      kol.className = 'kol';
      kol.dataset.nyckel = k.nyckel;
      let stack = '';
      for (let b = 0; b < k.varde; b += 1) stack += '<span class="b-' + k.block + '"></span>';
      let knappar = '';
      if (bygg) {
        const ord = { hund: 'hundrablock', tio: 'tiostav', ett: 'etta', tiondel: 'tiondelsremsa' }[k.nyckel];
        knappar = '<div class="knappar">' +
          '<button class="minus" aria-label="Ta bort en ' + ord + '">−</button>' +
          '<button class="plus" aria-label="Lägg till en ' + ord + '">+</button></div>';
      }
      kol.innerHTML = '<div class="kolNamn">' + k.namn + '</div>' +
        '<div class="stack">' + stack + '</div>' +
        (bygg ? '<div class="kolTal">' + k.varde + '</div>' : '') +
        knappar;
      if (bygg) {
        kol.querySelector('.plus').addEventListener('click', function () { andra(idx, 1); });
        kol.querySelector('.minus').addEventListener('click', function () { andra(idx, -1); });
      }
      wrap.appendChild(kol);
    });
    ritaDisplay();
    $('#klar').hidden = !bygg;
  }

  function ritaDisplay() {
    const t = S.uppg;
    let txt = '?';
    if (t.typ === 'bygg') {
      txt = t.dec ? (S.ett + ',' + S.tiondel) : String(S.hund * 100 + S.tio * 10 + S.ett);
    }
    $('#displayTal').textContent = txt;
  }

  function andra(idx, delta) {
    if (S.fas !== 'fraga' || !S.uppg || S.uppg.typ !== 'bygg') return;
    const k = kolumner()[idx];
    let v = S[k.nyckel] + delta;
    if (v < 0) v = 0;
    if (v > 9) v = 9;
    if (v === S[k.nyckel]) return;
    S[k.nyckel] = v;
    pip(delta > 0 ? 520 : 380, 0.07, 'triangle');
    ritaMaskin();
    $('#fbText').textContent = '';
    $('#kotteRuta').innerHTML = kotten('tanker');
  }

  /* ---------- uppgifter ---------- */
  function visa() {
    const t = S.uppg;
    S.forsok = 0;
    S.hund = 0; S.tio = 0; S.ett = 0; S.tiondel = 0;
    S.fas = 'fraga';
    $('#nastarad').hidden = true;
    $('#fraga').textContent = t.typ === 'bygg'
      ? 'Bygg ' + (t.dec ? t.tal : t.tal)
      : 'Vilket tal visar maskinen?';
    ritaMaskin();
    const rad = $('#kortRad');
    rad.innerHTML = '';
    if (t.typ === 'las') {
      rad.hidden = false;
      t.kort.forEach(function (v) {
        const b = document.createElement('button');
        b.className = 'kort';
        b.textContent = v;
        b.dataset.varde = v;
        b.addEventListener('click', function () { svaraKort(b, v); });
        rad.appendChild(b);
      });
      setKotte('nyfiken', 'Räkna blocken i maskinen.');
    } else {
      rad.hidden = true;
      setKotte('hejar', '');
    }
    uppdateraHud();
    speak(t.talaFraga);
  }

  function svaraKort(knapp, v) {
    if (S.fas !== 'fraga') return;
    if (v === S.uppg.ratt) { knapp.classList.add('ratt'); ratt(); }
    else { knapp.classList.add('fel'); knapp.disabled = true; fel(); }
  }

  function klar() {
    if (S.fas !== 'fraga' || S.uppg.typ !== 'bygg') return;
    const t = S.uppg;
    const stammer = t.dec
      ? (S.ett === t.ett && S.tiondel === t.tiondel)
      : (S.hund === t.hund && S.tio === t.tio && S.ett === t.ett);
    if (stammer) { ratt(); } else { fel(); }
  }

  function ratt() {
    const nyckel = S.niva + ':' + S.i;
    S.klara[nyckel] = true;
    if (S.forsok === 0) S.stjarnor[nyckel] = true;
    S.fas = 'klar';
    pip(660, 0.12, 'sine');
    setTimeout(function () { pip(880, 0.16, 'sine'); }, 110);
    setKotte('firar', S.uppg.rattText);
    uppdateraHud();
    speak(S.uppg.rattText);
    visaNasta();
  }

  /* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
  function visaNasta() {
    $('#nastarad').hidden = false;
    $('#nasta').scrollIntoView({ block: 'nearest' });
  }

  function fel() {
    S.forsok += 1;
    const t = S.uppg;
    pip(240, 0.18, 'sawtooth');
    if (S.forsok === 1) {
      setKotte('nyfiken', D.FEL1);
      speak(D.FEL1);
      if (t.typ === 'bygg') markeraFel(false);
    } else {
      setKotte('tanker', t.hint);
      speak(t.hint);
      rapp('hint');
      if (t.typ === 'bygg') markeraFel(true);
      else {
        const rattKort = Array.prototype.find.call($('#kortRad').children, function (b) {
          return b.dataset.varde === t.ratt;
        });
        if (rattKort) rattKort.classList.add('puls');
      }
    }
  }

  /* markera vilka rader som inte stämmer; med facit=true visas måltalet */
  function markeraFel(medFacit) {
    const t = S.uppg;
    const kols = $('#kolumner').children;
    kolumner().forEach(function (k, idx) {
      const rattVarde = t.dec
        ? (k.nyckel === 'ett' ? t.ett : t.tiondel)
        : t[k.nyckel];
      const el = kols[idx];
      if (!el) return;
      el.classList.remove('puls', 'fel');
      if (S[k.nyckel] !== rattVarde) {
        el.classList.add(medFacit ? 'puls' : 'fel');
        if (medFacit) {
          const tal = el.querySelector('.kolTal');
          if (tal && !tal.dataset.ghost) {
            tal.dataset.ghost = '1';
            tal.textContent = k.varde + ' → ' + rattVarde;
          }
        }
      }
    });
  }

  function nasta() {
    clearTimeout(timer);
    S.i += 1;
    if (S.i >= 5) {
      if (S.niva >= 3) { slut(); return; }
      startaNiva(S.niva + 1);
      return;
    }
    S.uppg = D.rundor[S.ordning[S.i]];
    visa();
  }

  function startaNiva(n) {
    clearTimeout(timer);
    S.niva = n;
    if (n > S.maxNiva) S.maxNiva = n;
    S.ordning = D.rundor.map(function (r, idx) { return idx; }).filter(function (idx) {
      return D.rundor[idx].niva === n;
    });
    S.i = 0;
    S.uppg = D.rundor[S.ordning[0]];
    $('#spel').hidden = false;
    $('#startskarm').hidden = true;
    $('#ruta').hidden = true;
    rapp('level', n);
    rapp('round_start');
    const intro = D.nivaer[n - 1].tala;
    setKotte('hejar', '');
    visa();
    setTimeout(function () { speak(intro); }, 600);
  }

  function slut() {
    S.fas = 'slut';
    const antal = Object.keys(S.stjarnor).length;
    $('#rutaKotte').innerHTML = kotten('firar');
    $('#rutaText').textContent = 'Du samlade ' + antal + ' av 15 stjärnor.';
    $('#ruta').hidden = false;
    pip(660, 0.12); setTimeout(function () { pip(880, 0.12); }, 120);
    setTimeout(function () { pip(1040, 0.2); }, 250);
    speak(D.SLUT);
    rapp('round_done', Math.round(antal / 15 * 100));
  }

  /* ---------- start / knappar ---------- */
  function start() {
    S.klara = {}; S.stjarnor = {}; S.maxNiva = 1;
    startaNiva(1);
  }

  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', start);
  $('#spelaIgen').addEventListener('click', start);
  $('#klar').addEventListener('click', klar);
  $('#nasta').addEventListener('click', function () {
    if (S.fas !== 'klar') return;
    $('#nastarad').hidden = true;
    nasta();
  });

  $('#ljudknapp').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) rapp('sound_off');
  });

  $('#nivaKnapp').addEventListener('click', function () {
    const n = S.niva >= S.maxNiva ? 1 : S.niva + 1;
    startaNiva(n);
  });

  /* testkrok */
  window.__PV_test = {
    S: S, visa: visa, nasta: nasta, klar: klar, startaNiva: startaNiva, slut: slut,
    andra: andra, kolumner: kolumner, talOrd: D.talOrd
  };
})();
