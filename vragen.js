// De vragen van Ondersteboven. Alleen inhoud, de code staat in app.js.
//
// Zet het goede antwoord steeds vooraan, de app husselt de antwoorden zelf. Een ronde mag meer of
// minder dan acht vragen hebben. Bij elke ronde hoort een beeld met dezelfde naam als het id, dus
// beeld/sydney.jpg bij de ronde 'sydney'. Met plek kies je welk deel van die brede tekening je op een
// telefoon en op de postzegel ziet, van 0 (links) tot 100 (rechts).
//
// Houd een vraag kort, want de speler heeft maar 20 seconden, en een antwoord op één regel, dus hooguit
// zo'n 20 tekens. Een vraag met een plaatje noemt de naam ervan, dus 'brug' voor beeld/vraag-brug.jpg.
// Zet de naam ook in sw.js en beschrijf het plaatje in alt zonder het antwoord te verklappen.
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
        vraag: 'Welke bijnaam heeft deze brug in Sydney?',
        plaatje: 'brug',
        alt: 'Een stalen boogbrug achter witte daken aan het water',
        antwoorden: ['De Kleerhanger', 'De Regenboog', 'De Walvisrug', 'De Mondharmonica'],
        weetje: 'Dat komt door zijn stalen boog. Officieel heet hij de Harbour Bridge.',
      },
      {
        vraag: 'Welke vogel in de Blue Mountains doet zelfs camera’s na?',
        antwoorden: ['De liervogel', 'De kookaburra', 'De kaketoe', 'De emoe'],
        weetje: 'Hij imiteert alles wat hij hoort, van andere vogels tot het klikken van een sluiter.',
      },
      {
        vraag: 'Op welk strand eindigde onze kustwandeling vanuit Coogee?',
        antwoorden: ['Bondi Beach', 'Manly Beach', 'Cottesloe Beach', 'Glenelg Beach'],
        weetje: 'Het is zo’n zes kilometer over de kliffen, met onderweg zeebaden die in de rotsen zijn uitgehakt.',
      },
      {
        vraag: 'Wat schilde de architect toen hij dit dak bedacht?',
        plaatje: 'operahuis',
        alt: 'Een gebouw aan het water met daken als witte schelpen',
        antwoorden: ['Een sinaasappel', 'Een ei', 'Een ui', 'Een kokosnoot'],
        weetje: 'Zo vertelde Jørn Utzon het zelf. Alle schelpen blijken uit dezelfde bol te snijden.',
      },
      {
        vraag: 'Waardoor zien de Blue Mountains er blauw uit?',
        antwoorden: ['Eucalyptusolie', 'Blauwe bloemen', 'Leisteen', 'Zeemist'],
        weetje: 'De bomen geven fijne druppeltjes olie af. Die kleuren het zonlicht boven de dalen blauw.',
      },
      {
        vraag: 'Welke rotsen bekeken we vanaf Echo Point in de Blue Mountains?',
        antwoorden: ['De Three Sisters', 'De Twelve Apostles', 'De Pinnacles', 'De Hazards'],
        weetje: 'Ze heten Meehni, Wimlah en Gunnedoo.',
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
        vraag: 'Wat mochten we niet meenemen naar Tasmanië?',
        antwoorden: ['Vers fruit', 'Chocolade', 'Wandelstokken', 'Zonnebrand'],
        weetje: 'Tasmanië houdt zo plagen en ziektes buiten. Je appel moest dus op voordat je in het vliegtuig stapte.',
      },
      {
        vraag: 'Welke dieren zochten we bij Ronny Creek?',
        antwoorden: ['Wombats', 'Pinguïns', 'Koala’s', 'Quokka’s'],
        weetje: 'Hun keutels zijn blokjes. Die rollen niet weg, en zo bakenen ze hun territorium af.',
      },
      {
        vraag: 'Rond welk meer ging de wandeling bij Cradle Mountain?',
        plaatje: 'berg',
        alt: 'Een puntige blauwe berg aan een meer',
        antwoorden: ['Dove Lake', 'Blue Lake', 'Lake Eyre', 'Lake Thetis'],
        weetje: 'Het rondje is ongeveer zes kilometer. Je komt er alleen met de pendelbus.',
      },
      {
        vraag: 'Waardoor zijn de rotsen bij de Bay of Fires oranje?',
        antwoorden: ['Korstmos', 'Roest', 'Koraal', 'Lava'],
        weetje: 'De naam komt niet van de kleur, maar van de kampvuren die een Britse kapitein er in 1773 zag.',
      },
      {
        vraag: 'Naar welk voorwerp is de baai genoemd die je in Freycinet vanaf het uitzichtpunt ziet?',
        antwoorden: ['Een wijnglas', 'Een theepot', 'Een hoefijzer', 'Een lepel'],
        weetje: 'Wineglass Bay dus. Naar het uitzichtpunt en terug is het drie kilometer.',
      },
      {
        vraag: 'In welk vissersdorp sliepen we hier?',
        plaatje: 'kaart-tasmanie',
        alt: 'Een kaart van Tasmanië met een speld halverwege de oostkust',
        antwoorden: ['Bicheno', 'St Helens', 'Strahan', 'Stanley'],
        weetje: 'Na zonsondergang komen er dwergpinguïns aan land.',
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
        vraag: 'Welke kleur heeft Blue Lake bij Mount Gambier in oktober nog?',
        antwoorden: ['Staalgrijs', 'Kobaltblauw', 'Smaragdgroen', 'Roestbruin'],
        weetje: 'Pas in november wordt het kratermeer kobaltblauw. Wij waren dus net te vroeg.',
      },
      {
        vraag: 'Van welk uitgestorven roofdier zie je botten in de grot van Naracoorte?',
        antwoorden: ['De buidelleeuw', 'De sabeltandtijger', 'De holenbeer', 'De reuzenhyena'],
        weetje: 'Duizenden dieren vielen er door een gat in het dak en konden niet meer weg.',
      },
      {
        vraag: 'Welke vogel pikt in Halls Gap je lunch?',
        plaatje: 'kaketoe',
        alt: 'Een witte vogel met een gele kuif',
        antwoorden: ['Een kaketoe', 'Een kookaburra', 'Een galah', 'Een rosella'],
        weetje: 'De emoes lopen er ook gewoon door het dorp.',
      },
      {
        vraag: 'In welke streek hadden we onze wijnproeverij?',
        antwoorden: ['Coonawarra', 'Barossa Valley', 'Margaret River', 'Yarra Valley'],
        weetje: 'De Cabernet Sauvignon dankt er zijn faam aan de rode grond.',
      },
      {
        vraag: 'Wat aten we ’s avonds met de groep bij de lodge in de Grampians?',
        antwoorden: ['Barbecue', 'Pizza', 'Thaise curry', 'Vis met friet'],
        weetje: 'De barbecue ging uit de groepspot, de drankjes betaalde je zelf.',
      },
      {
        vraag: 'Hoe heetten deze rotsen vroeger?',
        plaatje: 'rotsen',
        alt: 'Hoge oranje rotsen die los in zee staan',
        antwoorden: ['De Zeug en Biggen', 'De Twaalf Reuzen', 'De Schoorstenen', 'De Wachters'],
        weetje: 'Later kregen ze de naam Twelve Apostles, al waren het er toen maar negen.',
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
        vraag: 'Wat kregen we bij de zonsondergang bij Uluru?',
        antwoorden: ['Hapjes en drankjes', 'Een barbecue', 'Thee met koek', 'Een kamelenrit'],
        weetje: 'Sinds 2019 mag niemand Uluru meer beklimmen, want voor de Anangu is de rots heilig.',
      },
      {
        vraag: 'In welke kloof aten we onze picknicklunch?',
        antwoorden: ['Ormiston Gorge', 'Kings Canyon', 'Simpsons Gap', 'Standley Chasm'],
        weetje: 'Er zijn hoge rode kliffen en een waterpoel die nooit opdroogt.',
      },
      {
        vraag: 'Wat stelt de gele cirkel in de Aboriginalvlag voor?',
        plaatje: 'vlag',
        alt: 'Een vlag met een zwarte en een rode helft en een gele cirkel in het midden',
        antwoorden: ['De zon', 'Een kampvuur', 'Een waterpoel', 'Goud'],
        weetje: 'Zwart staat voor de Aboriginals en rood voor de aarde.',
      },
      {
        vraag: 'Waar stopte de bus in Alice Springs voordat we naar het hotel gingen?',
        antwoorden: ['Bij de supermarkt', 'Bij het casino', 'Bij het postkantoor', 'Bij de slijterij'],
        weetje: 'Het hotel had geen restaurant, dus we kochten er ontbijt en lunch voor de volgende dag.',
      },
      {
        vraag: 'Welke berg zien veel reizigers onderweg voor Uluru aan?',
        antwoorden: ['Mount Conner', 'Mount Ossa', 'Mount Lofty', 'Mount Zeil'],
        weetje: 'Zijn bijnaam is Fooluru. We reden erlangs op weg naar Alice Springs.',
      },
      {
        vraag: 'Van welk gesteente is Uluru?',
        plaatje: 'uluru',
        alt: 'Een brede rode rots met donkere groeven',
        antwoorden: ['Zandsteen', 'Graniet', 'Basalt', 'Kalksteen'],
        weetje: 'De rots kleurt rood doordat het ijzer erin roest.',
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
        vraag: 'Welke schildpad is dit?',
        plaatje: 'schildpad',
        alt: 'Een groene schildpad die boven het koraal zwemt',
        antwoorden: ['Een soepschildpad', 'Een moerasschildpad', 'Een reuzenschildpad', 'Een doosschildpad'],
        weetje: 'Hij heet zo omdat er vroeger soep van werd gemaakt. Nu is hij beschermd.',
      },
      {
        vraag: 'Wat is de Lagoon aan de boulevard van Cairns?',
        antwoorden: ['Een gratis zwembad', 'Een nachtmarkt', 'Een krokodillenpark', 'Een casino'],
        weetje: 'Handig, want in zee zwemmen kan er vaak niet door kwallen en krokodillen.',
      },
      {
        vraag: 'Wat gooide James Cook overboord toen zijn schip in 1770 vastliep op het rif?',
        antwoorden: ['Kanonnen', 'De biervoorraad', 'Een kist met goud', 'Zijn bed'],
        weetje: 'Bijna tweehonderd jaar later vond een expeditie ze terug op het rif.',
      },
      {
        vraag: 'Wat is koraal eigenlijk?',
        plaatje: 'koraal',
        alt: 'Rood, geel en blauw koraal op een rots',
        antwoorden: ['Een dier', 'Een plant', 'Een steen', 'Een schimmel'],
        weetje: 'Koraal bestaat uit duizenden kleine poliepen, familie van de kwal.',
      },
      {
        vraag: 'Welke grote vogel met een helm op zijn kop leeft in het Daintree-regenwoud?',
        antwoorden: ['De kasuaris', 'De brolga', 'De jabiru', 'De kookaburra'],
        weetje: 'Hij heeft een blauwe nek en een klauw als een dolk. Kom dus niet te dichtbij.',
      },
      {
        vraag: 'Met welke organisatie gingen we naar Daintree en Cape Tribulation?',
        antwoorden: ['Billy Tea Safaris', 'Croc and Roll Tours', 'Dingo Drives', 'Wallaby Wheels'],
        weetje: 'Billy tea is thee uit een blikken keteltje boven een kampvuur.',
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
        vraag: 'Waar lunchten we na ons bezoek aan de Pinnacles?',
        antwoorden: ['Cervantes', 'Fremantle', 'Geraldton', 'Margaret River'],
        weetje: 'Het vissersdorp staat bekend om zijn kreeft.',
      },
      {
        vraag: 'Van welk Nederlands schip liggen de resten in een museum in Fremantle?',
        antwoorden: ['De Batavia', 'De Halve Maen', 'De Amsterdam', 'De Zeven Provinciën'],
        weetje: 'Het schip verging in 1629. Een nagebouwde Batavia ligt in Lelystad.',
      },
      {
        vraag: 'In welke stad stapten we over op weg naar Perth?',
        plaatje: 'kaart-vlucht',
        alt: 'Een kaart van Australië met een vlucht van Cairns naar Perth en een vraagteken in het noorden',
        antwoorden: ['Darwin', 'Broome', 'Katherine', 'Townsville'],
        weetje: 'Het was de langste reisdag binnen Australië. De klok ging in twee stappen twee uur terug.',
      },
      {
        vraag: 'Wat kon je op onze laatste excursie doen in de duinen van Lancelin?',
        antwoorden: ['Sandboarden', 'Kamelen rijden', 'Paragliden', 'Strandzeilen'],
        weetje: 'Eerst reden we er met een speciale bus op vier aangedreven wielen door het zand.',
      },
      {
        vraag: 'Waaruit bestaan de Pinnacles, de pilaren in de woestijn boven Perth?',
        antwoorden: ['Kalk van schelpen', 'Versteende bomen', 'Gestolde lava', 'Zout uit zee'],
        weetje: 'De wind blies het losse zand weg en de pilaren bleven staan.',
      },
      {
        vraag: 'In welke oceaan zakt bij Perth de zon?',
        plaatje: 'golf',
        alt: 'Een hoge golf voor een ondergaande zon',
        antwoorden: ['De Indische Oceaan', 'De Stille Oceaan', 'De Zuidelijke Oceaan', 'De Tasmanzee'],
        weetje: 'In Sydney komt de zon juist op uit zee. Dat is de Stille Oceaan.',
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
