// De vragen van Ondersteboven. Alleen inhoud, de code staat in app.js.
//
// Zet het goede antwoord steeds vooraan, de app husselt de antwoorden zelf. Een ronde mag meer of
// minder dan acht vragen hebben. Bij elke ronde hoort een beeld met dezelfde naam als het id, dus
// beeld/vertrek.jpg bij de ronde 'vertrek'.

export const RONDES = [
  {
    id: 'vertrek',
    naam: 'Voor vertrek',
    tekst: 'Wat je over Australië moet weten voordat je in het vliegtuig stapt.',
    alt: 'Een kangoeroe onder een eucalyptus',
    vragen: [
      {
        vraag: 'Wat is de hoofdstad van Australië?',
        antwoorden: ['Canberra', 'Sydney', 'Melbourne', 'Perth'],
        weetje: 'Sydney en Melbourne gunden elkaar de titel niet, dus kwam er een nieuwe stad tussenin. Het parlement verhuisde er in 1927 naartoe.',
      },
      {
        vraag: 'Welke twee dieren staan op het wapen van Australië?',
        antwoorden: ['Kangoeroe en emoe', 'Kangoeroe en koala', 'Emoe en kookaburra', 'Koala en vogelbekdier'],
        weetje: 'Je kunt ze in Australië allebei ook gewoon op je bord krijgen.',
      },
      {
        vraag: 'Tegen welk dier trok het Australische leger in 1932 met machinegeweren ten strijde?',
        antwoorden: ['Emoes', 'Konijnen', 'Krokodillen', 'Dingo’s'],
        weetje: 'Ze vraten de tarweoogst op. De emoes waren te snel en het leger droop af.',
      },
      {
        vraag: 'Welke vorm hebben de keutels van een wombat?',
        antwoorden: ['Blokjes', 'Spiralen', 'Ringen', 'Sterretjes'],
        weetje: 'Ze rollen niet weg, en dat komt goed uit als je er je territorium mee afbakent.',
      },
      {
        vraag: 'Wat heeft een Australiër aan als hij op zijn thongs loopt?',
        antwoorden: ['Teenslippers', 'Kniekousen', 'Laarzen', 'Klompen'],
        weetje: 'Bij ons denkt men bij een thong aan iets heel anders.',
      },
      {
        vraag: 'Waar is Vegemite van gemaakt?',
        antwoorden: ['Gistextract', 'Gedroogd vlees', 'Dadels', 'Zwarte olijven'],
        weetje: 'Het is een restproduct van het bierbrouwen. Smeer het heel dun.',
      },
      {
        vraag: 'Hoeveel keer past Nederland ongeveer in Australië?',
        antwoorden: ['185 keer', '45 keer', '95 keer', '320 keer'],
        weetje: 'In dat enorme land wonen maar zo’n 28 miljoen mensen, de meeste vlak langs de kust.',
      },
      {
        vraag: 'Welk dier legt eieren en geeft zijn jongen daarna melk?',
        antwoorden: ['Het vogelbekdier', 'De wombat', 'De quokka', 'De buidelduivel'],
        weetje: 'De echidna, een soort mierenegel, kan het ook. Verder kan geen enkel zoogdier dit.',
      },
    ],
  },
  {
    id: 'noorden',
    naam: 'Het hoge noorden',
    tekst: 'Van het rif bij Cairns naar Arnhemland, Darwin en Kakadu.',
    alt: 'Een rode rugzak met een kaart en een kompas',
    vragen: [
      {
        vraag: 'Hoe lang is het Great Barrier Reef ongeveer?',
        antwoorden: ['2.300 kilometer', '800 kilometer', '1.500 kilometer', '4.600 kilometer'],
        weetje: 'Het is het grootste koraalrif ter wereld en bestaat uit bijna 3.000 losse riffen.',
      },
      {
        vraag: 'Wat is er zo bijzonder aan een kangoeroesoort op de Atherton Tablelands?',
        antwoorden: ['Hij klimt in bomen', 'Hij heeft geen staart', 'Hij graaft tunnels', 'Hij eet vis'],
        weetje: 'De Lumholtz-boomkangoeroe leeft hoog in het regenwoud achter Cairns. In het donker heb je de meeste kans om er een te zien.',
      },
      {
        vraag: 'Waarvoor werd het afgelegen stadje Nhulunbuy in de jaren zestig gebouwd?',
        antwoorden: ['Een bauxietmijn', 'Een legerbasis', 'De parelvisserij', 'Een gevangenis'],
        weetje: 'Je komt er alleen met het vliegtuig of over een stoffige, onverharde weg van elf uur rijden.',
      },
      {
        vraag: 'Waarop stuurden de Yolŋu uit Yirrkala in 1963 hun protest tegen de mijnbouw naar het parlement?',
        antwoorden: ['Boombast', 'Kangoeroehuid', 'Een didgeridoo', 'Schelpen'],
        weetje: 'Deze bark petitions waren het begin van de strijd om landrechten in Australië.',
      },
      {
        vraag: 'Tijdens welke feestdagen verwoestte de cycloon Tracy in 1974 de stad Darwin?',
        antwoorden: ['Kerst', 'Pasen', 'Oud en nieuw', 'Pinksteren'],
        weetje: 'Het grootste deel van de huizen was weg. Darwin werd bijna helemaal opnieuw opgebouwd.',
      },
      {
        vraag: 'Waarom verzamelen krokodillen zich als het vloed wordt bij de oversteek Cahills Crossing?',
        antwoorden: ['Ze vangen er vis', 'Ze leggen er eieren', 'Ze warmen er op', 'Ze schuilen voor buffels'],
        weetje: 'De vis spoelt met het water over de weg. Vaak liggen er tien of meer krokodillen tegelijk.',
      },
      {
        vraag: 'Hoe heet de stijl van rotsschilderingen waarbij je ook de graten en organen van een vis ziet?',
        antwoorden: ['Röntgenstijl', 'Schaduwstijl', 'Droomstijl', 'Spiegelstijl'],
        weetje: 'Op de rotsen bij Ubirr in Kakadu zie je er prachtige voorbeelden van.',
      },
      {
        vraag: 'Waarom staan de termietenheuvels in Litchfield allemaal in dezelfde richting?',
        antwoorden: ['Zo worden ze niet te heet', 'Zo waaien ze niet om', 'Zo loopt regen eraf', 'Zo blijven slangen weg'],
        weetje: 'Ze staan van noord naar zuid, met de smalle kant naar de middagzon. Zo’n heuvel kan honderd jaar oud worden.',
      },
    ],
  },
  {
    id: 'oosten',
    naam: 'Sydney en Tasmanië',
    tekst: 'Van het Opera House naar de pinguïns en de zeekliffen.',
    alt: 'Het Opera House en de Harbour Bridge in Sydney',
    vragen: [
      {
        vraag: 'Welke bijnaam heeft de Harbour Bridge in Sydney?',
        antwoorden: ['De kleerhanger', 'De regenboog', 'De walvisrib', 'De tandenborstel'],
        weetje: 'Je ziet het meteen aan de vorm. De brug ging in 1932 open.',
      },
      {
        vraag: 'Wat schilde architect Jørn Utzon volgens zijn eigen verhaal toen hij bedacht hoe hij het dak van het Opera House kon bouwen?',
        antwoorden: ['Een sinaasappel', 'Een ei', 'Een ui', 'Een kokosnoot'],
        weetje: 'Alle schelpen blijken uit dezelfde bol te snijden. Utzon heeft het gebouw nooit af gezien.',
      },
      {
        vraag: 'Wat was tot het begin van de twintigste eeuw verboden op de stranden van Sydney?',
        antwoorden: ['Overdag zwemmen', 'Muziek maken', 'Honden uitlaten', 'IJs eten'],
        weetje: 'Het gold als onfatsoenlijk. Toen het verbod verdween, kwamen in Bondi al snel de eerste strandwachten.',
      },
      {
        vraag: 'Waaraan danken de Blue Mountains hun naam?',
        antwoorden: ['Nevel van eucalyptusolie', 'Blauwe leisteen', 'Een zee van bloemen', 'Een ontdekker die Blue heette'],
        weetje: 'De olie verdampt uit de bladeren en kleurt de lucht boven het dal blauw.',
      },
      {
        vraag: 'De zee was te ruw voor een landing. Hoe nam Abel Tasman Tasmanië in 1642 toch in bezit?',
        antwoorden: ['Een timmerman zwom met een vlag naar de kust', 'Hij schoot een vlag met een kanon aan land', 'Hij liet een fles met een brief aanspoelen', 'Hij stuurde een hond met een halsband'],
        weetje: 'Timmerman Pieter Jacobsz zette een paal in de grond en zwom weer terug.',
      },
      {
        vraag: 'Wat voor dier was de uitgestorven Tasmaanse tijger eigenlijk?',
        antwoorden: ['Een buideldier', 'Een katachtige', 'Een hondachtige', 'Een marterachtige'],
        weetje: 'Hij dankte zijn naam aan de strepen op zijn rug. De laatste die we kennen, stierf in 1936 in de dierentuin van Hobart.',
      },
      {
        vraag: 'Waaraan dankt de Bay of Fires op Tasmanië zijn naam?',
        antwoorden: ['Kampvuren op het strand', 'De oranje rotsen', 'Een oude vuurtoren', 'Een brandend schip'],
        weetje: 'Kapitein Furneaux zag in 1773 de vuren van de Palawa. De rotsen zijn oranje door korstmos.',
      },
      {
        vraag: 'Waarmee bewaakten de Britten de smalle landengte bij de strafkolonie Port Arthur?',
        antwoorden: ['Een rij kettinghonden', 'Een gracht met haaien', 'Een zwerm ganzen', 'Een muur van glas'],
        weetje: 'Gevangene William Hunt probeerde erlangs te springen in een kangoeroevel. Hij gaf zich over toen de bewakers op het dier wilden schieten.',
      },
    ],
  },
  {
    id: 'zuiden',
    naam: 'Druiven en kliffen',
    tekst: 'Van Adelaide over de Great Ocean Road naar Melbourne.',
    alt: 'De Twelve Apostles in zee',
    vragen: [
      {
        vraag: 'Welke groep werd wel naar Sydney en Hobart gestuurd, maar niet naar Adelaide?',
        antwoorden: ['Dwangarbeiders', 'Vrouwen', 'Boeren', 'Soldaten'],
        weetje: 'Zuid-Australië begon in 1836 als vrije kolonie, en daar zijn ze er nog steeds trots op.',
      },
      {
        vraag: 'Wat mochten vrouwen in Zuid-Australië vanaf 1894 als eersten ter wereld?',
        antwoorden: ['Zich verkiesbaar stellen voor het parlement', 'Een eigen bedrijf beginnen', 'Studeren aan de universiteit', 'Zelf een scheiding aanvragen'],
        weetje: 'In Nieuw-Zeeland mochten vrouwen een jaar eerder al stemmen, maar nog niet zelf de politiek in.',
      },
      {
        vraag: 'Van welk uitgestorven roofdier vonden onderzoekers skeletten in de grotten van Naracoorte?',
        antwoorden: ['De buidelleeuw', 'De sabeltandtijger', 'De holenbeer', 'De reuzenhyena'],
        weetje: 'Hij had naar verhouding een van de sterkste beten van alle zoogdieren en een lange klauw aan zijn duim.',
      },
      {
        vraag: 'Welke druif maakte de wijnstreek Coonawarra beroemd?',
        antwoorden: ['Cabernet Sauvignon', 'Pinot Noir', 'Riesling', 'Tempranillo'],
        weetje: 'Het geheim zit in de rode grond, de terra rossa. Die krijgt zijn kleur van het ijzer in de bodem.',
      },
      {
        vraag: 'De krater van Tower Hill was kaalgekapt. Waaraan zagen ze in de jaren zestig welke bomen er terug moesten komen?',
        antwoorden: ['Een schilderij uit 1855', 'Een dagboek van Cook', 'Een oude luchtfoto', 'Een kaart van Tasman'],
        weetje: 'Eugene von Guérard schilderde zo precies dat botanici de soorten bomen konden herkennen.',
      },
      {
        vraag: 'Wie legden de Great Ocean Road aan?',
        antwoorden: ['Soldaten die terugkwamen uit de oorlog', 'Dwangarbeiders uit Engeland', 'Goudzoekers zonder werk', 'Nederlandse emigranten'],
        weetje: 'De weg is een eerbetoon aan hun kameraden die in de Eerste Wereldoorlog sneuvelden.',
      },
      {
        vraag: 'In welke stad zat het Australische parlement tot 1927?',
        antwoorden: ['Melbourne', 'Sydney', 'Adelaide', 'Brisbane'],
        weetje: 'Het bleef er ruim een kwart eeuw. Daarna was de nieuwe hoofdstad eindelijk klaar.',
      },
      {
        vraag: 'Waarvoor krijgt Melbourne elk jaar in november een vrije dag?',
        antwoorden: ['Een paardenrace', 'Een tennisfinale', 'Een roeiwedstrijd', 'Een barbecuefeest'],
        weetje: 'De Melbourne Cup heet the race that stops a nation, de race die een heel land stillegt.',
      },
    ],
  },
  {
    id: 'midden',
    naam: 'Rode aarde, blauw water',
    tekst: 'Van Uluru en Alice Springs naar het Great Barrier Reef.',
    alt: 'Uluru bij zonsondergang',
    vragen: [
      {
        vraag: 'Hoeveel vroeger is het in oktober bij Uluru dan in Melbourne?',
        antwoorden: ['Anderhalf uur', 'Een half uur', 'Een uur', 'Twee uur'],
        weetje: 'Het Noordelijk Territorium loopt een half uur uit de pas en doet niet aan zomertijd.',
      },
      {
        vraag: 'Hoe hoog steekt Uluru boven de woestijn uit?',
        antwoorden: ['348 meter', '148 meter', '248 meter', '548 meter'],
        weetje: 'Dat is hoger dan de Eiffeltoren. Het grootste deel van de rots zit nog onder de grond.',
      },
      {
        vraag: 'Sinds welk jaar mag niemand Uluru meer beklimmen?',
        antwoorden: ['2019', '1985', '1999', '2009'],
        weetje: 'Voor de Anangu is de rots heilig. In 1985 kregen zij Uluru terug, en precies 34 jaar later ging het klimpad dicht.',
      },
      {
        vraag: 'Van welk dier leeft in Australië de grootste wilde populatie ter wereld?',
        antwoorden: ['De kameel', 'Het schaap', 'De ezel', 'De bizon'],
        weetje: 'Ze droegen in de negentiende eeuw vracht door de woestijn. Toen er auto’s kwamen, lieten de eigenaren ze los.',
      },
      {
        vraag: 'Naar wie is Alice Springs vernoemd?',
        antwoorden: ['De vrouw van een telegraafbaas', 'De dochter van een gouverneur', 'Een beroemde kameel', 'De eerste cafébazin'],
        weetje: 'Haar man Charles Todd leidde de aanleg van de telegraaflijn dwars door het continent. De lijn was in 1872 klaar.',
      },
      {
        vraag: 'Wat gooide James Cook in 1770 overboord toen zijn schip vastliep op het Great Barrier Reef?',
        antwoorden: ['Kanonnen', 'De biervoorraad', 'Een kist met goud', 'Zijn bed'],
        weetje: 'Bijna tweehonderd jaar later vond een expeditie ze terug op het rif.',
      },
      {
        vraag: 'Welk woord leerde Cook in die weken van de Guugu Yimithirr?',
        antwoorden: ['Kangoeroe', 'Boemerang', 'Koala', 'Dingo'],
        weetje: 'Zij noemden een springend dier gangurru.',
      },
      {
        vraag: 'Voor welke grote vogel moet je in het Daintree-regenwoud uit de buurt blijven?',
        antwoorden: ['De kasuaris', 'De pelikaan', 'De kookaburra', 'De brolga'],
        weetje: 'Hij heeft een blauwe nek, een helm op zijn kop en een klauw als een dolk.',
      },
    ],
  },
  {
    id: 'westen',
    naam: 'Het verre westen',
    tekst: 'Van Perth en Rottnest Island naar de Pinnacles.',
    alt: 'Een boei en een golf voor een ondergaande zon',
    vragen: [
      {
        vraag: 'Welke buitenlandse stad ligt dichter bij Perth dan Sydney?',
        antwoorden: ['Jakarta', 'Auckland', 'Tokio', 'Mumbai'],
        weetje: 'Naar Jakarta is het hemelsbreed zo’n 3.000 kilometer, naar Sydney bijna 3.300.',
      },
      {
        vraag: 'Welke dieren zag Willem de Vlamingh in 1697 op de rivier bij Perth, terwijl Europa dacht dat ze niet bestonden?',
        antwoorden: ['Zwarte zwanen', 'Vliegende vissen', 'Witte dolfijnen', 'Rode pelikanen'],
        weetje: 'De rivier heet nog altijd Swan River, en de zwarte zwaan staat op de vlag van West-Australië.',
      },
      {
        vraag: 'Van welk Nederlands schip liggen de resten in een museum in Fremantle?',
        antwoorden: ['De Batavia', 'De Halve Maen', 'De Amsterdam', 'De Zeven Provinciën'],
        weetje: 'Het schip verging in 1629. Een nagebouwde Batavia ligt in Lelystad.',
      },
      {
        vraag: 'Wat kwam in 2008 over 3.200 kilometer weg naar Kings Park in Perth?',
        antwoorden: ['Een baobab', 'Een walvisskelet', 'Een rotsblok van Uluru', 'Een houten kerk'],
        weetje: 'De boom heet Gija Jumulu en komt uit de Kimberley, in het noorden.',
      },
      {
        vraag: 'Hoe ontkwamen zes Ierse gevangenen in 1876 uit Fremantle?',
        antwoorden: ['Met een Amerikaans walvisschip', 'Met een luchtballon', 'Verkleed als nonnen', 'Door een tunnel naar zee'],
        weetje: 'Een Britse stoomboot haalde ze in, maar durfde niet te schieten op een schip met de Amerikaanse vlag.',
      },
      {
        vraag: 'Waar zag Willem de Vlamingh de quokka’s van Rottnest Island voor aan?',
        antwoorden: ['Ratten', 'Konijnen', 'Biggen', 'Vossen'],
        weetje: 'Hij noemde het eiland ’t Eylandt ’t Rottenest. Nu komen mensen er juist voor een selfie met een quokka.',
      },
      {
        vraag: 'Waaruit bestaan de Pinnacles, de pilaren in de woestijn boven Perth?',
        antwoorden: ['Kalksteen van oude schelpen', 'Versteende bomen', 'Gestolde lava', 'Zout uit een binnenzee'],
        weetje: 'De wind blies het losse zand weg en de pilaren bleven staan.',
      },
      {
        vraag: 'Wat liet Dirk Hartog in 1616 achter op de Australische kust, dat nu in het Rijksmuseum hangt?',
        antwoorden: ['Een tinnen bord', 'Een koperen kompas', 'Een houten kruis', 'Een scheepsbel'],
        weetje: 'Het is het oudste Europese voorwerp dat in Australië is gevonden. Daarvoor hoef je dus niet meer te vliegen.',
      },
    ],
  },
];

// Bij een gelijke stand beslist wie het dichtst bij het juiste getal zit.
export const SCHATVRAGEN = [
  { vraag: 'Hoeveel kilometer is het hemelsbreed van Amsterdam naar Sydney?', antwoord: '16.640 kilometer', weetje: 'Afgerond op tien kilometer. Met een overstap in Singapore vlieg je nog wat verder.' },
  { vraag: 'Hoeveel tegels liggen er op het dak van het Opera House in Sydney?', antwoord: '1.056.006', weetje: 'Ze komen uit Zweden.' },
];
