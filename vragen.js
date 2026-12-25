// De vragen van Ondersteboven. Alleen inhoud, de code staat in app.js.
//
// Zet het goede antwoord steeds vooraan, de app husselt de antwoorden zelf. Een ronde mag meer of
// minder dan acht vragen hebben. Bij elke ronde hoort een beeld met dezelfde naam als het id, dus
// beeld/sydney.jpg bij de ronde 'sydney'. Met plek kies je welk deel van die brede tekening je op een
// telefoon en op de postzegel ziet, van 0 (links) tot 100 (rechts).
//
// Houd een vraag kort, want de speler heeft maar 20 seconden, en een antwoord op één regel, dus hooguit
// zo'n 20 tekens. Een vraag met een plaatje noemt de naam ervan, dus 'wombat' voor beeld/vraag-wombat.svg.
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
        alt: 'Een stalen boogbrug met vier torens boven het water',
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
        vraag: 'Welk dier trekt in oktober langs Sydney?',
        plaatje: 'bultrug',
        alt: 'Een groot zeedier met een lange borstvin',
        antwoorden: ['Een bultrug', 'Een orka', 'Een potvis', 'Een doejong'],
        weetje: 'Bultruggen zwemmen dan met hun kalveren naar het zuiden.',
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
        vraag: 'Rond welk meer ging de wandeling bij Cradle Mountain?',
        antwoorden: ['Dove Lake', 'Blue Lake', 'Lake Eyre', 'Lake Thetis'],
        weetje: 'Het rondje is ongeveer zes kilometer. Je komt er alleen met de pendelbus.',
      },
      {
        vraag: 'Welk dier zochten we bij Ronny Creek?',
        plaatje: 'wombat',
        alt: 'Een gedrongen dier op vier korte poten',
        antwoorden: ['Een wombat', 'Een quoll', 'Een koala', 'Een bever'],
        weetje: 'Zijn keutels zijn blokjes. Die rollen niet weg, en zo bakent hij zijn territorium af.',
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
        alt: 'Een vogel met een kuif van lange veren',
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
        vraag: 'Welk stekelig dier leeft bij Tower Hill?',
        plaatje: 'echidna',
        alt: 'Een dier met stekels en een spitse snuit',
        antwoorden: ['Een echidna', 'Een egel', 'Een stekelvarken', 'Een numbat'],
        weetje: 'Alleen de echidna en het vogelbekdier zijn zoogdieren die eieren leggen.',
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
        vraag: 'Wat halen Aboriginals al eeuwen uit de Ochre Pits?',
        antwoorden: ['Kleurstof', 'Goud', 'Zout', 'Edelstenen'],
        weetje: 'Met de oker beschilderen ze bijvoorbeeld hun lichaam bij ceremonies.',
      },
      {
        vraag: 'Waar stopte de bus in Alice Springs voordat we naar het hotel gingen?',
        antwoorden: ['Bij de supermarkt', 'Bij het casino', 'Bij het postkantoor', 'Bij de slijterij'],
        weetje: 'Het hotel had geen restaurant, dus we kochten er ontbijt en lunch voor de volgende dag.',
      },
      {
        vraag: 'Welke berg zien velen aan voor Uluru?',
        plaatje: 'tafelberg',
        alt: 'Een brede rode berg met een platte top',
        antwoorden: ['Mount Conner', 'Mount Ossa', 'Mount Lofty', 'Mount Zeil'],
        weetje: 'Zijn bijnaam is Fooluru. We reden erlangs op weg naar Alice Springs.',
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
        vraag: 'Welk dier klimt door het regenwoud van Daintree?',
        plaatje: 'boomkangoeroe',
        alt: 'Een dier met een lange staart op een tak',
        antwoorden: ['Een boomkangoeroe', 'Een koala', 'Een luiaard', 'Een opossum'],
        weetje: 'Hij leeft bijna helemaal in de bomen. Je ziet hem maar zelden.',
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
        vraag: 'Welke loopvogel leeft in het regenwoud van Daintree?',
        plaatje: 'kasuaris',
        alt: 'Een loopvogel met een helm op zijn kop',
        antwoorden: ['Een kasuaris', 'Een emoe', 'Een struisvogel', 'Een brolga'],
        weetje: 'Hij heeft een klauw als een dolk. Kom dus niet te dichtbij.',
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
        vraag: 'Waar zag Willem de Vlamingh de quokka’s van Rottnest Island voor aan?',
        antwoorden: ['Ratten', 'Konijnen', 'Biggen', 'Vossen'],
        weetje: 'Hij noemde het eiland ’t Eylandt ’t Rottenest.',
      },
      {
        vraag: 'Wat kon je op onze laatste excursie doen in de duinen van Lancelin?',
        antwoorden: ['Sandboarden', 'Kamelen rijden', 'Paragliden', 'Strandzeilen'],
        weetje: 'Eerst reden we er met een speciale bus op vier aangedreven wielen door het zand.',
      },
      {
        vraag: 'Waaruit bestaan deze pilaren boven Perth?',
        plaatje: 'pilaren',
        alt: 'Lichte pilaren in een gele zandvlakte',
        antwoorden: ['Kalk van schelpen', 'Versteende bomen', 'Gestolde lava', 'Zout uit zee'],
        weetje: 'Dit zijn de Pinnacles. De wind blies het losse zand weg en de pilaren bleven staan.',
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
