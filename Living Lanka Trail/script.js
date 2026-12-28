const regions = [
  {
    id: "anuradhapura",
    name: "Anuradhapura",
    description: "The first capital and around it",
  },
  {
    id: "sigiriya",
    name: "Sigiriya to Polonnaruwa",
    description: "Rocks, caves and a medieval city",
  },
  {
    id: "kandy",
    name: "Kandy, the hills and the south",
    description: "A temple, a peak and rock carvings",
  },
];

const places = [
  {
    id: "anuradhapura",
    region: "anuradhapura",
    name: "Anuradhapura",
    sinhala: "අනුරාධපුරය",
    type: "Sacred city, UNESCO 1982",
    x: 174,
    y: 331,
    text: "The island's first great capital, founded in the 4th century BC and the seat of kings for more than a thousand years. Stupas, monastery platforms and bathing tanks are spread over several kilometres. The Jetavanaramaya stupa, built in the 3rd century AD, was once among the tallest buildings in the world.",
    lookFor:
      "The site is too big to walk. Hire a bicycle or a tuk-tuk, and start with the Sri Maha Bodhi and Ruwanweliseya.",
    photo: {
      width: 1200,
      height: 877,
      alt: "The great brick dome of the Jetavanaramaya stupa against a blue sky.",
      author: "Wimukthi Bandara",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Jetavanaramaya_Stupa_profile.jpg",
    },
  },
  {
    id: "ruwanweli",
    region: "anuradhapura",
    name: "Ruwanweliseya",
    sinhala: "රුවන්වැලිසෑය",
    type: "Great stupa",
    x: 173,
    y: 323,
    text: "Begun by King Dutugemunu in the 2nd century BC, and rebuilt in the 20th century after long years in ruin. It rises about 103 metres, and a wall of stone elephants surrounds its platform. It is a living place of worship, not a ruin.",
    lookFor:
      "Come at dusk on a full-moon day, when pilgrims in white walk around the stupa with flowers and oil lamps.",
    photo: {
      width: 803,
      height: 1200,
      alt: "The great white dome of Ruwanweliseya.",
      author: "Philip Nalangan",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File%3ARuwanwelisaya_Anuradhapura_Sri_Lanka_1.jpg",
    },
  },
  {
    id: "bodhi",
    region: "anuradhapura",
    name: "Jaya Sri Maha Bodhi",
    sinhala: "ජය ශ්‍රී මහා බෝධිය",
    type: "Sacred fig tree",
    x: 173,
    y: 324,
    text: "A fig tree grown from a branch of the tree at Bodh Gaya, under which the Buddha is said to have reached enlightenment. The nun Sanghamitta brought the branch here in the 3rd century BC. It is often called the oldest living tree planted by people with a recorded planting date.",
    lookFor:
      "Iron crutches hold up its old branches. Watch people tie prayer flags and pour water at the railing.",
    photo: {
      width: 1200,
      height: 750,
      alt: "The stone platform and gateway around the sacred bodhi tree, with pilgrims in white on the steps.",
      author: "A.Savin",
      licence: "FAL",
      source:
        "https://commons.wikimedia.org/wiki/File:SL_Anuradhapura_asv2020-01_img05_Jaya_Sri_Maha_Bodhi.jpg",
    },
  },
  {
    id: "ranmasu",
    region: "anuradhapura",
    name: "Ranmasu Uyana",
    sinhala: "රන්මසු උයන",
    type: "Royal pleasure garden",
    x: 170,
    y: 325,
    text: "A royal garden of about 16 hectares below the Isurumuniya rock temple. Its ponds and baths are cut into the rock and fed from the Tissa Wewa reservoir. The channels and sluices still show how well the old engineers handled water.",
    lookFor:
      "Find the Sakwala Chakraya, a circle of carved lines on a rock face. Nobody is sure what it means. Some call it a map of the universe.",
    photo: {
      width: 1200,
      height: 900,
      alt: "A rectangular stone bath cut into the rock in the Ranmasu Uyana garden.",
      author: "L Manju",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File%3ARanmasu_Uyana.jpg",
    },
  },
  {
    id: "mihintale",
    region: "anuradhapura",
    name: "Mihintale",
    sinhala: "මිහින්තලේ",
    type: "Hill monastery",
    x: 197,
    y: 323,
    text: "Tradition says the monk Mahinda met King Devanampiya Tissa on this hill in the 3rd century BC, and Buddhism came to Sri Lanka. About 1,840 granite steps climb past a monastery refectory and a hospital to the stupa at the top. It is 12 km east of Anuradhapura.",
    lookFor:
      "Climb early, before the stone gets hot. On the Poson full moon in June the steps are full of people in white.",
    photo: {
      width: 900,
      height: 1200,
      alt: "A white stupa and a large white Buddha statue among palm trees at Mihintale.",
      author: "Josep Renalias Lohen11",
      licence: "CC BY 4.0",
      source: "https://commons.wikimedia.org/wiki/File%3AMihintale_-_Stupa_Ambasthala_i_Buda.jpg",
    },
  },
  {
    id: "ritigala",
    region: "anuradhapura",
    name: "Ritigala",
    sinhala: "රිටිගල",
    type: "Forest monastery",
    x: 228,
    y: 371,
    text: "Monks lived on this forest mountain from the 1st century BC. At 766 metres it is the highest point on the north-central plain. What remains are paved paths, ponds and pairs of stone platforms joined by bridges, with no images, because the monks here lived very simply.",
    lookFor:
      "The mountain has been a strict nature reserve since 1941. Visitors keep to the archaeological path at its base.",
    photo: {
      width: 1200,
      height: 797,
      alt: "The stone foundations of a monastery building among tall forest trees.",
      author: "Prof Ranga Sai",
      licence: "CC BY 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Monastery-Ritigala-SriLanka.png",
    },
  },
  {
    id: "hatthikucchi",
    region: "anuradhapura",
    name: "Hatthikucchi Viharaya",
    sinhala: "හත්ථිකුච්ඡි විහාරය",
    type: "Boulder monastery",
    x: 147,
    y: 399,
    text: "A ruined monastery near Mahagalkadawala, about 3.5 km off the Padeniya to Anuradhapura road. Its shrines, from about the 3rd century, were built around and into great natural boulders. Few visitors stop here.",
    lookFor: "The name means 'elephant's belly' in Pali. Look for the boulder that gave the place its name.",
    photo: {
      width: 1200,
      height: 675,
      alt: "Low stone platforms and steps of a ruined monastery in a forest clearing.",
      author: "L Manju",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Hatthikuchchi_Vihara_2.jpg",
    },
  },
  {
    id: "yapahuwa",
    region: "anuradhapura",
    name: "Yapahuwa",
    sinhala: "යාපහුව",
    type: "Rock fortress, 13th century",
    x: 155,
    y: 431,
    text: "A capital for little more than ten years in the 13th century, built on a granite rock while the Tooth Relic was kept here. Its steep stone stairway is carved with lions, dancers and musicians, and is often called the finest stonework of its time.",
    lookFor:
      "The lion on the stairway has become a national symbol. It appeared on an old five-rupee note. The climb above the stairway is rough.",
    photo: {
      width: 1200,
      height: 900,
      alt: "A carved stone lion beside the stairway at Yapahuwa.",
      author: "Kurun at English Wikipedia",
      licence: "CC BY-SA 3.0",
      source: "https://commons.wikimedia.org/wiki/File%3AYapahuwa_Lion.jpg",
    },
  },
  {
    id: "sigiriya",
    region: "sigiriya",
    name: "Sigiriya",
    sinhala: "සීගිරිය",
    type: "Rock fortress, UNESCO 1982",
    x: 247,
    y: 403,
    text: "King Kashyapa built his palace on top of this 200-metre granite rock in the 5th century. The water gardens, the Mirror Wall, the painted women on the rock face and the giant lion paws at the last stairway survive. It is the most visited historic site in Sri Lanka.",
    lookFor:
      "About 1,200 steps. Start when the gates open, or in the late afternoon, to avoid the midday heat.",
    photo: {
      width: 1200,
      height: 900,
      alt: "Sigiriya rock rising above the trees at the end of a long garden path.",
      author: "Bernard Gagnon",
      licence: "CC BY-SA 3.0",
      source: "https://commons.wikimedia.org/wiki/File:Sigiriya.jpg",
    },
  },
  {
    id: "pidurangala",
    region: "sigiriya",
    name: "Pidurangala",
    sinhala: "පිදුරංගල",
    type: "Rock monastery",
    x: 246,
    y: 401,
    text: "The rock just north of Sigiriya. Monks lived here before Kashyapa built his fortress, and a large reclining Buddha of brick and plaster lies part of the way up. From the top you get the best view of Sigiriya itself.",
    lookFor: "The last part is a scramble over boulders. Wear proper shoes and go in daylight.",
    photo: {
      width: 1200,
      height: 900,
      alt: "The brick reclining Buddha under a rock overhang on Pidurangala.",
      author: "Ibbs2019",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File%3AReclining_buddha_at_pidurangala_peak.jpg",
    },
  },
  {
    id: "dambulla",
    region: "sigiriya",
    name: "Dambulla Cave Temple",
    sinhala: "දඹුල්ල ලෙන් විහාරය",
    type: "Cave temple, UNESCO 1991",
    x: 224,
    y: 424,
    text: "Five caves under one rock overhang, painted and filled with Buddha figures over about two thousand years. The murals cover some 2,100 square metres. Painters followed the folds of the rock, so the ceiling hangs like patterned cloth.",
    lookFor: "Let your eyes adjust before you move. Flash photography harms the paint.",
    photo: {
      width: 1200,
      height: 803,
      alt: "A seated Buddha with painted figures in a cave of the Dambulla temple.",
      author: "Philip Nalangan",
      licence: "CC BY 4.0",
      source: "https://commons.wikimedia.org/wiki/File%3ABuddha_Dambulla_7.jpg",
    },
  },
  {
    id: "namal",
    region: "sigiriya",
    name: "Jathika Namal Uyana",
    sinhala: "ජාතික නාමල් උයන",
    type: "Ironwood forest",
    x: 220,
    y: 393,
    text: "A forest of na trees, the national tree of Sri Lanka, about 15 km from Dambulla. It is said to have been planted as a monastic sanctuary, and is often called the largest ironwood forest in Asia. Behind it rise bare hills of pink quartz.",
    lookFor: "Walk under the na trees in the morning, then climb the quartz before the open rock gets hot.",
    photo: {
      width: 1200,
      height: 900,
      alt: "Bare pink quartz rock on a hilltop, looking out over forest to distant hills.",
      author: "Satheesha J.",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Namal_Uyana_pink_quartz_mountain.jpg",
    },
  },
  {
    id: "vatadage",
    region: "sigiriya",
    name: "Polonnaruwa Vatadage",
    sinhala: "පොළොන්නරුව වටදාගෙය",
    type: "Circular relic house",
    x: 295,
    y: 405,
    text: "A round stone shrine built to shelter a small stupa, and the best preserved of its kind in the country. It stands in the sacred quadrangle at the centre of Polonnaruwa, with a seated Buddha facing each of its four entrances.",
    lookFor:
      "Look at the moonstone at the steps. Moonstones here leave the bull out. One common explanation is that the bull is sacred to Shiva.",
    photo: {
      width: 1200,
      height: 760,
      alt: "The round stone relic house at Polonnaruwa, with carved guardstones and a moonstone at the foot of its steps.",
      author: "Philip Nalangan",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Polonnaruwa_Vatadage_Sri_Lanka.jpg",
    },
  },
  {
    id: "tooth",
    region: "kandy",
    name: "Temple of the Tooth, Kandy",
    sinhala: "ශ්‍රී දළදා මාළිගාව",
    type: "Sacred City of Kandy, UNESCO 1988",
    x: 222,
    y: 539,
    text: "The most sacred Buddhist shrine in Sri Lanka keeps a relic said to be a tooth of the Buddha. The relic itself is never shown. Drummers announce the offering, called thevava, three times a day, and each year the Esala Perahera fills the streets of Kandy for ten nights.",
    lookFor: "Cover your shoulders and knees. Stand near the drummers' hall for the evening offering.",
    photo: {
      width: 1200,
      height: 675,
      alt: "The white walls and octagonal tower of the Temple of the Tooth, reflected in its moat.",
      author: "A.Savin",
      licence: "FAL",
      source: "https://commons.wikimedia.org/wiki/File:SL_Kandy_asv2020-01_img34_Sacred_Tooth_Temple.jpg",
    },
  },
  {
    id: "sripada",
    region: "kandy",
    name: "Adam's Peak (Sri Pada)",
    sinhala: "ශ්‍රී පාදය",
    type: "Pilgrim peak, 2,243 m",
    x: 194,
    y: 639,
    text: "The mark on the summit is the footprint of the Buddha, of Shiva or of Adam, depending on who is climbing beside you. Buddhists, Hindus, Muslims and Christians all come here. Pilgrims climb by night from the December full moon to May and reach the top for sunrise.",
    lookFor:
      "At sunrise the mountain throws a perfect triangle of shadow across the clouds. Outside the season the path is unlit.",
    photo: {
      width: 1200,
      height: 900,
      alt: "The pointed summit of Adam's Peak above forest.",
      author: "Rehman Abubakr",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Adam%27s_Peak_-_February_2020_(4).jpg",
    },
  },
  {
    id: "adisham",
    region: "kandy",
    name: "Adisham Hall, Haputale",
    sinhala: "ඇඩිෂම් හෝල්",
    type: "Country house, 1931",
    x: 286,
    y: 647,
    text: "Sir Thomas Villiers, a British tea planter, built this stone house in 1931 in the style of an English country house. It is now a Benedictine monastery. Only the library and the living room are open to visitors.",
    lookFor:
      "It is closed on many days, so check before you go. The gardens and the orchard are the best part of the visit.",
    photo: {
      width: 1200,
      height: 800,
      alt: "Adisham, a grey stone country house with a lawn in front.",
      author: "AntanO",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File%3AAdisham_Bungalow.JPG",
    },
  },
  {
    id: "buduruwagala",
    region: "kandy",
    name: "Buduruwagala",
    sinhala: "බුදුරුවගල",
    type: "Rock-cut figures",
    x: 308,
    y: 662,
    text: "Seven figures carved into a rock face near Wellawaya, probably in the 10th century. A Buddha about 15 metres tall stands in the middle, the tallest standing Buddha on the island. The figures beside him come from Mahayana Buddhism, which is rare in Sri Lanka.",
    lookFor: "Traces of the original plaster and paint survive. Look closely at the central figure's robe.",
    photo: {
      width: 1200,
      height: 846,
      alt: "A rock face in the forest carved with a tall standing Buddha and smaller figures.",
      author: "Pasan",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File:Buduruwagala-site.jpg",
    },
  },
];

const traditions = [
  {
    id: "kandyan",
    name: "Kandyan dance",
    location: "Kandy and the hill country",
    text: "It grew out of the Kohomba Kankariya, a long village ritual held to bring health and good harvests. The silver ves headdress is treated as sacred. A dancer first wears it at a ceremony, after years of training.",
    photo: {
      width: 1200,
      height: 803,
      alt: "Two Kandyan dancers in silver headdresses and beaded breastplates spread their wide skirts on a dark stage.",
      author: "Philip Nalangan",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File%3AKandyan_Dance_Kandy_Sri_Lanka_2.jpg",
    },
  },
  {
    id: "drum",
    name: "Geta beraya",
    location: "Kandy and the hill country",
    text: "The long drum of the hill country is played with both hands, and each end has its own voice. Students learn to speak a rhythm before they play it. The drums lead the dancers, and they sound in temples every day.",
    photo: {
      width: 1200,
      height: 803,
      alt: "A drummer in a white turban plays a long double-headed drum tied at his waist.",
      author: "Philip Nalangan",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File%3AKandyan_Drum_Kandy_Sri_Lanka.jpg",
    },
  },
  {
    id: "raksha",
    name: "Raksha dance",
    location: "Ambalangoda and the south coast",
    text: "Rakshas are demon beings from old stories, and their masks close many kolam plays on the south coast. This one wears a crown of cobras. People also hang raksha masks at home to keep trouble away.",
    photo: {
      width: 1200,
      height: 919,
      alt: "A dancer in a red raksha mask crowned with cobras and a striped costume.",
      author: "Philip Nalangan",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File%3ADevil_Dance_Kandy_Sri_Lanka.jpg",
    },
  },
  {
    id: "sanni",
    name: "Sanni Yakuma",
    location: "The southern lowlands",
    text: "A night-long healing ritual. Eighteen masked demons, each linked to an illness, are called in, joked with and sent away. The laughter is part of the cure.",
    photo: {
      width: 1139,
      height: 1200,
      alt: "A large carved and painted mask panel with a central demon figure and rows of small faces on both sides.",
      author: "Jorge Láscar from Australia",
      licence: "CC BY 2.0",
      source:
        "https://commons.wikimedia.org/wiki/File%3ADaha_Ata_Sanniya_-_Raksha_masks_%285479278854%29.jpg",
    },
  },
  {
    id: "raban",
    name: "Raban",
    location: "Across the island",
    text: "A small raban is a hand drum that performers also spin on fingertips and sticks. The large kind stands on low legs over warm coals. At New Year in April, women sit around it and play together.",
    photo: {
      width: 1200,
      height: 1066,
      alt: "A performer in an orange turban balances a spinning raban drum on each hand.",
      author: "PIERRE ANDRE LECLERCQ",
      licence: "CC BY-SA 4.0",
      source: "https://commons.wikimedia.org/wiki/File%3AKandy_danses_sri_lankaises_orchestre_raban.jpg",
    },
  },
  {
    id: "angampora",
    name: "Angampora",
    location: "Village schools in several districts",
    text: "The island's own martial art joins bare-hand fighting with swords, sticks and shields. Tradition says the British banned it after the 1818 uprising, and that families kept teaching it in secret.",
    photo: {
      width: 1200,
      height: 801,
      alt: "Two angampora fighters face each other in dust and low light.",
      author: "Angampora",
      licence: "CC BY-SA 3.0",
      source: "https://commons.wikimedia.org/wiki/File%3AAngampora_fight_with_swords_and_shields.JPG",
    },
  },
];

const crafts = [
  {
    name: "String puppets",
    sinhala: "රූකඩ",
    location: "Ambalangoda, Balapitiya and Mirissa",
    text: "Families of the Gamwari lineage carve, dress, voice and dance wooden figures up to about a metre tall.",
    unesco: "UNESCO list, 2018",
  },
  {
    name: "Dumbara mats",
    sinhala: "දුම්බර රටා කලාල",
    location: "Kalasirigama and Alokagama, near Kandy",
    text: "Hana leaf fibre, scraped, dyed and woven on a floor loom. The same community once wove for the palace.",
    unesco: "UNESCO list, 2021",
  },
  {
    name: "Kithul tapping",
    sinhala: "කිතුල් මැදීම",
    location: "Wet-zone forest villages",
    text: "Tappers climb the fishtail palm and prepare its flower to give sap, then boil it down to treacle and jaggery.",
    unesco: "UNESCO list, 2025",
  },
  {
    name: "Beeralu lace",
    sinhala: "බීරළු",
    location: "Galle, Weligama, Mirissa and Dikwella",
    text: "Pins, a pillow and dozens of wooden bobbins. Many accounts say it came with the Portuguese. Makers say fewer daughters learn it now.",
  },
  {
    name: "Lacquer",
    sinhala: "ලාක්ෂා",
    location: "Angalmaduwa in the south, Matale in the hills",
    text: "Coloured resin pressed on to turned wood by the heat of friction. Matale workers draw the finest lines with a thumbnail.",
  },
  {
    name: "Palm-leaf books",
    sinhala: "පුස්කොළ පොත්",
    location: "Temple libraries across the island",
    text: "Young talipot leaves are boiled, dried and polished. A steel stylus cuts the letters and lamp black makes them visible.",
  },
];

const months = [
  {
    name: "Duruthu",
    sinhala: "දුරුතු",
    month: "January",
    festivals: [
      {
        name: "Duruthu Perahera, Kelaniya",
        text: "Marks the Buddha's first visit to the island, in Buddhist tradition.",
      },
      {
        name: "Thai Pongal",
        text: "Tamil families thank the sun with new rice cooked in milk. Everyone waits for the pot to boil over, because that is the luck.",
      },
    ],
  },
  {
    name: "Navam",
    sinhala: "නවම්",
    month: "February",
    festivals: [
      {
        name: "Navam Perahera, Colombo",
        text: "Gangaramaya temple's procession goes round Beira Lake.",
      },
      {
        name: "Maha Shivaratri",
        text: "A night without sleep for Shiva, in February or March. Koneswaram and Thiruketheeswaram fill up.",
      },
    ],
  },
  {
    name: "Medin",
    sinhala: "මැදින්",
    month: "March",
    festivals: [
      {
        name: "Sri Pada by night",
        text: "The climbing season is at its height. Strings of lamps mark the path up the mountain.",
      },
      {
        name: "Thread and tea",
        text: "Climbers tie a white thread on the way, and stalls keep kettles going until dawn.",
      },
    ],
  },
  {
    name: "Bak",
    sinhala: "බක්",
    month: "April",
    festivals: [
      {
        name: "Sinhala and Tamil New Year",
        text: "The old year ends on 13 or 14 April, and the new one starts a few hours later. In between, nobody works.",
      },
      {
        name: "One island, one minute",
        text: "Hearths are lit at a time set by astrologers. Then milk rice, oil for the hair, rabana drums and swings under the trees.",
      },
    ],
  },
  {
    name: "Vesak",
    sinhala: "වෙසක්",
    month: "May",
    festivals: [
      {
        name: "Vesak lanterns",
        text: "Homes hang bamboo and tissue lanterns for the Buddha's birth, enlightenment and passing.",
      },
      {
        name: "Dansal",
        text: "Strangers hand out free food and drink at the roadside. Joining the queue is the polite thing to do.",
      },
    ],
  },
  {
    name: "Poson",
    sinhala: "පොසොන්",
    month: "June",
    festivals: [
      {
        name: "Poson at Mihintale",
        text: "Pilgrims in white climb to the place where Mahinda is said to have met the king.",
      },
      {
        name: "Anuradhapura fills",
        text: "Whole villages come by bus and sleep in rest halls near the bo tree.",
      },
    ],
  },
  {
    name: "Esala",
    sinhala: "ඇසළ",
    month: "July",
    festivals: [
      {
        name: "Kandy Esala Perahera begins",
        text: "Kap trees are planted, then the processions grow night by night until the Nikini full moon.",
      },
      {
        name: "Kataragama festival",
        text: "Walkers from Jaffna and the east arrive on foot after weeks on the Pada Yatra.",
      },
    ],
  },
  {
    name: "Nikini",
    sinhala: "නිකිණි",
    month: "August",
    festivals: [
      {
        name: "Last nights in Kandy",
        text: "The Randoli Perahera, with the tusker carrying the casket, followed by the water-cutting ceremony.",
      },
      {
        name: "Nallur festival, Jaffna",
        text: "25 days of music, silver and sandalwood, ending with the chariot.",
      },
    ],
  },
  {
    name: "Binara",
    sinhala: "බිනර",
    month: "September",
    festivals: [
      {
        name: "The rains retreat",
        text: "Monks stay in one monastery through the season, and villages bring them alms each day.",
      },
      {
        name: "Remembering the nuns",
        text: "Binara is linked with the founding of the order of Buddhist nuns.",
      },
    ],
  },
  {
    name: "Vap",
    sinhala: "වප්",
    month: "October",
    festivals: [
      {
        name: "Ploughing month",
        text: "Vap takes its name from sowing. In legend even kings took a turn at the plough.",
      },
      {
        name: "Katina robes",
        text: "A robe is cut, sewn and dyed in one day, then carried to the temple at dawn.",
      },
    ],
  },
  {
    name: "Il",
    sinhala: "ඉල්",
    month: "November",
    festivals: [
      {
        name: "Deepavali",
        text: "Hindu homes light rows of lamps at the new moon, in late October or November.",
      },
      {
        name: "End of the robe season",
        text: "The last Katina processions come before the Il full moon.",
      },
    ],
  },
  {
    name: "Unduvap",
    sinhala: "උඳුවප්",
    month: "December",
    festivals: [
      {
        name: "Sanghamitta Day",
        text: "Remembers the nun who brought the bo sapling to Anuradhapura in the 3rd century BC.",
      },
      {
        name: "Christmas on the Negombo coast",
        text: "Catholic fishing towns build cribs and light whole streets. Up in the hills, the Sri Pada season opens.",
      },
    ],
  },
];

const sources = [
  {
    name: "Holidify: Historical places in Sri Lanka",
    url: "https://www.holidify.com/collections/historical-places-in-sri-lanka",
  },
  {
    name: "Wikimedia Commons, for every photo of a place",
    url: "https://commons.wikimedia.org/",
  },
  {
    name: "UNESCO: World Heritage in Sri Lanka",
    url: "https://whc.unesco.org/en/statesparties/lk",
  },
  {
    name: "UNESCO: Rūkada Nātya string puppet drama",
    url: "https://ich.unesco.org/en/RL/rkada-ntya-traditional-string-puppet-drama-in-sri-lanka-01370",
  },
  {
    name: "UNESCO: Dumbara Ratā Kalāla",
    url: "https://ich.unesco.org/en/RL/01693",
  },
  {
    name: "UNESCO: Kithul tapping",
    url: "https://ich.unesco.org/en/RL/kithul-madeema-kithul-kapeema-02318",
  },
  {
    name: "Moonstones of Sri Lanka",
    url: "https://en.wikipedia.org/wiki/Sandakada_pahana",
  },
  {
    name: "Yapahuwa",
    url: "https://en.wikipedia.org/wiki/Yapahuwa",
  },
  {
    name: "Ritigala",
    url: "https://en.wikipedia.org/wiki/Ritigala",
  },
  {
    name: "Buduruwagala",
    url: "https://en.wikipedia.org/wiki/Buduruwagala",
  },
];

const daysPerLunarMonth = 29.530588861;
const millisecondsPerDay = 24 * 60 * 60 * 1000;
const firstNewMoonOf2000 = Date.UTC(2000, 0, 6);

function fullMoonDate(lunarMonth) {
  const months = lunarMonth + 0.5;
  const centuries = months / 1236.85;
  const eccentricity = 1 - 0.002516 * centuries;

  const sin = (degrees) => Math.sin((degrees * Math.PI) / 180);
  const sunAngle = 2.5534 + 29.1053567 * months;
  const moonAngle = 201.5643 + 385.81693528 * months;
  const latitudeAngle = 160.7108 + 390.67050284 * months;

  const averageDay = 2451550.09766 + daysPerLunarMonth * months + 0.00015437 * centuries ** 2;
  const correction =
    -0.40614 * sin(moonAngle) +
    0.17302 * eccentricity * sin(sunAngle) +
    0.01614 * sin(2 * moonAngle) +
    0.01043 * sin(2 * latitudeAngle) +
    0.00734 * eccentricity * sin(moonAngle - sunAngle) -
    0.00515 * eccentricity * sin(moonAngle + sunAngle) +
    0.00209 * eccentricity ** 2 * sin(2 * sunAngle) -
    0.00111 * sin(moonAngle - 2 * latitudeAngle);

  const julianDayOf1970 = 2440587.5;
  const clockCorrection = 69 * 1000;
  const daysSince1970 = averageDay + correction - julianDayOf1970;
  return new Date(daysSince1970 * millisecondsPerDay - clockCorrection);
}

function monthInSriLanka(date) {
  const month = date.toLocaleString("en-GB", { timeZone: "Asia/Colombo", month: "numeric" });
  return Number(month) - 1;
}

function findNextFullMoons() {
  const twelveHoursAgo = Date.now() - millisecondsPerDay / 2;
  const daysSince2000 = (twelveHoursAgo - firstNewMoonOf2000) / millisecondsPerDay;
  const firstLunarMonth = Math.floor(daysSince2000 / daysPerLunarMonth) - 1;
  const fullMoons = {};

  for (let i = 0; i < 16; i++) {
    const date = fullMoonDate(firstLunarMonth + i);
    const month = monthInSriLanka(date);
    if (date > twelveHoursAgo && !fullMoons[month]) {
      fullMoons[month] = date;
    }
  }
  return fullMoons;
}

function byId(id) {
  return document.getElementById(id);
}

function markPressed(container, isPressed) {
  for (const button of container.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", isPressed(button));
  }
}

function highlightNavigation() {
  const links = document.querySelectorAll(".top nav a");

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (!visible) return;

      for (const link of links) {
        if (link.hash === "#" + visible.target.id) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: "-45% 0px -50%" },
  );

  for (const section of document.querySelectorAll("section[id]")) {
    observer.observe(section);
  }
}

let currentPlace = places[0];

function placesInRegion(regionId) {
  return places.filter((place) => place.region === regionId);
}

function showRegions() {
  byId("region-tabs").innerHTML = regions
    .map(
      (region) => `
    <button type="button" data-region="${region.id}">
      <b>${region.name}</b>
      <span>${region.description}</span>
    </button>`,
    )
    .join("");
}

function showPlaceList() {
  const regionPlaces = placesInRegion(currentPlace.region);

  byId("place-list").innerHTML = regionPlaces
    .map(
      (place) => `
    <button type="button" data-place="${place.id}">
      <img src="assets/thumbs/${place.id}.webp" width="320" height="240" alt="">
      ${place.name}
    </button>`,
    )
    .join("");
}

function showMap() {
  const dots = places.map((place) => {
    const position = `cx="${place.x}" cy="${place.y}"`;
    if (place.region !== currentPlace.region) {
      return `<circle class="other-dot" ${position} r="5"/>`;
    }
    return `
      <circle class="dot" ${position} r="10"/>
      <circle class="dot-button" data-place="${place.id}" ${position} r="24">
        <title>${place.name}</title>
      </circle>`;
  });

  const map = byId("map");
  map.setAttribute("aria-label", `Map of Sri Lanka showing ${currentPlace.name}`);
  map.innerHTML = `
    <image href="assets/island.svg" width="500" height="840"/>
    ${dots.join("")}
    <g class="pin" transform="translate(${currentPlace.x} ${currentPlace.y})">
      <path d="M0 4C-10-22-32-34-32-60A32 32 0 0 1 32-60C32-34 10-22 0 4Z"/>
      <circle cy="-60" r="12"/>
    </g>`;
}

function showPlaceCard() {
  const place = currentPlace;
  const regionPlaces = placesInRegion(place.region);
  const position = regionPlaces.indexOf(place) + 1;
  const isFirst = position === 1;
  const isLast = position === regionPlaces.length;

  byId("place-card").innerHTML = `
    <div class="photo-print">
      <figure>
        <img src="assets/places/${place.id}.jpg" alt="${place.photo.alt}"
          width="${place.photo.width}" height="${place.photo.height}">
      </figure>
    </div>
    <div>
      <p class="type">${place.type}</p>
      <h3>${place.name}</h3>
      <p class="sinhala" lang="si">${place.sinhala}</p>
      <p>${place.text}</p>
      <p class="look-for"><b>Look for:</b> ${place.lookFor}</p>
      <div class="steps">
        <span>Place ${position} of ${regionPlaces.length}</span>
        <button class="btn outline" type="button" id="previous-place" ${isFirst ? "disabled" : ""}>Previous</button>
        <button class="btn" type="button" id="next-place" ${isLast ? "disabled" : ""}>Next place</button>
      </div>
    </div>`;
}

function selectPlace(place) {
  const regionChanged = place.region !== currentPlace.region;
  currentPlace = place;

  if (regionChanged) showPlaceList();
  showMap();
  showPlaceCard();
  markPressed(byId("region-tabs"), (button) => button.dataset.region === place.region);
  markPressed(byId("place-list"), (button) => button.dataset.place === place.id);
}

function selectClickedPlace(event) {
  const target = event.target.closest("[data-place]");
  if (!target) return;
  selectPlace(places.find((place) => place.id === target.dataset.place));
}

function stepToPlace(event) {
  const button = event.target.closest("button");
  if (!button) return;

  const step = button.id === "next-place" ? 1 : -1;
  selectPlace(places[places.indexOf(currentPlace) + step]);

  let nextFocus = byId(button.id);
  if (nextFocus.disabled) {
    nextFocus = byId("place-card").querySelector("button:not(:disabled)");
  }
  nextFocus.focus({ preventScroll: true });
}

function setUpPlaces() {
  showRegions();
  showPlaceList();
  selectPlace(currentPlace);

  byId("region-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) selectPlace(placesInRegion(button.dataset.region)[0]);
  });
  byId("place-list").addEventListener("click", selectClickedPlace);
  byId("map").addEventListener("click", selectClickedPlace);
  byId("place-card").addEventListener("click", stepToPlace);
}

function showTraditions() {
  byId("tradition-list").innerHTML = traditions
    .map(
      (tradition) => `
    <article>
      <figure>
        <img src="assets/traditions/${tradition.id}.jpg" alt="${tradition.photo.alt}" loading="lazy"
          width="${tradition.photo.width}" height="${tradition.photo.height}">
      </figure>
      <h3>${tradition.name}</h3>
      <p class="location">${tradition.location}</p>
      <p>${tradition.text}</p>
    </article>`,
    )
    .join("");
}

function showCrafts() {
  byId("craft-list").innerHTML = crafts
    .map(
      (craft) => `
    <div>
      <dt>${craft.name}<span lang="si">${craft.sinhala}</span></dt>
      <dd class="location">${craft.location}</dd>
      <dd>${craft.text}</dd>
      ${craft.unesco ? `<dd class="unesco">${craft.unesco}</dd>` : ""}
    </div>`,
    )
    .join("");
}

function showSources() {
  byId("sources").innerHTML = sources
    .map(
      (source) => `
    <li><a href="${source.url}">${source.name}</a></li>`,
    )
    .join("");
}

const nextFullMoons = findNextFullMoons();
let currentMonth = monthInSriLanka(new Date());
let wheelAngle = currentMonth * -30;

function showWheelNames() {
  byId("wheel-names").innerHTML = months
    .map(
      (month, index) => `
    <button type="button" style="--position: ${index}" data-month="${index}"
      aria-label="${month.name}, ${month.month}"><span>${month.name}</span></button>`,
    )
    .join("");
}

function showMonth() {
  const month = months[currentMonth];
  const fullMoon = nextFullMoons[currentMonth];
  const festivals = month.festivals.map((festival) => `<li><b>${festival.name}</b>${festival.text}</li>`);

  let fullMoonText = "";
  if (fullMoon) {
    const date = fullMoon.toLocaleDateString("en-GB", {
      timeZone: "Asia/Colombo",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    fullMoonText = `<p class="full-moon">Next full moon: ${date}</p>`;
  }

  byId("month").innerHTML = `
    <div>
      <h3>${month.name}</h3>
      <p><span lang="si">${month.sinhala}</span>, ${month.month}</p>
      ${fullMoonText}
    </div>
    <ul>${festivals.join("")}</ul>`;

  byId("wheel").style.setProperty("--angle", wheelAngle + "deg");
  markPressed(byId("wheel-names"), (button) => Number(button.dataset.month) === currentMonth);
}

function turnWheel(steps) {
  currentMonth = (currentMonth + steps + 12) % 12;
  wheelAngle -= steps * 30;
  showMonth();
}

function turnToClickedMonth(event) {
  const button = event.target.closest("button");
  if (!button) return;

  let steps = Number(button.dataset.month) - currentMonth;
  if (steps >= 6) steps -= 12;
  if (steps < -6) steps += 12;
  turnWheel(steps);
}

function setUpCalendar() {
  showWheelNames();
  showMonth();
  requestAnimationFrame(() => byId("wheel").classList.add("ready"));

  byId("previous-month").addEventListener("click", () => turnWheel(-1));
  byId("next-month").addEventListener("click", () => turnWheel(1));
  byId("wheel-names").addEventListener("click", turnToClickedMonth);
}

highlightNavigation();
setUpPlaces();
showTraditions();
showCrafts();
setUpCalendar();
showSources();
