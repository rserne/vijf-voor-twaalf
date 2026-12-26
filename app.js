// Ondersteboven, de code. De vragen staan in vragen.js, de opmaak in app.css.
import { RONDES } from './vragen.js';

const SECONDEN = 20; // de tijd per vraag
const ZILVER = .75;  // welk deel van een ronde je goed moet hebben voor een zilveren postzegel
const LETTERS = 'ABCDEF';

const $ = id => document.getElementById(id);
const esc = tekst => String(tekst).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* ---------- Opslag ---------- */

function lees(sleutel, anders) {
  try { return JSON.parse(localStorage.getItem('odb.' + sleutel)) ?? anders } catch { return anders }
}
function schrijf(sleutel, waarde) {
  try { localStorage.setItem('odb.' + sleutel, JSON.stringify(waarde)) } catch { /* dan maar niet */ }
}

/* ---------- Het spel ---------- */

const nieuwSpel = () => ({
  v: 3,
  scherm: 'start',  // zie SCHERMEN
  ids: RONDES.map(r => r.id),
  r: 0, q: 0,       // welke ronde en welke vraag
  antwoorden: {},   // per vraag { tekst, ms }, zonder tekst als de tijd om was
  verstreken: 0,    // milliseconden in de vraag die nu openstaat
});

let S = nieuwSpel();
let bewaard = null; // een onderbroken spel
const geldig = spel => spel?.v === 3 && spel.ids?.length && spel.ids.every(id => RONDES.some(r => r.id === id));

const ronde = (r = S.r) => RONDES.find(x => x.id === S.ids[r]);
const vraag = () => ronde().vragen[S.q];
const laatsteVraag = () => S.q === ronde().vragen.length - 1;
const laatsteRonde = () => S.r === S.ids.length - 1;
const antwoord = (r = S.r, q = S.q) => S.antwoorden[S.ids[r] + q];

// De uitslag van een ronde, of van een lijst rondes samen
function uitslag(rondes = S.ids.keys()) {
  const som = { goed: 0, totaal: 0, ms: 0 };
  for (const r of rondes) ronde(r).vragen.forEach((v, q) => {
    som.totaal++;
    som.goed += antwoord(r, q)?.tekst === v.antwoorden[0];
    som.ms += antwoord(r, q)?.ms ?? 0;
  });
  return som;
}

const aantal = (n, enkel, meer) => `${n} ${n === 1 ? enkel : meer}`;
function duur(ms) {
  const totaal = Math.round(ms / 1000), minuten = Math.floor(totaal / 60), seconden = totaal % 60;
  return [minuten && aantal(minuten, 'minuut', 'minuten'), (seconden || !minuten) && aantal(seconden, 'seconde', 'seconden')].filter(Boolean).join(' en ');
}

// Getallen staan op volgorde. De rest is gehusseld, bij dezelfde vraag altijd op dezelfde manier.
function opties({ vraag, antwoorden }) {
  const getal = tekst => parseInt(tekst.replace('.', ''));
  if (antwoorden.every(a => /^\d/.test(a))) return [...antwoorden].sort((a, b) => getal(a) - getal(b));
  const plek = tekst => [...vraag + tekst].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  return [...antwoorden].sort((a, b) => plek(a) - plek(b));
}

/* ---------- Postzegels ---------- */

// Elk spel begint met een leeg vel, met een vakje voor elke ronde die je speelt
const zilverVanaf = () => Math.ceil(ronde().vragen.length * ZILVER);

// Alles goed is goud, een groot deel goed is zilver en alles daaronder is brons. Bij nul goed krijg je niets.
function metaal(r = S.r) {
  const { goed, totaal } = uitslag([r]);
  return !goed ? '' : goed === totaal ? 'goud' : goed >= totaal * ZILVER ? 'zilver' : 'brons';
}

// Bijvoorbeeld '2 gouden, 3 zilveren en 1 bronzen postzegel', of niets als je er geen hebt
function zegelLijst() {
  const alle = S.ids.map((_, r) => metaal(r));
  const delen = ['goud', 'zilver', 'brons'].map(soort => [alle.filter(m => m === soort).length, soort]).filter(([n]) => n);
  const tekst = delen.map(([n, soort]) => `${n} ${{ goud: 'gouden', zilver: 'zilveren', brons: 'bronzen' }[soort]}`);
  const laatste = tekst.pop();
  return laatste ? `${tekst.length ? tekst.join(', ') + ' en ' : ''}${laatste} ${delen.at(-1)[0] === 1 ? 'postzegel' : 'postzegels'}` : '';
}

// Een postzegel van 120 bij 150, met tandjes van 10 breed
const TANDEN = (() => {
  const zijde = (n, dx, dy) => `l${1.7 * dx} ${1.7 * dy}a3.3 3.3 0 0 0 ${6.6 * dx} ${6.6 * dy}l${1.7 * dx} ${1.7 * dy}`.repeat(n);
  return `M0 0${zijde(12, 1, 0)}${zijde(15, 0, 1)}${zijde(12, -1, 0)}${zijde(15, 0, -1)}z`;
})();

function zegel(r, kolommen) {
  const { id, naam, plek } = ronde(r), { goed } = uitslag([r]);
  const breed = 1942 * 102 / 809; // de tekeningen zijn 1942 bij 809, op de zegel zijn ze 102 hoog
  const plaats = `translate(${r % kolommen * 134} ${Math.floor(r / kolommen) * 164}) rotate(${[-2, 1.5, -1, 1.5, -1, 2][r % 6]} 60 75)`;
  const tekst = `<text class="naam" x="60" y="134">${naam}</text>`;
  if (!goed) return `<g class="leeg" transform="${plaats}"><rect x="2" y="2" width="116" height="146"/>${tekst}</g>`;
  return `<g transform="${plaats}"><g class="zegel${r === S.r ? ' nieuw' : ''}">
    <path class="schaduw" d="${TANDEN}" transform="translate(2 3)"/><path fill="url(#${metaal(r)})" d="${TANDEN}"/>
    <svg x="9" y="9" width="102" height="102"><image href="beeld/${id}.jpg" x="${-plek / 100 * (breed - 102)}" width="${breed}" height="102"/></svg>
    <text class="waarde" x="16" y="38">${goed}</text>${tekst}</g></g>`;
}

// Het papier glanst in de kleur van het metaal, met een lichte baan en een donkere hoek
const GLANS = Object.entries({
  goud: ['#ffb61e', '#ffd266', '#f09c0c'],
  zilver: ['#c2c1bf', '#ecebe9', '#a9a8a6'],
  brons: ['#cd8248', '#e6a570', '#b06a35'],
}).map(([soort, [vlak, licht, donker]]) => `<linearGradient id="${soort}" x2="1" y2="1">${
  [[.3, vlak], [.3, licht], [.48, licht], [.48, vlak], [.78, vlak], [.78, donker]].map(([plek, kleur]) => `<stop offset="${plek}" stop-color="${kleur}"/>`).join('')
}</linearGradient>`).join('');

function tekenVel() {
  const n = S.ids.length, kolommen = n === 4 ? 2 : Math.min(n, 3);
  $('vel').innerHTML = GLANS + S.ids.map((_, r) => zegel(r, kolommen)).join('');
  $('vel').setAttribute('viewBox', `-8 -8 ${kolommen * 134 + 2} ${Math.ceil(n / kolommen) * 164 + 2}`);
  $('vel').setAttribute('aria-label', `Je vel met ${zegelLijst() || 'nog geen postzegels'}`);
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
const stempel = () => { toon(120, .5, .12, .16, 'square'); toon(784, .62); toon(1047, .72, .3) };
const foutGeluid = () => toon(180, 0, .35, .09, 'sawtooth');
const fanfare = () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i, alle) => toon(f, .3 + i * .16, i === alle.length - 1 ? 1.2 : .3, .09));

/* ---------- Schermen ---------- */

const knop = (doe, tekst, soort = 'verder') => `<button id="k-${doe}" class="${soort}" data-doe="${doe}">${tekst}</button>`;
const affiche = inhoud => `<div class="affiche">${inhoud}</div>`;

function antwoordlijst() {
  const gegeven = antwoord(), goed = vraag().antwoorden[0];
  const regels = opties(vraag()).map((tekst, i) => {
    const kleur = !gegeven ? '' : tekst === goed ? 'goed' : tekst === gegeven.tekst ? 'fout' : 'weg';
    const label = { goed: '<em>Goed</em>', fout: '<em>Jouw keuze</em>' }[kleur] ?? '';
    return `<li><button class="optie ${kleur}" data-doe="kies" data-x="${esc(tekst)}"${gegeven ? ' disabled' : ''}><i>${LETTERS[i]}</i><span>${esc(tekst)}</span>${label}</button></li>`;
  });
  return `<ol class="opties">${regels.join('')}</ol>`;
}

// Elk scherm geeft de inhoud en de knoppen eronder
const SCHERMEN = {
  start: () => [
    affiche(`<h1 class="regel">Ondersteboven</h1><p>De quiz over onze reis door Australië. Je krijgt ${SECONDEN} seconden per vraag.</p>`),
    (bewaard ? knop('hervat', 'Verder spelen') : '') + knop('nieuw', bewaard ? 'Opnieuw beginnen' : 'Beginnen', bewaard ? 'anders' : 'verder') + knop('kiesRondes', 'Rondes kiezen', 'anders'),
  ],

  rondes: () => [
    `<h2 class="vraag">Welke rondes speel je?</h2><p>Tik op een ronde om die over te slaan.</p>
    <div class="keuzes">${RONDES.map(r => `<button data-doe="ronde" data-x="${r.id}" aria-pressed="${S.ids.includes(r.id)}">${r.naam}</button>`).join('')}</div>`,
    knop('begin', 'Beginnen'),
  ],

  intro: () => [affiche(`<h1>${ronde().naam}</h1><p>${ronde().tekst}</p><p>Vanaf ${zilverVanaf()} goed krijg je een zilveren postzegel, met alles goed een gouden.</p>`), knop('eersteVraag', 'Eerste vraag')],

  vraag: () => {
    const gegeven = antwoord();
    return [
      `<h2 class="vraag">${esc(vraag().vraag)}</h2>${antwoordlijst()}`
        + (gegeven ? `<p class="weetje">${esc(vraag().weetje)}</p>` : ''),
      gegeven ? knop('volgende', laatsteVraag() ? 'Naar je score' : 'Volgende vraag') : '',
    ];
  },

  tussenstand: () => {
    const { goed, totaal, ms } = uitslag([S.r]);
    const tekst = {
      goud: 'Alles goed, dus je krijgt de gouden postzegel.',
      zilver: 'De zilveren postzegel is voor jou.',
      brons: `De bronzen postzegel is voor jou. Vanaf ${zilverVanaf()} goed krijg je zilver.`,
    }[metaal()] ?? 'Dit vakje op je vel blijft leeg.';
    return [
      affiche(`<h1 class="regel">${goed} van de ${totaal}</h1><p>Je had er ${duur(ms)} voor nodig. ${tekst}</p>`),
      knop('verder', 'Volgende ronde'),
    ];
  },

  einde: () => {
    const { goed, totaal, ms } = uitslag();
    const zegels = zegelLijst();
    const tekst = zegels ? `Je hebt ${zegels} verdiend.` : 'Je vel is leeg gebleven.';
    return [
      affiche(`<h1 class="regel">${goed} van de ${totaal}</h1><p class="duur">in ${duur(ms)}</p><p>${tekst}</p>`),
      knop('deel', 'Deel je uitslag') + knop('opnieuw', 'Naar het begin', 'anders'),
    ];
  },
};

/* ---------- Tekenen ---------- */

const STROOK = ['rondes', 'vraag'];     // hier is de tekening een lage strook boven de inhoud
const ALBUM = ['tussenstand', 'einde']; // hier staat het vel met postzegels in plaats van een tekening
let vorigePlek = '';

// De regel onder de tekening, en de twee regels in de strook. Bij een vraag staat onder de tekening de tijd.
function opschrift() {
  const alles = aantal(uitslag().totaal, 'vraag', 'vragen'), rondes = `in ${aantal(S.ids.length, 'ronde', 'rondes')}`;
  switch (S.scherm) {
    case 'start': return [`${alles} ${rondes}`];
    case 'rondes': return ['', alles, rondes];
    case 'intro': return [`Ronde ${S.r + 1} van ${S.ids.length}`];
    case 'vraag': return ['', `Vraag ${S.q + 1}`, `van ${ronde().vragen.length}`];
    case 'tussenstand': return [ronde().naam];
    case 'einde': return ['Je uitslag'];
  }
}

function tekenBeeld() {
  const album = ALBUM.includes(S.scherm), html = document.documentElement;
  const { plaatje, alt: uitleg } = S.scherm === 'vraag' ? vraag() : {};
  const { id, alt, plek } = ['start', 'rondes'].includes(S.scherm) ? { id: 'start', alt: 'Een koala, een kaketoe en een kangoeroe voor een rode rots', plek: 82.5 } : ronde();
  html.dataset.beeld = S.scherm === 'einde' ? 'einde' : id;
  html.style.setProperty('--plek', plek + '%');
  document.body.classList.toggle('album', album);
  document.body.classList.toggle('plaat', !!plaatje);
  if (album) tekenVel();
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(html).getPropertyValue('--vlak').trim();
  const nieuw = plaatje ? { src: `beeld/vraag-${plaatje}.jpg`, alt: uitleg } : { src: `beeld/${id}.jpg`, alt };
  if ($('beeld').alt !== nieuw.alt) Object.assign($('beeld'), nieuw);
  // de plaatjes van deze ronde alvast ophalen, zodat ze er staan als de tijd gaat lopen
  if (S.scherm === 'intro') for (const v of ronde().vragen) if (v.plaatje) new Image().src = `beeld/vraag-${v.plaatje}.jpg`;
}

function toonGeluid() {
  document.body.classList.toggle('stil', !geluid);
  $('geluid').setAttribute('aria-label', geluid ? 'Geluid uitzetten' : 'Geluid aanzetten');
}

function teken() {
  const [inhoud, knoppen] = SCHERMEN[S.scherm](), [waar, titel = '', regel = ''] = opschrift();
  document.body.dataset.scherm = S.scherm;
  document.body.classList.toggle('strook', STROOK.includes(S.scherm));
  toonGeluid();
  $('inhoud').innerHTML = inhoud;
  $('knoppen').innerHTML = knoppen;
  $('waar').textContent = waar;
  $('stand').firstChild.textContent = titel;
  $('stand').lastChild.textContent = regel;
  $('stoppen').hidden = ['start', 'einde'].includes(S.scherm);
  tekenBeeld();

  const plek = [S.scherm, S.r, S.q].join();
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
  Object.assign(S, { scherm }, wijziging);
  teken();
  loopTijd();
  if (ALBUM.includes(scherm) && metaal()) stempel();
  if (scherm === 'einde') { fanfare(); startVuurwerk() } else stopVuurwerk();
}

function bewaar() {
  if (!['start', 'rondes'].includes(S.scherm)) schrijf('spel', S.scherm === 'einde' ? null : S);
}

/* ---------- Passend maken ---------- */

// Een kop die niet past, bijvoorbeeld door grote letters op de telefoon, krimpt tot hij past.
function meet() {
  for (const kop of document.querySelectorAll('.affiche h1')) {
    kop.style.fontSize = '';
    for (let i = 0; i < 4 && kop.scrollWidth > kop.clientWidth + 1; i++)
      kop.style.fontSize = parseFloat(kop.style.fontSize || getComputedStyle(kop).fontSize) * kop.clientWidth / kop.scrollWidth * .98 + 'px';
  }
  document.body.classList.remove('lang');
  document.body.classList.toggle('lang', document.documentElement.scrollHeight > innerHeight + 2);
}

// Grote letters gaan op een telefoon soms pas na het laden aan. Meet dan opnieuw.
const letters = window.ResizeObserver && new ResizeObserver(meet);
function volgLetters() {
  letters?.disconnect();
  document.querySelectorAll('.affiche > *').forEach(e => letters?.observe(e));
}

// Een iPhone geeft een app op het beginscherm te weinig hoogte. Vul daar het hele scherm.
function vulScherm() {
  const tekort = screen.height - innerHeight;
  const hoogte = navigator.standalone && innerWidth === screen.width && tekort < 120 ? screen.height + 'px' : '';
  document.documentElement.style.height = document.body.style.height = hoogte;
}

addEventListener('resize', () => { vulScherm(); meet() });
document.fonts?.addEventListener('loadingdone', meet);

/* ---------- Tijd per vraag ---------- */

let klok;

// Loopt zolang de vraag openstaat. Na een onderbreking gaat de tijd verder waar hij was.
function loopTijd() {
  clearInterval(klok);
  if (S.scherm !== 'vraag') return;
  if (antwoord()) return toonTijd(antwoord());
  const begin = Date.now() - S.verstreken;
  let vorige = Infinity;
  const loop = () => {
    S.verstreken = Math.min(SECONDEN * 1000, Date.now() - begin);
    const over = SECONDEN - S.verstreken / 1000, heel = Math.ceil(over);
    if (!heel) return beantwoord(undefined);
    $('tijd').firstChild.style.transform = `scaleX(${over / SECONDEN})`;
    if (heel === vorige) return;
    if (heel <= 5 && vorige !== Infinity) toon(880, 0, .08, .05);
    vorige = heel;
    $('waar').textContent = `Nog ${aantal(heel, 'seconde', 'seconden')}`;
    $('tijd').classList.toggle('bijna', heel <= 5);
    bewaar();
  };
  loop();
  klok = setInterval(loop, 100);
}

function toonTijd({ tekst, ms }) {
  $('tijd').firstChild.style.transform = `scaleX(${1 - ms / 1000 / SECONDEN})`;
  $('waar').textContent = tekst ? `In ${duur(ms)}` : 'De tijd is om';
}

// Zonder tekst is de tijd om. Dat telt als fout.
function beantwoord(tekst) {
  clearInterval(klok);
  S.antwoorden[S.ids[S.r] + S.q] = { tekst, ms: S.verstreken };
  S.verstreken = 0;
  teken();
  loopTijd();
  if (tekst === vraag().antwoorden[0]) goedGeluid(); else foutGeluid();
  $('k-volgende').focus({ preventScroll: true });
  document.querySelector('.weetje').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* ---------- Delen ---------- */

// Opent het deelvenster van de telefoon. Kan dat niet, dan gaat de uitslag naar het klembord.
async function deel(knop) {
  const { goed, totaal, ms } = uitslag();
  const zegels = zegelLijst();
  const text = `Ik had ${goed} van de ${totaal} vragen goed in Ondersteboven, de quiz over onze reis door Australië. Ik deed er ${duur(ms)} over${zegels ? ` en verdiende ${zegels}` : ''}.`;
  try {
    return await navigator.share({ text });
  } catch (fout) {
    if (fout.name === 'AbortError') return; // zelf weggetikt
  }
  try {
    await navigator.clipboard.writeText(text);
    knop.textContent = 'Uitslag gekopieerd';
  } catch {
    knop.textContent = 'Delen lukt hier niet';
  }
}

/* ---------- Vuurwerk ---------- */

const doek = $('vuurwerk'), pen = doek.getContext('2d');
const KLEUREN = ['#ffb61e', '#ff4a26', '#22b8ad', '#fff6e0', '#e0218a'];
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

// Elke knop heeft data-doe met de naam van een van deze acties
const ACTIES = {
  hervat() { S = bewaard; bewaard = null; ga(S.scherm) },
  nieuw() { S = nieuwSpel(); ACTIES.begin() },
  kiesRondes() { S = nieuwSpel(); ga('rondes') },
  ronde({ x }) {
    const ids = RONDES.map(r => r.id).filter(id => S.ids.includes(id) !== (id === x));
    if (ids.length) S.ids = ids;
    teken();
  },
  begin() { bewaard = null; tik(); ga('intro') },
  eersteVraag() { tik(); ga('vraag') },
  kies({ x }) { beantwoord(x) },
  volgende() {
    tik();
    if (!laatsteVraag()) ga('vraag', { q: S.q + 1 });
    else ga(laatsteRonde() ? 'einde' : 'tussenstand');
  },
  verder() { tik(); ga('intro', { r: S.r + 1, q: 0 }) },
  deel(_, knop) { deel(knop) },
  opnieuw() { stil(); S = nieuwSpel(); ga('start') },
};

$('blad').addEventListener('click', e => {
  const knop = e.target.closest('[data-doe]');
  if (knop) ACTIES[knop.dataset.doe](knop.dataset, knop);
});

$('stoppen').addEventListener('click', () => {
  if (S.scherm !== 'rondes') bewaard = S;
  S = nieuwSpel();
  ga('start');
});
$('geluid').addEventListener('click', () => {
  geluid = !geluid;
  schrijf('geluid', geluid);
  if (geluid) toon(784, 0, .2); else stil();
  toonGeluid();
});

// Op een laptop kies je met A tot en met D en ga je verder met de pijl naar rechts
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const plek = LETTERS.indexOf(e.key.toUpperCase());
  if (e.key === 'ArrowRight') document.querySelector('footer .verder:not(#k-deel)')?.click();
  else if (plek >= 0 && S.scherm === 'vraag') document.querySelectorAll('.optie')[plek]?.click();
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
  loopTijd();
}

// In Claude blijft een lopend spel staan als er een nieuwe versie komt. Elders bestaat dit niet.
const claude = window.claude?.hot;
claude?.snapshot?.(() => ({ S, bewaard }));
if (claude?.ready) claude.ready(begin); else begin(claude?.data);
