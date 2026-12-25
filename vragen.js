// De vragen van Ondersteboven. Alleen inhoud, de code staat in app.js.
//
// Zet het goede antwoord steeds vooraan, de app husselt de antwoorden zelf. Een ronde mag meer of
// minder dan acht vragen hebben. Bij elke ronde hoort een beeld met dezelfde naam als het id, dus
// beeld/sydney.jpg bij de ronde 'sydney'. Met plek kies je welk deel van die brede tekening je op een
// telefoon en op de postzegel ziet, van 0 (links) tot 100 (rechts). Houd een vraag kort, want de speler heeft maar 20 seconden,
// en een antwoord op één regel, dus hooguit zo'n 20 tekens.
//
// De rondes volgen de groepsreis van 1 tot en met 29 oktober 2026, zodat elke reisgenoot kan meedoen.
// Niets over de voorreis of eigen boekingen, en geen namen van reisgenoten, want de repo is openbaar.

export const RONDES = [
  {
    id: 'sydney',
    naam: 'Sydney',
    tekst: 'De eerste dagen, van het Opera House tot de Blue Mountains.',
    alt: 'Het Opera House en de Harbour Bridge in Sydney',
    plek: 75,
    vragen: [
      {
        vraag: 'Met hoeveel reizigers waren we op deze reis?',
        antwoorden: ['22', '14', '18', '26'],
        weetje: 'In de groepsvlucht naar huis zaten we nog met 18. Vier reizigers vlogen anders terug.',
      },
      {
        vraag: 'In welke wijk van Sydney stond ons hotel?',
        antwoorden: ['Chinatown', 'The Rocks', 'Bondi', 'Manly'],
        weetje: 'The Ultimo staat in Haymarket, vijf minuten lopen van Central Station.',
      },
      {
        vraag: 'In onze tweede nacht in Sydney ging de klok om. Welke kant op?',
        antwoorden: ['Een uur vooruit', 'Een uur terug', 'Een half uur vooruit', 'Een half uur terug'],
        weetje: 'De Australische zomertijd ging in. Daarna scheelde het negen uur met Nederland.',
      },
      {
        vraag: 'Op welk strand eindigde onze kustwandeling vanuit Coogee?',
        antwoorden: ['Bondi Beach', 'Manly Beach', 'Cottesloe Beach', 'Glenelg Beach'],
        weetje: 'Het is zo’n zes kilometer over de kliffen, met onderweg zeebaden die in de rotsen zijn uitgehakt.',
      },
      {
        vraag: 'Wat schilde de architect van het Opera House toen hij bedacht hoe hij het dak kon bouwen?',
        antwoorden: ['Een sinaasappel', 'Een ei', 'Een ui', 'Een kokosnoot'],
        weetje: 'Zo vertelde Jørn Utzon het zelf. Alle schelpen blijken uit dezelfde bol te snijden.',
      },
      {
        vraag: 'Welke rotsen bekeken we vanaf Echo Point in de Blue Mountains?',
        antwoorden: ['De Three Sisters', 'De Twelve Apostles', 'De Pinnacles', 'De Hazards'],
        weetje: 'Ze heten Meehni, Wimlah en Gunnedoo.',
      },
      {
        vraag: 'Hoeveel treden telt de Giant Stairway, de trap vanaf Echo Point naar het dal?',
        antwoorden: ['896', '296', '596', '1.396'],
        weetje: 'Je daalt er 300 meter mee. Wie daarna geen zin had in klimmen, kon met het steile treintje omhoog.',
      },
      {
        vraag: 'Hoeveel vluchten telde de groepsreis, van Schiphol tot Schiphol?',
        antwoorden: ['10', '6', '8', '12'],
        weetje: 'Vier met Singapore Airlines en zes binnen Australië.',
      },
    ],
  },
  {
    id: 'tasmanie',
    naam: 'Tasmanië',
    tekst: 'Van Launceston langs de oostkust naar Hobart.',
    alt: 'Cradle Mountain, weerspiegeld in een meer',
    plek: 78,
    vragen: [
      {
        vraag: 'Hoe laat moesten we in Sydney klaarstaan voor de vlucht naar Tasmanië?',
        antwoorden: ['04.50 uur', '05.45 uur', '06.30 uur', '07.15 uur'],
        weetje: 'Tien minuten later vertrok de bus al naar het vliegveld.',
      },
      {
        vraag: 'Rond welk meer ging de wandeling bij Cradle Mountain?',
        antwoorden: ['Dove Lake', 'Blue Lake', 'Lake Eyre', 'Lake Thetis'],
        weetje: 'Het rondje is ongeveer zes kilometer. Je komt er alleen met de pendelbus.',
      },
      {
        vraag: 'Welke dieren zochten we daarna bij Ronny Creek?',
        antwoorden: ['Wombats', 'Pinguïns', 'Koala’s', 'Quokka’s'],
        weetje: 'Hun keutels zijn blokjes. Die rollen niet weg, en zo bakenen ze hun territorium af.',
      },
      {
        vraag: 'Waardoor zijn de rotsen bij de Bay of Fires oranje?',
        antwoorden: ['Korstmos', 'Roest', 'Koraal', 'Lava'],
        weetje: 'De naam komt niet van de kleur, maar van de kampvuren die een Britse kapitein er in 1773 zag.',
      },
      {
        vraag: 'In welk vissersdorp sliepen we aan de oostkust?',
        antwoorden: ['Bicheno', 'St Helens', 'Port Fairy', 'Cervantes'],
        weetje: 'Na zonsondergang komen er dwergpinguïns aan land.',
      },
      {
        vraag: 'Naar welk voorwerp is de baai genoemd die je in Freycinet vanaf het uitzichtpunt ziet?',
        antwoorden: ['Een wijnglas', 'Een theepot', 'Een hoefijzer', 'Een lepel'],
        weetje: 'Wineglass Bay dus. Naar het uitzichtpunt en terug is het drie kilometer.',
      },
      {
        vraag: 'Langs welk eiland voer onze boottocht vanuit Hobart?',
        antwoorden: ['Tasman Island', 'Bruny Island', 'Kangaroo Island', 'Green Island'],
        weetje: 'Je vaart er langs de hoogste zeekliffen van het zuidelijk halfrond.',
      },
      {
        vraag: 'Abel Tasman kon niet landen door de ruwe zee. Wie zwom er met de vlag naar de kust?',
        antwoorden: ['De timmerman', 'De kok', 'De stuurman', 'De scheepsarts'],
        weetje: 'Dat was Pieter Jacobsz, in 1642. Hij zette een paal met de vlag in de grond en zwom weer terug.',
      },
    ],
  },
  {
    id: 'zuiden',
    naam: 'Druiven en kliffen',
    tekst: 'Van Adelaide over de Great Ocean Road naar Melbourne.',
    alt: 'De Twelve Apostles in zee',
    plek: 78,
    vragen: [
      {
        vraag: 'De Central Market in Adelaide was precies dicht toen we er waren. Welke dagen waren dat?',
        antwoorden: ['Zondag en maandag', 'Maandag en dinsdag', 'Zaterdag en zondag', 'Vrijdag en zaterdag'],
        weetje: 'Gelukkig was de tram door het centrum wel gratis, en die begon vlak bij ons hotel.',
      },
      {
        vraag: 'Van welk uitgestorven roofdier zie je botten in de grot van Naracoorte?',
        antwoorden: ['De buidelleeuw', 'De sabeltandtijger', 'De holenbeer', 'De reuzenhyena'],
        weetje: 'Duizenden dieren vielen er door een gat in het dak en konden niet meer weg.',
      },
      {
        vraag: 'In welke streek hadden we onze wijnproeverij?',
        antwoorden: ['Coonawarra', 'Barossa Valley', 'Margaret River', 'Yarra Valley'],
        weetje: 'De Cabernet Sauvignon dankt er zijn faam aan de rode grond.',
      },
      {
        vraag: 'Welke vogels pikken in Halls Gap je lunch van de picknicktafel?',
        antwoorden: ['Kaketoes', 'Emoes', 'Pelikanen', 'Pinguïns'],
        weetje: 'De emoes lopen er ook gewoon door het dorp.',
      },
      {
        vraag: 'Wat aten we ’s avonds met de groep bij de lodge in de Grampians?',
        antwoorden: ['Barbecue', 'Pizza', 'Thaise curry', 'Vis met friet'],
        weetje: 'De barbecue ging uit de groepspot, de drankjes betaalde je zelf.',
      },
      {
        vraag: 'Tower Hill was ooit kaalgekapt. Hoe wisten ze welke bomen er terug moesten?',
        antwoorden: ['Van een schilderij', 'Van een luchtfoto', 'Uit een dagboek', 'Van een postzegel'],
        weetje: 'Eugene von Guérard schilderde de krater in 1855 zo precies dat je de soorten bomen herkent.',
      },
      {
        vraag: 'Waar ging de wandeling in Port Fairy naartoe?',
        antwoorden: ['Een vuurtoren', 'Een waterval', 'Een scheepswrak', 'Een krater'],
        weetje: 'De vuurtoren staat op Griffiths Island. Je loopt erheen over een dam.',
      },
      {
        vraag: 'Welke stop aan de Great Ocean Road staat bekend om zijn koala’s?',
        antwoorden: ['Kennett River', 'Bay of Martyrs', 'Apollo Bay', 'Gibson Steps'],
        weetje: 'De weg zelf is aangelegd door soldaten die terugkwamen uit de Eerste Wereldoorlog.',
      },
    ],
  },
  {
    id: 'midden',
    naam: 'Het rode hart',
    tekst: 'Van Uluru naar Alice Springs en de West MacDonnell Ranges.',
    alt: 'Uluru bij zonsondergang',
    plek: 82.5,
    vragen: [
      {
        vraag: 'We vlogen van Melbourne naar Uluru. Hoeveel ging de klok terug?',
        antwoorden: ['Anderhalf uur', 'Een half uur', 'Een uur', 'Twee uur'],
        weetje: 'Het Noordelijk Territorium loopt een half uur uit de pas en doet niet aan zomertijd.',
      },
      {
        vraag: 'Hoe laat vertrok de bus naar de zonsopgang bij Uluru?',
        antwoorden: ['05.10 uur', '04.30 uur', '05.50 uur', '06.30 uur'],
        weetje: 'Daarna wachtte het ontbijtbuffet in het hotel.',
      },
      {
        vraag: 'Hoe hoog steekt Uluru boven de woestijn uit?',
        antwoorden: ['348 meter', '148 meter', '248 meter', '548 meter'],
        weetje: 'Dat is hoger dan de Eiffeltoren. Het grootste deel van de rots zit nog onder de grond.',
      },
      {
        vraag: 'Sinds welk jaar mag niemand Uluru meer beklimmen?',
        antwoorden: ['2019', '1985', '1999', '2009'],
        weetje: 'Voor de Anangu is de rots heilig. In 1985 kregen zij Uluru terug, precies 34 jaar later ging het klimpad dicht.',
      },
      {
        vraag: 'Welke berg zien veel reizigers onderweg voor Uluru aan?',
        antwoorden: ['Mount Conner', 'Mount Ossa', 'Mount Lofty', 'Mount Gambier'],
        weetje: 'Zijn bijnaam is Fooluru. We reden erlangs op weg naar Alice Springs.',
      },
      {
        vraag: 'Waar stopte de bus in Alice Springs voordat we naar het hotel gingen?',
        antwoorden: ['Bij de supermarkt', 'Bij het casino', 'Bij het postkantoor', 'Bij de slijterij'],
        weetje: 'Het hotel had geen restaurant, dus we kochten er ontbijt en lunch voor de volgende dag.',
      },
      {
        vraag: 'In welk water kon je zwemmen in de West MacDonnell Ranges?',
        antwoorden: ['Ellery Creek', 'Venus Baths', 'Wangi Falls', 'Bondi Icebergs'],
        weetje: 'Voluit heet het Ellery Creek Big Hole. Het water is er het hele jaar rond de vijftien graden, ook als het buiten 33 graden is.',
      },
      {
        vraag: 'Alice Springs is vernoemd naar iemands vrouw. Wat was haar man?',
        antwoorden: ['Telegraafbaas', 'Gouverneur', 'Goudzoeker', 'Kamelendrijver'],
        weetje: 'Charles Todd, de man van Alice, leidde de aanleg van de telegraaflijn dwars door het continent.',
      },
    ],
  },
  {
    id: 'cairns',
    naam: 'De tropen',
    tekst: 'Cairns, het Great Barrier Reef en het Daintree-regenwoud.',
    alt: 'Een zeeschildpad boven gekleurd koraal',
    plek: 78,
    vragen: [
      {
        vraag: 'Vanuit welke stad vlogen we naar Cairns?',
        antwoorden: ['Alice Springs', 'Darwin', 'Melbourne', 'Sydney'],
        weetje: 'Van droge woestijnlucht naar vochtige warmte, in ruim twee uur.',
      },
      {
        vraag: 'Aan welke straat stond ons hotel in Cairns?',
        antwoorden: ['De Esplanade', 'Murray Street', 'South Terrace', 'Therry Street'],
        weetje: 'In de drie andere straten sliepen we ook, namelijk in Perth, Adelaide en Melbourne.',
      },
      {
        vraag: 'Wat is de Lagoon aan de boulevard van Cairns?',
        antwoorden: ['Een gratis zwembad', 'Een nachtmarkt', 'Een krokodillenpark', 'Een casino'],
        weetje: 'Handig, want in zee zwemmen kan er vaak niet door kwallen en krokodillen.',
      },
      {
        vraag: 'Hoe lang is het Great Barrier Reef ongeveer?',
        antwoorden: ['2.300 kilometer', '800 kilometer', '1.500 kilometer', '4.600 kilometer'],
        weetje: 'Het is het grootste koraalrif ter wereld en bestaat uit bijna 3.000 losse riffen.',
      },
      {
        vraag: 'Wat gooide James Cook overboord toen zijn schip in 1770 vastliep op het rif?',
        antwoorden: ['Kanonnen', 'De biervoorraad', 'Een kist met goud', 'Zijn bed'],
        weetje: 'Bijna tweehonderd jaar later vond een expeditie ze terug op het rif.',
      },
      {
        vraag: 'Met welke organisatie gingen we naar Daintree en Cape Tribulation?',
        antwoorden: ['Billy Tea Safaris', 'Croc and Roll Tours', 'Dingo Drives', 'Wallaby Wheels'],
        weetje: 'Billy tea is thee uit een blikken keteltje boven een kampvuur.',
      },
      {
        vraag: 'Voor welk dier moet je oppassen in zee bij Cape Tribulation?',
        antwoorden: ['De krokodil', 'De orka', 'De piranha', 'De zeeleeuw'],
        weetje: 'Een zoutwaterkrokodil kan meer dan vijf meter lang worden.',
      },
      {
        vraag: 'Welke grote vogel met een helm op zijn kop leeft in het Daintree-regenwoud?',
        antwoorden: ['De kasuaris', 'De brolga', 'De jabiru', 'De kookaburra'],
        weetje: 'Hij heeft een blauwe nek en een klauw als een dolk. Kom dus niet te dichtbij.',
      },
    ],
  },
  {
    id: 'westen',
    naam: 'Het verre westen',
    tekst: 'Perth, Fremantle, Rottnest Island en de Pinnacles.',
    alt: 'Een boei en een golf voor een ondergaande zon',
    plek: 82.5,
    vragen: [
      {
        vraag: 'In welke stad stapten we over op weg van Cairns naar Perth?',
        antwoorden: ['Darwin', 'Alice Springs', 'Adelaide', 'Brisbane'],
        weetje: 'Het was de langste reisdag binnen Australië. De klok ging in twee stappen twee uur terug.',
      },
      {
        vraag: 'Hoeveel nachten sliepen we in Perth?',
        antwoorden: ['4', '2', '3', '5'],
        weetje: 'Even lang als in Sydney, aan de andere kant van het land.',
      },
      {
        vraag: 'Van welk Nederlands schip liggen de resten in een museum in Fremantle?',
        antwoorden: ['De Batavia', 'De Halve Maen', 'De Amsterdam', 'De Zeven Provinciën'],
        weetje: 'Het schip verging in 1629. Een nagebouwde Batavia ligt in Lelystad.',
      },
      {
        vraag: 'Waar zag Willem de Vlamingh de quokka’s van Rottnest Island voor aan?',
        antwoorden: ['Ratten', 'Konijnen', 'Biggen', 'Vossen'],
        weetje: 'Hij noemde het eiland ’t Eylandt ’t Rottenest.',
      },
      {
        vraag: 'Waaruit bestaan de Pinnacles, de pilaren in de woestijn boven Perth?',
        antwoorden: ['Kalk van schelpen', 'Versteende bomen', 'Gestolde lava', 'Zout uit zee'],
        weetje: 'De wind blies het losse zand weg en de pilaren bleven staan.',
      },
      {
        vraag: 'Wat kon je op onze laatste excursie doen in de duinen van Lancelin?',
        antwoorden: ['Sandboarden', 'Kamelen rijden', 'Paragliden', 'Strandzeilen'],
        weetje: 'Eerst reden we er met een speciale bus op vier aangedreven wielen door het zand.',
      },
      {
        vraag: 'Waar was onze afscheidsborrel?',
        antwoorden: ['In de hotelbar', 'Op Cottesloe Beach', 'In Kings Park', 'In een brouwerij'],
        weetje: 'De volgende middag vertrok de groep naar het vliegveld.',
      },
      {
        vraag: 'Wat liet Dirk Hartog in 1616 achter in Australië, dat nu in het Rijksmuseum hangt?',
        antwoorden: ['Een tinnen bord', 'Een koperen kompas', 'Een houten kruis', 'Een scheepsbel'],
        weetje: 'Zo heb je ook thuis nog een stukje Australië om de hoek.',
      },
    ],
  },
];
