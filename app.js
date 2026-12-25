// Ondersteboven, de code. De vragen staan in vragen.js, de opmaak in app.css.
import { RONDES, SCHATVRAGEN } from './vragen.js';

const $ = id => document.getElementById(id);
const esc = tekst => String(tekst).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const LETTERS = 'ABCDEF';

/* ---------- Opslag ---------- */

function lees(sleutel, anders) {
  try { return JSON.parse(localStorage.getItem('odb.' + sleutel)) ?? anders } catch { return anders }
}
function schrijf(sleutel, waarde) {
  try { localStorage.setItem('odb.' + sleutel, JSON.stringify(waarde)) } catch { /* dan maar niet */ }
}

/* ---------- Het spel ---------- */

const nieuwTeam = (n = '') => ({ n, s: [], j: -1 }); // naam, punten per ronde, ronde met de joker

const nieuwSpel = mode => ({
  v: 1,
  scr: 'start',      // het scherm, zie SCHERMEN
  mode,              // 'teams' of 'solo'
  ids: RONDES.map(r => r.id),
  mc: true,          // meerkeuze of open vragen
  sec: 0,            // tijd per vraag, 0 is geen klok
  teams: [nieuwTeam(), nieuwTeam()],
  r: 0, q: 0,        // welke ronde en welke vraag
  open: false,       // is het antwoord zichtbaar
  keus: {},          // antwoorden van wie alleen speelt
  schat: 0, win: -1, // schatvraag bij een gelijke stand, en wie hem won
});

let S = nieuwSpel('teams');
let bewaard = null; // een onderbroken spel
const geldig = spel => spel?.v === 1 && spel.teams?.length > 1 && spel.ids?.length && spel.ids.every(id => RONDES.some(r => r.id === id));

const solo = () => S.mode === 'solo';
const ronde = (r = S.r) => RONDES.find(x => x.id === S.ids[r]);
const vraag = () => ronde().vragen[S.q];
const laatsteVraag = () => S.q === ronde().vragen.length - 1;
const laatsteRonde = () => S.r === S.ids.length - 1;
const aantalVragen = () => S.ids.reduce((n, _, r) => n + ronde(r).vragen.length, 0);
const naam = i => S.teams[i].n.trim() || `Team ${i + 1}`;

const keuze = (r = S.r, q = S.q) => S.keus[S.ids[r] + q];
const goedInRonde = r => ronde(r).vragen.filter((v, q) => keuze(r, q) === v.antwoorden[0]).length;
const punten = team => team.s.reduce((som, p, r) => som + (p || 0) * (team.j === r ? 2 : 1), 0);
const stand = () => S.teams
  .map((team, i) => ({ i, punten: punten(team) }))
  .sort((a, b) => b.punten - a.punten || (b.i === S.win) - (a.i === S.win));
const koplopers = () => stand().filter((x, _, alle) => x.punten === alle[0].punten);

// Getallen staan op volgorde. De rest is gehusseld, bij dezelfde vraag altijd op dezelfde manier.
function opties({ vraag, antwoorden }) {
  const getal = tekst => parseInt(tekst.replace('.', ''));
  if (antwoorden.every(a => /^\d/.test(a))) return [...antwoorden].sort((a, b) => getal(a) - getal(b));
  const plek = tekst => [...vraag + tekst].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  return [...antwoorden].sort((a, b) => plek(a) - plek(b));
}

/* ---------- Geluid ---------- */

let audio;
let geluid = lees('geluid', true);

function toon(hoogte, start = 0, duur = .15, volume = .08, vorm = 'triangle') {
  if (!geluid) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const bron = audio.createOscillator(), sterkte = audio.createGain(), t = audio.currentTime + start;
    bron.type = vorm;
    bron.frequency.value = hoogte;
    sterkte.gain.setValueAtTime(volume, t);
    sterkte.gain.exponentialRampToValueAtTime(.0001, t + duur);
    bron.connect(sterkte).connect(audio.destination);
    bron.start(t);
    bron.stop(t + duur);
  } catch { /* zonder geluid speelt het ook */ }
}
function stil() { audio?.close(); audio = undefined }

const tik = () => { toon(1500, 0, .04, .06, 'square'); toon(1000, .12, .04, .05, 'square') };
const goedGeluid = () => { toon(659); toon(988, .1, .35) };
const foutGeluid = () => toon(180, 0, .35, .09, 'sawtooth');
const fanfare = () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i, alle) => toon(f, .3 + i * .16, i === alle.length - 1 ? 1.2 : .3, .09));

/* ---------- Schermen ---------- */

const knop = (doe, tekst, soort = 'verder') => `<button id="k-${doe}" class="${soort}" data-doe="${doe}">${tekst}</button>`;
const keuzeknop = (doe, waarde, tekst, aan) => `<button data-doe="${doe}" data-x="${waarde}" aria-pressed="${aan}">${esc(tekst)}</button>`;
const vraagkop = tekst => `<h2 class="vraag">${esc(tekst)}</h2>`;
const antwoordblok = (kop, weetje) => `<div class="antwoord" role="status"><div class="kop">${esc(kop)}</div><p>${esc(weetje)}</p></div>`;

function antwoordlijst() {
  const v = vraag(), gekozen = keuze(), goed = v.antwoorden[0];
  const regels = opties(v).map((tekst, i) => {
    const inhoud = `<i>${LETTERS[i]}</i><span>${esc(tekst)}</span>`;
    if (!solo()) return `<div class="optie">${inhoud}</div>`;
    const kleur = !gekozen ? '' : tekst === goed ? 'goed' : tekst === gekozen ? 'fout' : 'weg';
    const label = { goed: '<em>Goed</em>', fout: '<em>Jouw keuze</em>' }[kleur] ?? '';
    return `<button class="optie ${kleur}" data-doe="kies" data-x="${esc(tekst)}"${gekozen ? ' disabled' : ''}>${inhoud}${label}</button>`;
  });
  return `<ol class="opties">${regels.map(r => `<li>${r}</li>`).join('')}</ol>`;
}

function ranglijst() {
  const lijst = stand(), hoogste = lijst[0].punten;
  return `<ol class="ranglijst">${lijst.map(x => `<li class="${x.punten === hoogste ? 'eerste' : ''}">
    <div><span>${esc(naam(x.i))}</span><b>${x.punten}</b></div><hr style="--deel:${x.punten / Math.max(1, hoogste) * 100}%"></li>`).join('')}</ol>`;
}

// Het eerste oordeel waarvan de grens gehaald is
const oordeel = (deel, ...regels) => regels.find(([grens]) => deel >= grens)[1];

// Elk scherm geeft de inhoud en de knoppen eronder
const SCHERMEN = {
  start: () => [
    `<div class="midden"><h1>Ondersteboven</h1><p>Een feestelijke pubquiz over Australië, van Darwin tot Hobart en van Cairns tot Perth.</p></div>`,
    (bewaard ? knop('hervat', 'Verder spelen') : '') + knop('teams', 'Met teams', bewaard ? 'anders' : 'verder') + knop('solo', 'Alleen spelen', 'anders'),
  ],

  opzet: () => [
    (solo() ? '' : `
      <fieldset><legend>Wie doen er mee?</legend>
        ${S.teams.map((team, i) => `<div class="team">
          <input id="team${i}" data-i="${i}" maxlength="24" autocomplete="off" aria-label="Naam van team ${i + 1}" placeholder="Team ${i + 1}" value="${esc(team.n)}">
          <button class="rondje" data-doe="teamWeg" data-i="${i}" aria-label="Haal team ${i + 1} weg"${S.teams.length < 3 ? ' disabled' : ''}>×</button></div>`).join('')}
        ${S.teams.length < 8 ? '<button class="link" data-doe="teamErbij">Nog een team</button>' : ''}
      </fieldset>
      <fieldset><legend>Antwoorden</legend>
        <div class="keuzes">${keuzeknop('meerkeuze', 1, 'Meerkeuze', S.mc)}${keuzeknop('meerkeuze', '', 'Open vragen', !S.mc)}</div>
        <p class="hint">Open vragen zijn een stuk lastiger.</p>
      </fieldset>
      <fieldset><legend>Tijd per vraag</legend>
        <div class="keuzes">${[0, 30, 60].map(s => keuzeknop('tijd', s, s ? s + ' seconden' : 'Geen klok', S.sec === s)).join('')}</div>
      </fieldset>`) + `
      <fieldset><legend>Rondes</legend>
        <div class="keuzes vink">${RONDES.map(r => keuzeknop('rondeKiezen', r.id, r.naam, S.ids.includes(r.id))).join('')}</div>
        <p class="hint">Tik op een ronde om die over te slaan.</p>
      </fieldset>`
      + (solo() ? '' : '<p>Geef elk team pen en papier. Lees de vragen voor of zet het scherm op tv. De antwoorden komen pas na elke ronde, dus iedereen kan meedoen.</p>'),
    knop('begin', 'Beginnen'),
  ],

  intro: () => {
    const metJoker = S.teams.map((team, i) => i).filter(i => S.teams[i].j < 0 || S.teams[i].j === S.r);
    const joker = solo() || S.ids.length < 2 || !metJoker.length ? '' : `
      <p>Wie zet hier de joker in? Dan tellen de punten van deze ronde dubbel. Dat mag één keer per quiz.</p>
      <div class="keuzes">${metJoker.map(i => keuzeknop('joker', i, naam(i), S.teams[i].j === S.r)).join('')}</div>`;
    return [`<div class="midden"><h2>${ronde().naam}</h2><p>${ronde().tekst}</p>${joker}</div>`, knop('eersteVraag', 'Eerste vraag')];
  },

  vraag: () => {
    const v = vraag(), gekozen = keuze();
    if (solo()) return [
      vraagkop(v.vraag) + antwoordlijst() + (gekozen ? `<p class="weetje" role="status">${esc(v.weetje)}</p>` : ''),
      gekozen ? knop('volgende', laatsteVraag() ? 'Naar je score' : 'Volgende vraag') : '',
    ];
    return [
      vraagkop(v.vraag) + (S.sec ? '<div class="tijd"><div></div></div><p id="tijd"></p>' : '') + (S.mc ? antwoordlijst() : ''),
      (S.q ? knop('vorige', 'Vorige', 'terug') : '') + knop('volgende', laatsteVraag() ? 'Pennen neer' : 'Volgende vraag'),
    ];
  },

  pauze: () => [
    `<div class="midden"><h2>Pennen neer!</h2><p>Ruil de blaadjes met een ander team. Daarna kijken jullie samen de antwoorden na.</p></div>`,
    knop('naarLaatsteVraag', 'Terug', 'terug') + knop('nakijken', 'Naar de antwoorden'),
  ],

  nakijk: () => {
    const v = vraag(), goed = v.antwoorden[0], letter = S.mc ? LETTERS[opties(v).indexOf(goed)] + '. ' : '';
    return [
      vraagkop(v.vraag) + (S.open ? antwoordblok(letter + goed, v.weetje) : ''),
      (S.q ? knop('vorigAntwoord', 'Vorige', 'terug') : '')
        + (S.open ? knop('volgendAntwoord', laatsteVraag() ? 'Punten invullen' : 'Volgende') : knop('toonAntwoord', 'Toon antwoord')),
    ];
  },

  punten: () => [
    `<h2>Hoeveel had iedereen goed?</h2>${S.teams.map((team, i) => `<div class="punt">
      <b>${esc(naam(i))}</b>
      <div class="teller">
        <button class="rondje" data-doe="puntEraf" data-i="${i}" aria-label="Punt eraf voor ${esc(naam(i))}">−</button>
        <output id="punten${i}">${team.s[S.r] || 0}</output>
        <button class="rondje" data-doe="puntErbij" data-i="${i}" aria-label="Punt erbij voor ${esc(naam(i))}">+</button>
      </div>${team.j === S.r ? '<small>Joker, telt dubbel</small>' : ''}</div>`).join('')}`,
    knop('naarLaatsteAntwoord', 'Terug', 'terug') + knop('puntenKlaar', 'Naar de stand'),
  ],

  stand: () => {
    const verder = knop('naStand', laatsteRonde() ? 'Naar de uitslag' : 'Volgende ronde');
    if (solo()) {
      const goed = goedInRonde(S.r), totaal = ronde().vragen.length;
      const tekst = oordeel(goed / totaal, [1, 'Een perfecte ronde.'], [.7, 'Dat gaat uitstekend.'], [.5, 'Een nette score.'], [0, 'De volgende ronde ligt je vast beter.']);
      return [`<div class="midden"><h2>${goed} van de ${totaal} goed</h2><p>${tekst}</p></div>`, verder];
    }
    return [
      `<div class="midden">${laatsteRonde() ? '<h2>De eindstand is bijna daar</h2><p>Nog één tik en je weet wie er wint.</p>' : '<h2>Tussenstand</h2>' + ranglijst()}</div>`,
      knop('naarPunten', 'Terug', 'terug') + verder,
    ];
  },

  schat: () => {
    const v = SCHATVRAGEN[S.schat], gelijk = koplopers();
    const wie = gelijk.length === 2 ? `${naam(gelijk[0].i)} en ${naam(gelijk[1].i)} staan gelijk.` : `Er staan ${gelijk.length} teams gelijk.`;
    const winnaar = `<p>Welk team zat het dichtst bij?</p><div class="keuzes">${gelijk.map(x => keuzeknop('schatWinnaar', x.i, naam(x.i), false)).join('')}</div>`;
    return [
      `<fieldset><p>${esc(wie)} Wie het dichtst bij het juiste getal zit, wint.</p></fieldset>${vraagkop(v.vraag)}`
        + (S.open ? `<fieldset>${antwoordblok(v.antwoord, v.weetje)}</fieldset>${winnaar}` : ''),
      !S.open ? knop('toonAntwoord', 'Toon antwoord') : S.schat < SCHATVRAGEN.length - 1 ? knop('nogEenSchatvraag', 'Weer gelijk, nog een vraag', 'terug') : '',
    ];
  },

  einde: () => {
    const opnieuw = knop('opnieuw', 'Naar het begin');
    if (solo()) {
      const goed = S.ids.reduce((n, _, r) => n + goedInRonde(r), 0), totaal = aantalVragen();
      const tekst = oordeel(goed / totaal, [.85, 'Jij kunt daar zo als gids aan de slag.'], [.6, 'Een sterke score. Je kent er duidelijk de weg.'], [.35, 'Een goed begin. Nog een keer gaan helpt vast.'], [0, 'Tijd om je koffer weer eens te pakken.']);
      return [`<div class="midden"><h1>${goed} van de ${totaal}</h1><p>${tekst}</p></div>`, opnieuw];
    }
    return [`<div class="midden"><h2>De winst gaat naar ${esc(naam(stand()[0].i))}!</h2><p>De verliezers trakteren op Vegemite.</p>${ranglijst()}</div>`, opnieuw];
  },
};

/* ---------- Tekenen ---------- */

const KLEIN = ['opzet', 'vraag', 'nakijk', 'punten', 'schat']; // hier staat het medaillon klein naast de titel
let vorigePlek = '';

// Wat er linksboven staat, en de twee regels naast het kleine medaillon
function opschrift() {
  const nummer = `Ronde ${S.r + 1} van ${S.ids.length}`;
  switch (S.scr) {
    case 'start': case 'einde': return [''];
    case 'opzet': return ['', `${aantalVragen()} vragen`, `In ${S.ids.length} ${S.ids.length === 1 ? 'ronde' : 'rondes'}`];
    case 'intro': return [nummer];
    case 'punten': return [ronde().naam, 'Punten tellen', nummer];
    case 'schat': return ['Beslissende vraag', 'Schatvraag', 'Wie zit er het dichtst bij?'];
    default: return [ronde().naam, `Vraag ${S.q + 1} van ${ronde().vragen.length}`, nummer];
  }
}

function tekenMedaillon() {
  const [bestand, alt] = ['start', 'opzet'].includes(S.scr) ? ['start', 'Een koala, een kaketoe en een kangoeroe voor een rode rots']
    : ['schat', 'einde'].includes(S.scr) ? ['einde', 'Een pad naar zee bij zonsondergang']
    : [ronde().id, ronde().alt];
  $('beeld').setAttribute('href', `beeld/${bestand}.jpg`);
  $('medaillon').setAttribute('aria-label', alt);
}

function toonGeluid() {
  document.body.classList.toggle('stil', !geluid);
  $('geluid').setAttribute('aria-label', geluid ? 'Geluid uitzetten' : 'Geluid aanzetten');
}

function teken() {
  const [inhoud, knoppen] = SCHERMEN[S.scr](), [waar, titel = '', regel = ''] = opschrift();
  document.body.dataset.scherm = S.scr;
  document.body.classList.toggle('klein', KLEIN.includes(S.scr));
  toonGeluid();
  $('inhoud').innerHTML = inhoud;
  $('knoppen').innerHTML = knoppen;
  $('waar').textContent = waar;
  $('stand').firstChild.textContent = titel;
  $('stand').lastChild.textContent = regel;
  $('stoppen').hidden = ['start', 'einde'].includes(S.scr);
  tekenMedaillon();

  const plek = [S.scr, S.r, S.q].join();
  if (vorigePlek && plek !== vorigePlek) {
    scrollTo(0, 0);
    $('inhoud').focus({ preventScroll: true });
  }
  vorigePlek = plek;
  meet();
  volgLetters();
  bewaar();
}

function ga(scherm, wijziging) {
  Object.assign(S, { scr: scherm, open: false }, wijziging);
  teken();
  startTijd();
  if (scherm === 'einde') { fanfare(); startVuurwerk() } else stopVuurwerk();
}

function bewaar() {
  if (!['start', 'opzet'].includes(S.scr)) schrijf('spel', S.scr === 'einde' ? null : S);
}

/* ---------- Passend maken ---------- */

// Een kop die niet past, bijvoorbeeld door grote letters op de telefoon, krimpt tot hij past.
function meet() {
  for (const kop of document.querySelectorAll('.midden h1, .midden h2, .kop, legend')) {
    kop.style.fontSize = '';
    for (let i = 0; i < 4 && kop.scrollWidth > kop.clientWidth + 1; i++)
      kop.style.fontSize = parseFloat(kop.style.fontSize || getComputedStyle(kop).fontSize) * kop.clientWidth / kop.scrollWidth * .98 + 'px';
  }
  document.body.classList.toggle('lang', document.documentElement.scrollHeight > innerHeight + 2);
}

// Grote letters gaan op een telefoon soms pas na het laden aan. Meet dan opnieuw.
const letters = window.ResizeObserver && new ResizeObserver(meet);
function volgLetters() {
  letters?.disconnect();
  document.querySelectorAll('.midden h1, .midden h2, .midden p, .kop').forEach(e => letters?.observe(e));
}

// Een iPhone geeft een app op het beginscherm te weinig hoogte. Vul daar het hele scherm.
function vulScherm() {
  const tekort = screen.height - innerHeight, html = document.documentElement;
  const hoogte = navigator.standalone && innerWidth === screen.width && tekort < 120 ? screen.height + 'px' : '';
  html.style.height = document.body.style.height = hoogte;
  html.style.setProperty('--scherm', hoogte || 'auto');
}

addEventListener('resize', () => { vulScherm(); meet() });
document.fonts?.ready.then(meet);

/* ---------- Tijd per vraag ---------- */

let klok;
function startTijd() {
  clearInterval(klok);
  if (S.scr !== 'vraag' || solo() || !S.sec) return;
  const begin = Date.now();
  let vorige = S.sec;
  const loop = () => {
    const over = Math.max(0, S.sec - (Date.now() - begin) / 1000), heel = Math.ceil(over);
    document.querySelector('.tijd div').style.transform = `scaleX(${over / S.sec})`;
    $('tijd').textContent = heel ? `Nog ${heel} ${heel === 1 ? 'seconde' : 'seconden'}` : 'De tijd is om';
    if (heel === vorige) return;
    vorige = heel;
    if (!heel) { toon(330, 0, .6, .1); clearInterval(klok) } else if (heel < 6) toon(880, 0, .08, .05);
  };
  loop();
  klok = setInterval(loop, 100);
}

/* ---------- Vuurwerk ---------- */

const doek = $('vuurwerk'), pen = doek.getContext('2d');
const KLEUREN = ['#ffd12e', '#ff5a48', '#9be7d8', '#fffdf7', '#ff9fc0'];
let beeldje = 0, vonken = [];

function pijl() {
  const x = innerWidth * (.08 + Math.random() * .84), y = innerHeight * (.06 + Math.random() * .5);
  const kleur = KLEUREN[Math.floor(Math.random() * KLEUREN.length)];
  for (let i = 0; i < 46; i++) {
    const hoek = i / 46 * 2 * Math.PI, vaart = (i % 2 ? 2.1 : 3.5) * (.85 + Math.random() * .3);
    vonken.push({ x, y, dx: Math.cos(hoek) * vaart, dy: Math.sin(hoek) * vaart, licht: 1, kleur });
  }
}

function startVuurwerk() {
  if (beeldje || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let vorige = 0, wacht = 50;
  const stap = nu => {
    const dt = vorige ? Math.min(3, (nu - vorige) / 16.7) : 1, schaal = Math.min(2, devicePixelRatio || 1);
    vorige = nu;
    if (doek.width !== Math.round(innerWidth * schaal) || doek.height !== Math.round(innerHeight * schaal)) {
      doek.width = Math.round(innerWidth * schaal);
      doek.height = Math.round(innerHeight * schaal);
    }
    pen.setTransform(schaal, 0, 0, schaal, 0, 0);
    pen.clearRect(0, 0, innerWidth, innerHeight);
    if ((wacht -= dt) < 0) { pijl(); wacht = 24 + Math.random() * 30 }
    for (const v of vonken) {
      v.x += v.dx * dt;
      v.y += v.dy * dt;
      v.dy += .035 * dt;
      v.dx *= .985;
      v.licht -= .013 * dt;
      pen.globalAlpha = Math.max(0, v.licht);
      pen.fillStyle = v.kleur;
      pen.beginPath();
      pen.arc(v.x, v.y, 2.6, 0, 7);
      pen.fill();
    }
    vonken = vonken.filter(v => v.licht > 0);
    beeldje = requestAnimationFrame(stap);
  };
  beeldje = requestAnimationFrame(stap);
}

function stopVuurwerk() {
  cancelAnimationFrame(beeldje);
  beeldje = 0;
  vonken = [];
  doek.width = 0;
}

/* ---------- Knoppen ---------- */

function telPunt(i, erbij) {
  const team = S.teams[i], punt = Math.max(0, Math.min(ronde().vragen.length, (team.s[S.r] || 0) + erbij));
  team.s[S.r] = punt;
  $('punten' + i).textContent = punt;
  toon(500 + punt * 50, 0, .06, .05);
  bewaar();
}

// Elke knop heeft data-doe met de naam van een van deze acties
const ACTIES = {
  hervat() { S = bewaard; bewaard = null; ga(S.scr, { open: S.open }) },
  teams() {
    const namen = lees('teams', []);
    S = nieuwSpel('teams');
    if (namen.length > 1) S.teams = namen.slice(0, 8).map(n => nieuwTeam(String(n)));
    ga('opzet');
  },
  solo() { S = nieuwSpel('solo'); ga('opzet') },

  teamErbij() { S.teams.push(nieuwTeam()); teken(); $('team' + (S.teams.length - 1)).focus() },
  teamWeg({ i }) { S.teams.splice(i, 1); teken() },
  meerkeuze({ x }) { S.mc = Boolean(x); teken() },
  tijd({ x }) { S.sec = Number(x); teken() },
  rondeKiezen({ x }) {
    const ids = RONDES.map(r => r.id).filter(id => S.ids.includes(id) !== (id === x));
    if (ids.length) S.ids = ids;
    teken();
  },
  begin() {
    if (!solo()) schrijf('teams', S.teams.map(team => team.n));
    tik();
    ga('intro', { r: 0, q: 0 });
  },
  joker({ x }) { const team = S.teams[x]; team.j = team.j === S.r ? -1 : S.r; teken() },

  eersteVraag() { tik(); ga('vraag', { q: 0 }) },
  vorige() { ga('vraag', { q: S.q - 1 }) },
  volgende() { tik(); if (laatsteVraag()) ga(solo() ? 'stand' : 'pauze'); else ga('vraag', { q: S.q + 1 }) },
  naarLaatsteVraag() { ga('vraag') },
  kies({ x }) {
    S.keus[S.ids[S.r] + S.q] = x;
    teken();
    if (x === vraag().antwoorden[0]) goedGeluid(); else foutGeluid();
    $('k-volgende').focus({ preventScroll: true });
    document.querySelector('.weetje').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  },

  nakijken() { ga('nakijk', { q: 0 }) },
  toonAntwoord() { S.open = true; teken(); toon(523, 0, .12); toon(784, .1, .3) },
  vorigAntwoord() { ga('nakijk', { q: S.q - 1, open: true }) },
  volgendAntwoord() { if (laatsteVraag()) ga('punten'); else ga('nakijk', { q: S.q + 1 }) },
  naarLaatsteAntwoord() { ga('nakijk', { q: ronde().vragen.length - 1, open: true }) },

  puntEraf({ i }) { telPunt(i, -1) },
  puntErbij({ i }) { telPunt(i, 1) },
  puntenKlaar() { S.teams.forEach(team => { team.s[S.r] ??= 0 }); ga('stand') },
  naarPunten() { ga('punten') },
  naStand() {
    if (!laatsteRonde()) { tik(); ga('intro', { r: S.r + 1, q: 0 }) }
    else if (!solo() && koplopers().length > 1) ga('schat', { schat: 0, win: -1 });
    else ga('einde');
  },
  nogEenSchatvraag() { ga('schat', { schat: S.schat + 1 }) },
  schatWinnaar({ x }) { ga('einde', { win: Number(x) }) },
  opnieuw() { stil(); bewaard = null; S = nieuwSpel('teams'); ga('start') },
};

$('blad').addEventListener('click', e => {
  const knop = e.target.closest('[data-doe]');
  if (knop) ACTIES[knop.dataset.doe](knop.dataset);
});
$('blad').addEventListener('input', e => { S.teams[e.target.dataset.i].n = e.target.value });

$('stoppen').addEventListener('click', () => {
  bewaard = S.scr === 'opzet' ? null : S;
  S = nieuwSpel('teams');
  ga('start');
});
$('geluid').addEventListener('click', () => {
  geluid = !geluid;
  schrijf('geluid', geluid);
  if (geluid) toon(784, 0, .2); else stil();
  toonGeluid();
});

// Met de pijltjestoetsen blader je op een laptop of tv
addEventListener('keydown', e => {
  if (e.target.matches('input') || e.metaKey || e.ctrlKey || e.altKey) return;
  const knop = { ArrowRight: '.verder', ArrowLeft: '.terug:not(#k-nogEenSchatvraag)' }[e.key];
  if (knop) document.querySelector(`footer ${knop}`)?.click();
});

/* ---------- Starten ---------- */

function begin(vorig) {
  if (geldig(vorig?.S)) {
    S = vorig.S;
    bewaard = geldig(vorig.bewaard) ? vorig.bewaard : null;
  } else {
    const spel = lees('spel', null);
    bewaard = geldig(spel) ? spel : null;
  }
  vulScherm();
  teken();
  startTijd();
}

// In Claude blijft een lopend spel staan als er een nieuwe versie komt. Elders bestaat dit niet.
const claude = window.claude?.hot;
claude?.snapshot?.(() => ({ S, bewaard }));
if (claude?.ready) claude.ready(begin); else begin(claude?.data);
