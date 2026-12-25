# Vijf voor twaalf

De eindejaarsquiz van 2026, met zes rondes van acht vragen. Elke vraag zet de klok vijf minuten verder. De laatste vraag komt om vijf voor twaalf, daarna volgen de twaalf slagen en het vuurwerk.

- Met teams speel je op één scherm, met pen en papier. De antwoorden komen pas na elke ronde, dus iedereen kan meedoen
- Alleen spelen kan ook, dan zie je na elk antwoord meteen of het goed is
- Je kiest zelf de rondes, meerkeuze of open vragen en de tijd per vraag
- Elk team mag één keer een joker inzetten, en bij een gelijke stand beslist een schatvraag
- Installeerbaar als app en speelbaar zonder internet

## Op je iPhone zetten

Open de pagina in Safari, tik op Deel en kies Zet op beginscherm.

## Vragen aanpassen

Alle vragen staan in `RONDES` in `index.html`. Zet het goede antwoord steeds vooraan, de app husselt de antwoorden zelf. Elke ronde heeft acht vragen.

## Techniek

Alles staat in `index.html`, zonder bibliotheken en zonder bouwstap. `sw.js` zorgt voor offline spelen. De stand van een lopend spel staat in de browser van de speler (`localStorage`).

## Een nieuwe versie uitbrengen

Hoog het versienummer op in `sw.js` en in `<meta name="versie">` in `index.html`. Beide nummers moeten gelijk zijn. De app op de telefoon ziet de update bij het openen en toont een knop om bij te werken.

## Lokaal draaien

Lokaal draaien kan met `python3 -m http.server`.

De lettertypen Shrikhand en Rubik vallen onder de SIL Open Font License, zie de map `fonts`.
