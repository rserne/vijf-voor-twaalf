// Zorgt dat de app zonder internet werkt en meldt wanneer er een nieuwe versie is. Zie ook sw.js.

const VERSIE = document.querySelector('meta[name=versie]').content;
const melding = document.getElementById('update'), knop = melding.querySelector('button');
let sw, wachtende, bezig = false, laatst = 0;
try { sw = navigator.serviceWorker } catch { /* niet toegestaan, bijvoorbeeld binnen Claude */ }

const versieVan = worker => new Promise(klaar => {
  const kanaal = new MessageChannel();
  kanaal.port1.onmessage = e => klaar(e.data);
  worker.postMessage('versie', [kanaal.port2]);
  setTimeout(klaar, 2000);
});

// Heeft deze pagina de nieuwe versie al, dan mag de wachtende worker stil aan de slag. Anders komt de melding.
async function nieuwe(worker) {
  if (await versieVan(worker) === VERSIE) return worker.postMessage('neem over');
  wachtende = worker;
  melding.hidden = false;
}

knop.addEventListener('click', () => {
  knop.disabled = bezig = true;
  knop.textContent = 'Bezig';
  wachtende.postMessage('neem over');
  setTimeout(() => location.reload(), 4000);
});

sw?.addEventListener('controllerchange', () => { if (bezig) location.reload() });

sw?.register('sw.js', { updateViaCache: 'none' }).then(registratie => {
  const volg = worker => worker?.addEventListener('statechange', () => {
    if (worker.state === 'installed' && sw.controller) nieuwe(worker);
  });
  const kijk = () => {
    if (document.hidden || Date.now() - laatst < 15000) return;
    laatst = Date.now();
    registratie.update().catch(() => {});
  };
  if (registratie.waiting && sw.controller) nieuwe(registratie.waiting);
  volg(registratie.installing);
  registratie.addEventListener('updatefound', () => volg(registratie.installing));
  kijk();
  document.addEventListener('visibilitychange', kijk);
  for (const moment of ['pageshow', 'online']) addEventListener(moment, kijk);
  setInterval(kijk, 600000);
}).catch(() => {});
