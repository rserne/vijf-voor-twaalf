# Ondersteboven

Een quiz over de groepsreis door Australië van 1 tot en met 29 oktober 2026, met zes rondes van acht vragen en in Tasmanië een extra vraag over ons lied.

De feiten over de reis komen uit AustralieApp. De voorreis en eigen boekingen komen niet aan bod, zodat elke reisgenoot kan meedoen. Namen van reisgenoten horen hier niet, want de repo is openbaar.

- Je speelt alleen en krijgt 20 seconden per vraag. Is de tijd om, dan telt de vraag als fout
- Na elk antwoord zie je meteen of het goed is, met een weetje erbij. De klok staat dan stil
- Aan het eind zie je je score en je totale tijd, en kun je de uitslag delen
- Je kunt rondes overslaan en een onderbroken spel later afmaken
- Installeerbaar als app en speelbaar zonder internet

## Op je iPhone zetten

Open de pagina in Safari, tik op Deel en kies Zet op beginscherm.

## Bestanden

| Bestand | Wat erin staat |
|---|---|
| `vragen.js` | Alle vragen, met bovenin uitleg over de vorm |
| `beeld/` | Per ronde een brede tekening met de naam van de ronde, plus `start`. De plaatjes bij de vragen heten `vraag-` met de naam erachter. Het onderwerp staat rechts |
| `app.js` | De code van het spel |
| `app.css` | De opmaak, met bovenin de kleuren per ronde |
| `index.html` | Het skelet van de pagina |
| `bijwerken.js` en `sw.js` | Offline spelen en de melding bij een nieuwe versie |

Er is geen bouwstap en er zijn geen bibliotheken. Een lopend spel staat in de browser van de speler (`localStorage`).

## Aanpassen

De tijd per vraag staat bovenin `app.js`, in `SECONDEN`. Daar staat ook `ZILVER`, het deel van een ronde dat je goed moet hebben voor een zilveren postzegel. Met alles goed is hij van goud, met minder van brons en met nul goed krijg je er geen. Elk spel begint met een leeg vel. Verandert het adres van de quiz, pas dan ook `og:image` in `index.html` aan.

## Een nieuwe versie uitbrengen

Hoog het versienummer op in `sw.js` en in `<meta name="versie">` in `index.html`. Beide nummers moeten gelijk zijn. Zet een nieuw bestand ook in de lijst `BESTANDEN` in `sw.js`. De app op de telefoon ziet de update bij het openen en toont een knop om bij te werken.

## Lokaal draaien

Lokaal draaien kan met `python3 -m http.server`.

## Herkomst

De tekeningen komen uit AustralieApp. De lettertypen League Gothic en Figtree vallen onder de SIL Open Font License, zie de map `fonts`.
