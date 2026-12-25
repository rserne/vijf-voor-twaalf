# Ondersteboven

Een quiz over Australië, met zes rondes van acht vragen van Darwin tot Hobart en van Cairns tot Perth. Op de kaart zie je per vraag over welke plek die gaat.

- Met teams speel je op één scherm, met pen en papier. De antwoorden komen pas na elke ronde, dus iedereen kan meedoen
- Alleen spelen kan ook, dan zie je na elk antwoord meteen of het goed is
- Je kiest zelf de rondes, meerkeuze of open vragen en de tijd per vraag
- Elk team mag één keer een joker inzetten, en bij een gelijke stand beslist een schatvraag
- Installeerbaar als app en speelbaar zonder internet

## Op je iPhone zetten

Open de pagina in Safari, tik op Deel en kies Zet op beginscherm.

## Vragen aanpassen

Alle vragen staan in `RONDES` in `index.html`. Zet het goede antwoord steeds vooraan, de app husselt de antwoorden zelf. Elke ronde heeft acht vragen. Met `d` wijs je een punt op de kaart aan. De punten staan in `ROUTE`.

## Techniek

Alles staat in `index.html`, zonder bibliotheken en zonder bouwstap. `sw.js` zorgt voor offline spelen. De stand van een lopend spel staat in de browser van de speler (`localStorage`).

## Een nieuwe versie uitbrengen

Hoog het versienummer op in `sw.js` en in `<meta name="versie">` in `index.html`. Beide nummers moeten gelijk zijn. De app op de telefoon ziet de update bij het openen en toont een knop om bij te werken.

## Lokaal draaien

Lokaal draaien kan met `python3 -m http.server`.

De lettertypen Bowlby One en Figtree vallen onder de SIL Open Font License, zie de map `fonts`. De beelden komen uit AustralieApp. De kaart is gemaakt met gegevens van Natural Earth.
