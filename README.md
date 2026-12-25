# Ondersteboven

Een feestelijke pubquiz over Australië, met zes rondes van acht vragen.

- Met teams speel je op één scherm, met pen en papier. De antwoorden komen pas na elke ronde, dus iedereen kan meedoen
- Alleen spelen kan ook, dan zie je na elk antwoord meteen of het goed is
- Je kiest zelf de rondes, meerkeuze of open vragen en de tijd per vraag
- Elk team mag één keer een joker inzetten, en bij een gelijke stand beslist een schatvraag
- Installeerbaar als app en speelbaar zonder internet

## Op je iPhone zetten

Open de pagina in Safari, tik op Deel en kies Zet op beginscherm.

## Bestanden

| Bestand | Wat erin staat |
|---|---|
| `vragen.js` | Alle vragen, met bovenin uitleg over de vorm |
| `beeld/` | Per ronde een vierkant beeld met de naam van de ronde, plus `start` en `einde` |
| `app.js` | De code van het spel |
| `app.css` | De opmaak |
| `index.html` | Het skelet van de pagina, met het medaillon |
| `bijwerken.js` en `sw.js` | Offline spelen en de melding bij een nieuwe versie |

Er is geen bouwstap en er zijn geen bibliotheken. Een lopend spel staat in de browser van de speler (`localStorage`).

## Een nieuwe versie uitbrengen

Hoog het versienummer op in `sw.js` en in `<meta name="versie">` in `index.html`. Beide nummers moeten gelijk zijn. Zet een nieuw bestand ook in de lijst `BESTANDEN` in `sw.js`. De app op de telefoon ziet de update bij het openen en toont een knop om bij te werken.

## Lokaal draaien

Lokaal draaien kan met `python3 -m http.server`.

## Herkomst

De beelden komen uit AustralieApp. De lettertypen Shrikhand en Figtree vallen onder de SIL Open Font License, zie de map `fonts`.
