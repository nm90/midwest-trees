// Species data for the Midwest Trees study app.
//
// Fields:
//   id        unique slug (used in URLs and progress storage)
//   common    primary common name
//   aka       other common names
//   sci       scientific name (also used to look up photos)
//   family    botanical family
//   cat       category key (see CATEGORIES)
//   habitats  habitat keys (see HABITATS)
//   origin    "native" | "introduced" (native to the Midwest or not)
//   idTips    what to look for to recognise it in the field
//   facts     short "did you know" notes (not uses — those go in `uses`)
//   uses      { edible?, medicinal?, practical? }: arrays of short notes; at
//             least one kind. Medicinal notes describe traditional or studied
//             uses, never dosing advice.
//   caution   optional safety note: toxic parts, look-alikes, interactions
//   wiki      optional Wikipedia article title when it differs from `sci`

export const CATEGORIES = {
  oak: { label: "Oaks", emoji: "🍂" },
  maple: { label: "Maples & Buckeyes", emoji: "🍁" },
  nut: { label: "Walnuts, Hickories & Beech", emoji: "🌰" },
  conifer: { label: "Conifers", emoji: "🌲" },
  flowering: { label: "Flowering & Fruit Trees", emoji: "🌸" },
  broadleaf: { label: "Other Broadleaf Trees", emoji: "🌳" },
  nonnative: { label: "Non-native & Invasive", emoji: "⚠️" },
};

export const USES = {
  edible: { label: "Edible", emoji: "🍽️", heading: "Food & drink" },
  medicinal: { label: "Medicinal", emoji: "🌿", heading: "Traditional medicine" },
  practical: { label: "Practical", emoji: "🛠️", heading: "Wood, craft & practical uses" },
};

export const HABITATS = {
  upland: "Upland hardwood forest",
  bottomland: "Floodplains & riverbanks",
  savanna: "Oak savanna & prairie edge",
  northwoods: "Northwoods & bogs",
  yard: "Yards, streets & parks",
  edge: "Fencerows & old fields",
};

export const SPECIES = [
  // ───────────── Oaks ─────────────
  {
    id: "white-oak",
    common: "White Oak",
    aka: ["Eastern white oak", "Stave oak"],
    sci: "Quercus alba",
    family: "Fagaceae",
    cat: "oak",
    habitats: ["upland", "savanna", "yard"],
    origin: "native",
    idTips:
      "Leaves with 7–9 rounded, finger-like lobes and no bristle tips, pale underneath. Light ash-grey bark breaking into loose, scaly vertical plates. Acorns sit in a shallow, warty cup and ripen in a single year.",
    facts: [
      "The state tree of Illinois, chosen by a vote of schoolchildren.",
      "Its wood's pores are plugged with tyloses, which is what makes it watertight.",
    ],
    uses: {
      edible: [
        "The acorns are among the least bitter of any oak. Shelled, soaked in changes of water to leach out tannins, then dried, they grind into a sweet, nutty flour or can be roasted whole.",
      ],
      medicinal: [
        "The tannin-rich inner bark was boiled into an astringent wash for cuts, sores and sore throats, and taken for diarrhea, by Native peoples and settlers alike.",
      ],
      practical: [
        "Tight-grained, watertight wood for whiskey and wine barrels, timber framing, flooring and boats.",
        "Split into thin splints for baskets and chair seats.",
      ],
    },
    caution:
      "Raw acorns are high in tannins and can upset the stomach and kidneys; always leach them first.",
  },
  {
    id: "bur-oak",
    common: "Bur Oak",
    aka: ["Mossycup oak"],
    sci: "Quercus macrocarpa",
    family: "Fagaceae",
    cat: "oak",
    habitats: ["savanna", "upland", "bottomland", "yard"],
    origin: "native",
    idTips:
      "Fiddle-shaped leaves: a pair of deep sinuses near the middle almost reach the midrib, with a broad, wavy-lobed upper half. Big acorns half-wrapped in a cup with a shaggy, mossy fringe. Thick, deeply furrowed bark; twigs often have corky ridges.",
    facts: [
      "Its thick, corky bark lets it survive prairie fires, making it the signature tree of Midwest oak savannas.",
      "It has the largest acorns of any native North American oak.",
      "Iowa's state tree is simply “the oak” — and the bur oak is the one most often pictured.",
    ],
    uses: {
      edible: [
        "The huge acorns are relatively low in tannin. Leached and roasted, or ground into meal, they were a staple for Native peoples of the prairie edge.",
      ],
      medicinal: [
        "Like other oaks, its bark was used as an astringent wash for wounds and skin sores.",
      ],
      practical: [
        "Heavy, rot-resistant wood for fence posts, barrels, railroad ties and beams; also a long-burning firewood.",
        "A tough, drought-tolerant shade tree that lives for centuries.",
      ],
    },
    caution:
      "Leach acorns before eating; raw ones are bitter and hard on the stomach.",
  },
  {
    id: "northern-red-oak",
    common: "Northern Red Oak",
    aka: ["Red oak", "Champion oak"],
    sci: "Quercus rubra",
    family: "Fagaceae",
    cat: "oak",
    habitats: ["upland", "yard"],
    origin: "native",
    idTips:
      "Leaves with 7–11 pointed, bristle-tipped lobes; the sinuses go only about halfway to the midrib. On the upper trunk, look for “ski trails”: long, flat, shiny grey stripes between darker furrows. Large acorns with a shallow, beret-like cup.",
    facts: [
      "Like all red oaks, its acorns take two years to ripen.",
      "Red oak wood is so porous you can blow bubbles through the end grain of a short piece.",
    ],
    uses: {
      edible: [
        "The acorns are very bitter. They need long leaching (several days of water changes, or a cold-water soak in a mesh bag in a stream) before they make a usable flour.",
      ],
      medicinal: [
        "The astringent bark was brewed into a gargle for sore throats and a wash for skin irritations.",
      ],
      practical: [
        "One of the most used woods for flooring, cabinets and furniture, and an excellent firewood.",
        "Its open pores make it useless for liquid-tight barrels — unlike white oak.",
      ],
    },
    caution:
      "Leach acorns well; raw red-oak acorns are especially high in tannins.",
  },
  {
    id: "black-oak",
    common: "Black Oak",
    aka: ["Yellow-bark oak", "Quercitron"],
    sci: "Quercus velutina",
    family: "Fagaceae",
    cat: "oak",
    habitats: ["savanna", "upland"],
    origin: "native",
    idTips:
      "Glossy, dark green, bristle-tipped leaves that vary a lot in lobing, often rusty-fuzzy beneath. Fuzzy, grey, angled buds. Dark, blocky bark; nick it and the inner bark is bright yellow-orange.",
    facts: [
      "It hybridises readily with other red oaks, which can make some trees hard to pin down.",
      "Thrives on dry, sandy soils — it dominates the black oak savannas of the Indiana Dunes.",
    ],
    uses: {
      edible: [
        "Bitter acorns, edible only after thorough leaching; most often left for deer, turkeys and blue jays.",
      ],
      medicinal: [
        "The astringent inner bark was used as a wash for sores and a gargle for sore mouths.",
      ],
      practical: [
        "The yellow inner bark yields quercitron, a yellow dye, and tannin for tanning leather.",
        "Good firewood and lower-grade lumber.",
      ],
    },
    caution:
      "Leach acorns before eating.",
  },
  {
    id: "pin-oak",
    common: "Pin Oak",
    aka: ["Swamp Spanish oak"],
    sci: "Quercus palustris",
    family: "Fagaceae",
    cat: "oak",
    habitats: ["bottomland", "yard"],
    origin: "native",
    idTips:
      "Leaves with few, sharply bristle-tipped lobes and deep, U-shaped sinuses. A strong central trunk with lower branches drooping down, middle ones level and upper ones rising. Many short, stiff, pin-like twigs. Small striped acorns.",
    facts: [
      "Native to wet, poorly drained flats, yet it's one of the most planted street oaks.",
      "In alkaline soils its leaves turn yellow (iron chlorosis), and it often holds dead brown leaves through winter.",
    ],
    uses: {
      edible: [
        "Small, bitter acorns — edible after leaching, but mostly a key food for wood ducks and other waterfowl.",
      ],
      practical: [
        "A fast-growing shade and street tree for wet sites.",
        "Knotty wood (from all those pin-like twigs) is used for rough lumber and firewood.",
      ],
    },
    caution:
      "Leach acorns before eating.",
  },
  {
    id: "swamp-white-oak",
    common: "Swamp White Oak",
    aka: ["Bicolor oak"],
    sci: "Quercus bicolor",
    family: "Fagaceae",
    cat: "oak",
    habitats: ["bottomland", "yard"],
    origin: "native",
    idTips:
      "Leaves widest toward the tip with shallow, wavy lobes or coarse teeth; dark green above and whitish-fuzzy beneath. Acorns usually in pairs on long stalks. Bark on upper branches peels in curly, papery flakes.",
    facts: [
      "The species name bicolor refers to the two-toned leaves.",
      "It tolerates both flooding and compacted city soil, so it's a favourite street and park tree.",
    ],
    uses: {
      edible: [
        "Its white-oak-group acorns are fairly sweet; leach briefly, then roast or grind into flour.",
      ],
      practical: [
        "Heavy, strong wood sold as “white oak” for furniture, flooring, barrels and boatbuilding.",
        "A flood- and compaction-tolerant tree for rain gardens and city streets.",
      ],
    },
    caution:
      "Leach acorns before eating.",
  },
  {
    id: "chinkapin-oak",
    common: "Chinkapin Oak",
    aka: ["Yellow chestnut oak", "Chinquapin oak"],
    sci: "Quercus muehlenbergii",
    family: "Fagaceae",
    cat: "oak",
    habitats: ["upland", "savanna"],
    origin: "native",
    idTips:
      "Unlobed leaves with coarse, regular, sharp-pointed teeth, like a chestnut leaf. Light grey, flaky bark. Small acorns with a thin cup.",
    facts: [
      "Favours limestone bluffs and alkaline soils.",
      "Deer, turkeys and squirrels seek out its acorns before those of most other oaks.",
    ],
    uses: {
      edible: [
        "Some of the sweetest acorns of any oak; from good trees they can be roasted and eaten with little or no leaching.",
      ],
      practical: [
        "Durable wood for fence posts, railroad ties and fuel; sold as white oak lumber.",
        "A drought-tolerant shade tree for alkaline soils.",
      ],
    },
    caution:
      "Taste-test first: if an acorn is bitter, leach it.",
  },
  {
    id: "shingle-oak",
    common: "Shingle Oak",
    aka: ["Laurel oak"],
    sci: "Quercus imbricaria",
    family: "Fagaceae",
    cat: "oak",
    habitats: ["upland", "edge", "bottomland"],
    origin: "native",
    idTips:
      "Doesn't look like an oak: leaves are long, narrow and smooth-edged with no lobes, glossy above and downy below, ending in a single bristle tip. Bears acorns and often holds brown leaves into winter.",
    facts: [
      "Imbricaria means “overlapping like tiles”, after the shingles made from it.",
      "Easily mistaken for a willow or laurel until you spot the acorns.",
    ],
    uses: {
      edible: [
        "Bitter acorns that need leaching; mostly eaten by wildlife.",
      ],
      practical: [
        "Settlers split the straight-grained wood into roof shingles and clapboards.",
        "Tolerates shearing, so it makes a tall hedge or windbreak.",
      ],
    },
    caution:
      "Leach acorns before eating.",
  },

  // ───────────── Maples & buckeyes ─────────────
  {
    id: "sugar-maple",
    common: "Sugar Maple",
    aka: ["Hard maple", "Rock maple"],
    sci: "Acer saccharum",
    family: "Sapindaceae",
    cat: "maple",
    habitats: ["upland", "yard"],
    origin: "native",
    idTips:
      "Opposite leaves with 5 lobes separated by rounded, U-shaped sinuses and only a few large, blunt-pointed teeth. Sharp, brown, pointed buds. Paired seeds with U-shaped wings. Grey bark becomes rugged and plated with age. Brilliant orange-red fall colour.",
    facts: [
      "The state tree of Wisconsin.",
      "Its fall colour comes from pigments the tree unmasks — and makes — as chlorophyll breaks down.",
    ],
    uses: {
      edible: [
        "Sap tapped in late winter boils down to maple syrup and maple sugar (about 40:1).",
        "Fresh sap is a lightly sweet, refreshing drink, and the young winged seeds can be boiled or roasted.",
      ],
      medicinal: [
        "Some Native peoples drank inner-bark tea for coughs, and used maple sugar as a base for other medicines.",
      ],
      practical: [
        "Hard maple is the wood of basketball courts, bowling alleys, butcher blocks and baseball bats.",
        "One of the best firewoods of the northern forest.",
      ],
    },
  },
  {
    id: "red-maple",
    common: "Red Maple",
    aka: ["Swamp maple", "Soft maple"],
    sci: "Acer rubrum",
    family: "Sapindaceae",
    cat: "maple",
    habitats: ["bottomland", "upland", "northwoods", "yard"],
    origin: "native",
    idTips:
      "Opposite leaves with 3 (sometimes 5) lobes, V-shaped sinuses and many small sharp teeth, whitish underneath. Something is red in every season: buds, twigs, leaf stalks, early spring flowers or fall leaves. Smooth light grey bark on young trees.",
    facts: [
      "One of the most widespread trees in eastern North America, from swamps to dry ridges.",
      "Its red flowers open in very early spring, weeks before the leaves.",
    ],
    uses: {
      edible: [
        "Can be tapped for syrup, though its sap is less sweet and the season ends early because it buds out sooner.",
      ],
      medicinal: [
        "Cherokee and other peoples used inner-bark tea as an eyewash and for coughs.",
      ],
      practical: [
        "“Soft maple” lumber for furniture, pallets and turning.",
        "Boiled bark with iron gives a dark purple-black dye and ink.",
      ],
    },
    caution:
      "Wilted or dried red maple leaves are highly toxic to horses; keep fallen branches out of pastures.",
  },
  {
    id: "silver-maple",
    common: "Silver Maple",
    aka: ["Soft maple", "White maple"],
    sci: "Acer saccharinum",
    family: "Sapindaceae",
    cat: "maple",
    habitats: ["bottomland", "yard"],
    origin: "native",
    idTips:
      "Opposite leaves deeply cut into 5 lobes, the sinuses reaching most of the way to the centre, with bright silvery-white undersides that flash in the wind. Old bark breaks into long, shaggy strips. Large winged seeds drop in late spring.",
    facts: [
      "Fast-growing but weak-wooded; it was planted widely to replace elms lost to Dutch elm disease.",
      "A dominant tree of Midwest river floodplains.",
    ],
    uses: {
      edible: [
        "Can be tapped for syrup (less sugary than sugar maple).",
        "Its large seeds, shelled while young and green, can be boiled or roasted.",
      ],
      practical: [
        "Fast shade; soft wood for crates, pallets and pulp.",
      ],
    },
    caution:
      "Wilted leaves can poison horses, and its brittle limbs break in storms — keep it away from houses.",
  },
  {
    id: "boxelder",
    common: "Boxelder",
    aka: ["Ash-leaved maple", "Manitoba maple"],
    sci: "Acer negundo",
    family: "Sapindaceae",
    cat: "maple",
    habitats: ["bottomland", "edge", "yard"],
    origin: "native",
    idTips:
      "Opposite, compound leaves of 3–5 (up to 7) coarsely toothed leaflets — often mistaken for poison ivy. Green or purplish twigs with a whitish bloom that rubs off. Drooping clusters of V-shaped winged seeds.",
    facts: [
      "The only native North American maple with compound leaves.",
      "Boxelder bugs feed on its seeds and gather on sunny walls in fall.",
    ],
    uses: {
      edible: [
        "Dakota and other Plains peoples boiled boxelder sap into sugar; it makes a respectable syrup.",
      ],
      practical: [
        "Burls and red-streaked “flame boxelder” wood are prized by woodturners.",
        "A fast windbreak on harsh Plains sites.",
      ],
    },
  },
  {
    id: "ohio-buckeye",
    common: "Ohio Buckeye",
    aka: ["Fetid buckeye", "American buckeye"],
    sci: "Aesculus glabra",
    family: "Sapindaceae",
    cat: "maple",
    habitats: ["bottomland", "upland"],
    origin: "native",
    idTips:
      "Opposite, palmately compound leaves with 5 leaflets radiating like fingers. Spiny, leathery husk holding one or two shiny brown nuts with a pale “eye”. Crushed twigs and leaves smell unpleasant. One of the first trees to leaf out in spring.",
    facts: [
      "The state tree of Ohio — hence the Ohio State Buckeyes.",
      "Squirrels can eat the nuts that are poisonous to people and livestock.",
    ],
    uses: {
      medicinal: [
        "Folk tradition says a buckeye carried in your pocket wards off rheumatism. Its European cousin, horse chestnut, gives aescin, a processed extract used for vein problems — not something to make at home.",
      ],
      practical: [
        "Crushed nuts were once thrown into pools to stun fish (now illegal).",
        "Light, soft, non-splitting wood for carving, troughs and early artificial limbs.",
      ],
    },
    caution:
      "Nuts, leaves, bark and sprouts are poisonous. Some Native peoples leached and roasted the nuts in hard times, but it isn't safe to try.",
  },
  {
    id: "yellow-buckeye",
    common: "Yellow Buckeye",
    aka: ["Sweet buckeye", "Big buckeye"],
    sci: "Aesculus flava",
    family: "Sapindaceae",
    cat: "maple",
    habitats: ["upland", "bottomland"],
    origin: "native",
    idTips:
      "Opposite, palmately compound leaves of 5 leaflets, like Ohio buckeye, but the husk is smooth (not spiny) and the flowers are yellow. Bark breaks into large, smooth grey plates.",
    facts: [
      "The largest of the buckeyes; in the Midwest it reaches only the southern edges of Ohio, Indiana and Illinois.",
      "Despite the name “sweet buckeye”, its nuts are toxic.",
    ],
    uses: {
      medicinal: [
        "Like Ohio buckeye, carried as a lucky charm against rheumatism in Appalachian folk tradition.",
      ],
      practical: [
        "Soft, light wood for carving, crates and pulp.",
      ],
    },
    caution:
      "Despite the name “sweet buckeye”, the nuts and young shoots are poisonous.",
  },

  // ───────────── Walnuts, hickories & beech ─────────────
  {
    id: "black-walnut",
    common: "Black Walnut",
    aka: ["Eastern black walnut"],
    sci: "Juglans nigra",
    family: "Juglandaceae",
    cat: "nut",
    habitats: ["bottomland", "upland", "edge"],
    origin: "native",
    idTips:
      "Alternate, pinnate leaves with 15–23 leaflets; the end leaflet is often missing. Round green husks the size of a tennis ball that stain hands dark brown. Dark bark with a diamond pattern of ridges. Split a twig to see chambered pith.",
    facts: [
      "Its roots release juglone, which stunts tomatoes and many other plants growing beneath it.",
      "Squirrels bury far more walnuts than they find, planting new trees.",
    ],
    uses: {
      edible: [
        "Rich, strongly flavoured nuts: hull them, let them cure a few weeks, then crack (it takes a hammer or vise). Classic in black walnut ice cream, cookies and fudge.",
        "The sap can be tapped for a buttery syrup.",
      ],
      medicinal: [
        "Green hull preparations are a traditional remedy for ringworm and other skin fungi, and for intestinal worms.",
      ],
      practical: [
        "Hulls make a dark brown dye, ink and wood stain.",
        "Crushed shells are an industrial blasting grit; the dark heartwood is a premium furniture and gunstock wood.",
      ],
    },
    caution:
      "Hulls stain skin for weeks — wear gloves. Moldy hulls are toxic to dogs, and walnut shavings used as bedding can lame horses.",
  },
  {
    id: "butternut",
    common: "Butternut",
    aka: ["White walnut"],
    sci: "Juglans cinerea",
    family: "Juglandaceae",
    cat: "nut",
    habitats: ["upland", "bottomland"],
    origin: "native",
    idTips:
      "Like black walnut but with 11–17 leaflets and the end leaflet present. Oblong, sticky, lemon-shaped nuts. Lighter grey bark with flat-topped ridges. Leaf scars look like a monkey face with a fuzzy “eyebrow” above.",
    facts: [
      "Butternut canker, a fungal disease, has killed most butternuts; it is now rare across much of the Midwest.",
      "Homespun cloth dyed with its husks gave Confederate soldiers the nickname “butternuts”.",
    ],
    uses: {
      edible: [
        "Oily, sweet, mild nuts — many people rank them the best-tasting native nut.",
        "Immature green nuts were pickled whole, and the sap makes syrup.",
      ],
      medicinal: [
        "The inner bark was a well-known 19th-century laxative, listed in the US Pharmacopoeia.",
      ],
      practical: [
        "Husks give a yellow-brown dye.",
        "Soft, satiny wood (“white walnut”) is a carver's favourite, used for altars and furniture.",
      ],
    },
    caution:
      "If you find a healthy butternut, leave it standing and report it — survivors may carry resistance to butternut canker.",
  },
  {
    id: "shagbark-hickory",
    common: "Shagbark Hickory",
    aka: ["Shellbark", "Upland hickory"],
    sci: "Carya ovata",
    family: "Juglandaceae",
    cat: "nut",
    habitats: ["upland", "savanna"],
    origin: "native",
    idTips:
      "Unmistakable bark that peels in long, loose strips curling out at the ends. Pinnate leaves usually with 5 leaflets, the top three much larger. Large, scaly terminal bud. Nut in a thick husk that splits into four.",
    facts: [
      "The shaggy bark shelters roosting bats, including the endangered Indiana bat.",
    ],
    uses: {
      edible: [
        "Sweet, rich nuts; worth the work of cracking.",
        "Toasted bark simmered in water and sugar makes smoky shagbark hickory syrup.",
        "Native peoples pounded the nuts and boiled them into an oily “hickory milk” — powcohicora, the origin of the word “hickory”.",
      ],
      practical: [
        "The classic wood for axe and hammer handles, bows and smoking meat.",
        "One of the hottest-burning firewoods.",
      ],
    },
  },
  {
    id: "bitternut-hickory",
    common: "Bitternut Hickory",
    aka: ["Swamp hickory", "Yellowbud hickory"],
    sci: "Carya cordiformis",
    family: "Juglandaceae",
    cat: "nut",
    habitats: ["bottomland", "upland"],
    origin: "native",
    idTips:
      "Bright sulfur-yellow, flattened buds — the easiest clue in winter. Pinnate leaves with 7–11 slender leaflets. Tight grey bark with shallow, net-like ridges. Thin husk with four ridges on its upper half.",
    facts: [
      "Even squirrels leave its nuts until last.",
      "Often called the fastest-growing hickory.",
    ],
    uses: {
      practical: [
        "Settlers pressed the bitter nuts for lamp oil.",
        "Wood for tool handles, smoking meat and firewood.",
      ],
    },
    caution:
      "The nuts are intensely bitter and not worth eating.",
  },
  {
    id: "pignut-hickory",
    common: "Pignut Hickory",
    aka: ["Sweet pignut", "Broom hickory"],
    sci: "Carya glabra",
    family: "Juglandaceae",
    cat: "nut",
    habitats: ["upland"],
    origin: "native",
    idTips:
      "Pinnate leaves usually with 5 smooth leaflets. Pear- or fig-shaped nuts in a thin husk that only partly splits. Tight grey bark in a diamond pattern of interlacing ridges. Small buds.",
    facts: [
      "Named because settlers' free-roaming pigs fattened on its nuts.",
    ],
    uses: {
      edible: [
        "Nut quality varies from tree to tree — some sweet, some bitter; small and thick-shelled.",
      ],
      practical: [
        "Tough, shock-resistant wood for axe handles, wagon wheels and smoking meat.",
        "Excellent firewood.",
      ],
    },
  },
  {
    id: "pecan",
    common: "Pecan",
    aka: ["Illinois nut"],
    sci: "Carya illinoinensis",
    family: "Juglandaceae",
    cat: "nut",
    habitats: ["bottomland"],
    origin: "native",
    idTips:
      "Pinnate leaves with 9–17 narrow, slightly sickle-curved leaflets. Elongated, thin-shelled nuts in a four-winged husk. Tall tree with scaly, ridged grey-brown bark, found on rich river bottoms.",
    facts: [
      "The species name refers to Illinois: French traders bought “Illinois nuts” along the Mississippi.",
      "The largest of all the hickories; native north to Iowa, Illinois and Indiana.",
    ],
    uses: {
      edible: [
        "The same nut as in pies and pralines. Wild Midwest trees bear smaller nuts than orchard varieties, but many people find them more flavourful.",
      ],
      practical: [
        "Strong wood for flooring and furniture, and a favourite for smoking meat.",
        "A long-lived shade tree for bottomland sites.",
      ],
    },
  },
  {
    id: "american-beech",
    common: "American Beech",
    aka: ["Beech"],
    sci: "Fagus grandifolia",
    family: "Fagaceae",
    cat: "nut",
    habitats: ["upland"],
    origin: "native",
    idTips:
      "Smooth, light grey “elephant skin” bark, even on old trunks. Long, slender, sharply pointed cigar-shaped buds. Toothed leaves with straight, parallel side veins each ending in a tooth. Pale tan leaves often stay on young trees all winter. Triangular nuts in a bristly husk.",
    facts: [
      "Initials carved in its smooth bark can stay legible for decades.",
      "Beech leaf disease, caused by a tiny nematode, has spread from Ohio into Michigan and beyond.",
    ],
    uses: {
      edible: [
        "Small, triangular beechnuts are sweet and oily: eat them raw in small amounts, or roast them. Roasted, they were a coffee substitute.",
      ],
      practical: [
        "Dense wood for tool handles, flooring, clothespins and bentwood chairs.",
        "Beechwood chips are used to age and smoke foods.",
      ],
    },
    caution:
      "Large amounts of raw beechnuts can cause stomach upset; roasting helps.",
  },

  // ───────────── Conifers ─────────────
  {
    id: "eastern-white-pine",
    common: "Eastern White Pine",
    aka: ["White pine", "Weymouth pine"],
    sci: "Pinus strobus",
    family: "Pinaceae",
    cat: "conifer",
    habitats: ["northwoods", "upland", "yard"],
    origin: "native",
    idTips:
      "Soft, flexible, blue-green needles in bundles of five (one for each letter of W-H-I-T-E). Long, slender, slightly curved cones. Branches grow in level tiers, often swept to one side on old trees.",
    facts: [
      "The state tree of Michigan.",
      "Michigan and Wisconsin white pine helped rebuild Chicago after the Great Fire of 1871.",
    ],
    uses: {
      edible: [
        "Needles steeped in hot (not boiling) water make a lemony tea rich in vitamin C.",
        "The inner bark (cambium) was a famine food, eaten fresh or dried into flour.",
      ],
      medicinal: [
        "White pine bark was a main ingredient of 19th-century cough syrups, and the pitch was a salve for cuts and sores.",
      ],
      practical: [
        "Light, straight, easy-to-work lumber for houses, trim and furniture; once reserved for Royal Navy masts.",
        "Pitch makes a waterproof glue and sealant.",
      ],
    },
    caution:
      "Avoid pine-needle tea in pregnancy; never use yew, which looks needle-like but is deadly.",
  },
  {
    id: "red-pine",
    common: "Red Pine",
    aka: ["Norway pine"],
    sci: "Pinus resinosa",
    family: "Pinaceae",
    cat: "conifer",
    habitats: ["northwoods"],
    origin: "native",
    idTips:
      "Long (4–6 in) needles in pairs that snap cleanly when bent. Reddish-orange bark in flat, scaly plates. Small, egg-shaped cones without prickles.",
    facts: [
      "The state tree of Minnesota, where it's still widely called Norway pine.",
      "Planted in straight rows by the Civilian Conservation Corps across the cutover north in the 1930s.",
    ],
    uses: {
      edible: [
        "Needle tea and inner bark were used like white pine's.",
      ],
      medicinal: [
        "Pitch was applied to wounds and boils as a drawing salve.",
      ],
      practical: [
        "Straight trunks for utility poles, log cabins and lumber.",
      ],
    },
    caution:
      "Avoid pine-needle tea in pregnancy.",
  },
  {
    id: "jack-pine",
    common: "Jack Pine",
    aka: ["Gray pine", "Scrub pine"],
    sci: "Pinus banksiana",
    family: "Pinaceae",
    cat: "conifer",
    habitats: ["northwoods", "savanna"],
    origin: "native",
    idTips:
      "Short (1–1.5 in), stiff, slightly twisted needles in pairs, spread apart in a V. Curved, lopsided cones that point toward the branch tip and stay closed on the tree for years. Often scraggly, on dry sand.",
    facts: [
      "Many of its cones are sealed with resin and open only in the heat of a fire.",
      "The rare Kirtland's warbler nests almost only in young jack pine stands, mainly in northern Michigan.",
    ],
    uses: {
      edible: [
        "The inner bark was a famine food in the far north.",
      ],
      medicinal: [
        "Cree and Ojibwe used the pitch as a poultice for cuts, boils and splinters.",
      ],
      practical: [
        "Pulpwood, poles and rough lumber.",
        "Fire-adapted jack pine stands are managed with planned burns and cuts to create habitat for Kirtland's warbler.",
      ],
    },
  },
  {
    id: "eastern-hemlock",
    common: "Eastern Hemlock",
    aka: ["Canada hemlock"],
    sci: "Tsuga canadensis",
    family: "Pinaceae",
    cat: "conifer",
    habitats: ["northwoods", "upland"],
    origin: "native",
    idTips:
      "Short, flat needles on tiny stalks, with two white lines beneath. Graceful, drooping leader at the very top. Tiny cones, under an inch long, at branch tips. Deep shade beneath.",
    facts: [
      "Not related to poison hemlock; the name comes from a similar smell of crushed leaves.",
      "The invasive hemlock woolly adelgid has reached western Michigan and threatens its hemlock forests.",
    ],
    uses: {
      edible: [
        "Needle tea is rich in vitamin C — this tree is safe, unlike the herb poison hemlock.",
        "The inner bark was a famine food.",
      ],
      medicinal: [
        "The astringent bark was used as a wash for wounds and a gargle for sore throats; needle tea for colds.",
      ],
      practical: [
        "Its bark was the main source of tannin for 19th-century American leather tanneries — whole forests were cut just for bark.",
        "Rough wood for barn framing and lath.",
      ],
    },
    caution:
      "Poison hemlock (Conium) is a deadly carrot-family herb with ferny leaves. Only use the tree, and only when you're sure of it.",
  },
  {
    id: "tamarack",
    common: "Tamarack",
    aka: ["American larch", "Hackmatack"],
    sci: "Larix laricina",
    family: "Pinaceae",
    cat: "conifer",
    habitats: ["northwoods"],
    origin: "native",
    idTips:
      "A conifer that loses its needles: soft needles in tufts of 10–20 on knobby short shoots, turning gold in fall before dropping. Tiny upright cones. Usually in bogs and wet swamps.",
    facts: [
      "One of very few deciduous conifers — a bare tamarack in winter can look dead.",
      "Grows farther north than almost any other North American tree, right up to the Arctic tree line.",
    ],
    uses: {
      medicinal: [
        "Ojibwe and other peoples used inner-bark poultices for wounds and burns, and bark tea for colds.",
      ],
      practical: [
        "Rot-resistant wood for fence posts, dock pilings and railroad ties.",
        "Curved root-and-trunk pieces made natural “knees” for wooden ship frames.",
      ],
    },
  },
  {
    id: "northern-white-cedar",
    common: "Northern White Cedar",
    aka: ["Arborvitae", "Eastern white cedar"],
    sci: "Thuja occidentalis",
    family: "Cupressaceae",
    cat: "conifer",
    habitats: ["northwoods", "yard"],
    origin: "native",
    idTips:
      "Flat, fan-like sprays of tiny overlapping scale leaves, fragrant when crushed. Small, upright, bud-like cones. Fibrous bark that peels in long, thin strips.",
    facts: [
      "“Arborvitae” means tree of life, a name given after the scurvy cure.",
      "The most common hedge evergreen in Midwest yards.",
    ],
    uses: {
      medicinal: [
        "Leaf tea, rich in vitamin C, is thought to have cured Jacques Cartier's crew of scurvy in 1536; leaf preparations were also used for coughs and aching joints.",
      ],
      practical: [
        "Rot-resistant wood for fence posts, shingles and log cabins.",
        "Thin, bendable cedar strips form the ribs and planking of birchbark canoes.",
        "Cedar leaf oil is used in liniments and fragrances.",
      ],
    },
    caution:
      "Contains thujone, which is toxic in quantity: no regular or strong teas, and avoid entirely in pregnancy.",
  },
  {
    id: "eastern-redcedar",
    common: "Eastern Redcedar",
    aka: ["Red juniper", "Pencil cedar"],
    sci: "Juniperus virginiana",
    family: "Cupressaceae",
    cat: "conifer",
    habitats: ["edge", "savanna"],
    origin: "native",
    idTips:
      "Dense, often narrow, pointed crown. Two kinds of foliage: prickly needles on young growth and tiny scales on older sprays. Waxy blue, berry-like cones. Thin, reddish bark that shreds in strips.",
    facts: [
      "Not a true cedar but a juniper.",
      "Without fire it quickly spreads into prairies and pastures.",
    ],
    uses: {
      edible: [
        "The blue, berry-like cones can season game and sauces like juniper berries — in small amounts.",
      ],
      medicinal: [
        "Plains peoples used cone and leaf teas for colds and coughs, and still burn the foliage as a cleansing smudge.",
      ],
      practical: [
        "Aromatic red heartwood lines cedar chests and closets to repel moths; it was once the main pencil wood.",
        "Rot-resistant fence posts and windbreaks.",
      ],
    },
    caution:
      "Foliage and cones are toxic in large amounts; avoid in pregnancy.",
  },
  {
    id: "balsam-fir",
    common: "Balsam Fir",
    aka: ["Balsam", "Canada balsam"],
    sci: "Abies balsamea",
    family: "Pinaceae",
    cat: "conifer",
    habitats: ["northwoods"],
    origin: "native",
    idTips:
      "Flat, blunt, fragrant needles with two white stripes beneath; pulled off, they leave a round, suction-cup-like scar. Smooth grey bark with resin blisters. Upright purple cones that fall apart on the tree.",
    facts: [
      "A classic Christmas tree, prized for its fragrance and needles that stay on.",
      "Moose browse it heavily through the winter.",
    ],
    uses: {
      edible: [
        "Needle tea; the soft resin was chewed as gum.",
      ],
      medicinal: [
        "Resin from the bark blisters was dabbed on cuts, burns and sores as an antiseptic, and steamed and inhaled for colds.",
      ],
      practical: [
        "Christmas trees, wreaths and fragrant balsam pillows.",
        "Canada balsam resin was used to glue lenses and mount microscope slides.",
      ],
    },
  },
  {
    id: "white-spruce",
    common: "White Spruce",
    aka: ["Cat spruce", "Black Hills spruce"],
    sci: "Picea glauca",
    family: "Pinaceae",
    cat: "conifer",
    habitats: ["northwoods"],
    origin: "native",
    idTips:
      "Stiff, sharp, four-sided needles that roll between your fingers, each on a small woody peg. Crushed needles smell skunky. Slender, flexible cones that fall each year.",
    facts: [
      "The skunky smell of crushed needles earned it the nickname “cat spruce”.",
      "South Dakota's state tree is the Black Hills spruce, a variety of white spruce.",
    ],
    uses: {
      edible: [
        "Bright green spring tips are edible raw, in syrup or salt, and brewed into vitamin-C-rich spruce beer.",
      ],
      medicinal: [
        "Pitch was used as a salve for wounds and to draw out splinters.",
      ],
      practical: [
        "Split roots were the thread for sewing birchbark canoes and baskets.",
        "Resonant wood for guitar and piano soundboards.",
      ],
    },
  },
  {
    id: "black-spruce",
    common: "Black Spruce",
    aka: ["Bog spruce"],
    sci: "Picea mariana",
    family: "Pinaceae",
    cat: "conifer",
    habitats: ["northwoods"],
    origin: "native",
    idTips:
      "Very narrow, spire-like tree with a dense, club-shaped tuft at the top. Short, blue-green needles. Small, purplish, egg-shaped cones clustered near the top that stay on for years. Grows in sphagnum bogs.",
    facts: [
      "Lower branches that touch the moss can take root and grow into new trees.",
      "Its small cones can stay on the tree for years, many opening only after a fire.",
    ],
    uses: {
      edible: [
        "Spring tips and spruce beer, as with white spruce.",
        "Its hardened resin was sold as America's first commercial chewing gum, in Maine in 1848.",
      ],
      medicinal: [
        "Pitch salve for cuts and sores.",
      ],
      practical: [
        "Long-fibred pulp for paper; roots for lashing and sewing.",
      ],
    },
  },
  {
    id: "baldcypress",
    common: "Baldcypress",
    aka: ["Bald cypress", "Swamp cypress"],
    sci: "Taxodium distichum",
    family: "Cupressaceae",
    cat: "conifer",
    habitats: ["bottomland", "yard"],
    origin: "native",
    idTips:
      "Soft, flat, feathery needles in two rows that turn rusty orange and drop in fall — whole branchlets fall with them. Swollen, buttressed base; knobby “knees” poke up from the roots in wet ground. Round, wrinkled cones.",
    facts: [
      "Native to the swamps of southern Illinois, Indiana and Missouri, where some trees are estimated at around 1,000 years old.",
      "Hardy enough to be planted in yards much farther north.",
    ],
    uses: {
      practical: [
        "Called “wood eternal”: its decay-resistant heartwood was used for shingles, docks, boats, water tanks and coffins.",
        "Knees are carved into folk-art lamps and decoys.",
        "A tough yard tree for wet spots and rain gardens.",
      ],
    },
  },

  // ───────────── Flowering & fruit trees ─────────────
  {
    id: "eastern-redbud",
    common: "Eastern Redbud",
    aka: ["Judas tree"],
    sci: "Cercis canadensis",
    family: "Fabaceae",
    cat: "flowering",
    habitats: ["upland", "edge", "yard"],
    origin: "native",
    idTips:
      "In early spring, clusters of small magenta-pink, pea-like flowers burst straight from bare twigs, branches and even the trunk. Smooth, heart-shaped leaves. Flat, brown pea pods hang on into winter.",
    facts: [
      "A member of the pea family, which shows in its flowers and pods.",
      "The state tree of Oklahoma.",
    ],
    uses: {
      edible: [
        "The flowers are edible raw — tangy, pea-like and rich in vitamin C — in salads, or pickled.",
        "Very young pods can be cooked like snow peas.",
      ],
      medicinal: [
        "Native peoples used bark tea for fevers and chest congestion.",
      ],
      practical: [
        "An early-spring nectar source for bees.",
        "A small, adaptable ornamental.",
      ],
    },
  },
  {
    id: "flowering-dogwood",
    common: "Flowering Dogwood",
    aka: ["Dogwood"],
    sci: "Cornus florida",
    family: "Cornaceae",
    cat: "flowering",
    habitats: ["upland", "yard"],
    origin: "native",
    idTips:
      "Four big white “petals” (really bracts) around a button of tiny flowers in spring. Opposite leaves whose veins curve toward the tip; tear a leaf gently and stretchy white threads hold it together. Blocky, alligator-like bark. Glossy red berries.",
    facts: [
      "The state tree of Missouri.",
      "Dogwood anthracnose, a fungal disease, has killed many wild dogwoods.",
    ],
    uses: {
      medicinal: [
        "The bitter bark was used as a quinine substitute for malaria and fevers, notably in the Confederacy during the Civil War.",
        "Twigs were chewed into frayed “chew sticks” to clean teeth.",
      ],
      practical: [
        "Very hard, smooth-wearing wood for textile-mill shuttles and spindles, mallets and golf club heads.",
      ],
    },
    caution:
      "The red berries are for the birds — they are not edible for people.",
  },
  {
    id: "serviceberry",
    common: "Downy Serviceberry",
    aka: ["Juneberry", "Shadbush"],
    sci: "Amelanchier arborea",
    family: "Rosaceae",
    cat: "flowering",
    habitats: ["upland", "edge", "yard"],
    origin: "native",
    idTips:
      "Small tree with clouds of white, five-petalled, strap-like flowers in early spring before the leaves fully open. Smooth grey bark with faint vertical streaks. Finely toothed oval leaves. Small berries ripen red to purple in June.",
    facts: [
      "Folklore says it's named because it bloomed when roads thawed enough for preachers to hold spring services.",
      "Its flowers are among the first food for spring bees.",
    ],
    uses: {
      edible: [
        "The June berries taste like a nutty blueberry: eat them fresh, or bake them into pies and jam.",
        "Plains peoples dried serviceberries and pounded them into pemmican.",
      ],
      practical: [
        "Hard, straight shoots for arrow shafts and tool handles.",
        "A four-season yard tree that feeds dozens of bird species.",
      ],
    },
  },
  {
    id: "black-cherry",
    common: "Black Cherry",
    aka: ["Wild black cherry", "Rum cherry"],
    sci: "Prunus serotina",
    family: "Rosaceae",
    cat: "flowering",
    habitats: ["upland", "edge"],
    origin: "native",
    idTips:
      "Young bark is smooth and reddish with horizontal lines (lenticels); old bark breaks into dark, upturned flakes like burnt potato chips. Narrow, glossy leaves with fine teeth and a fuzz of orange hairs along the midrib beneath. Drooping spikes of white flowers, then dark cherries.",
    facts: [
      "Its fruit feeds more than 30 species of birds.",
      "Black knot fungus makes the lumpy black swellings often seen on its twigs.",
    ],
    uses: {
      edible: [
        "Ripe cherries make jelly, syrup, wine and “cherry bounce” (fruit steeped in rum or brandy — hence “rum cherry”). Spit out the pits.",
      ],
      medicinal: [
        "Wild cherry bark is a classic cough remedy and is still used to flavour cough syrups and lozenges.",
      ],
      practical: [
        "Reddish-brown heartwood is prized for fine furniture and cabinets.",
        "A favourite wood for smoking meat.",
      ],
    },
    caution:
      "Leaves, twigs, bark and pits contain cyanide-forming compounds. Wilted leaves can kill livestock; never eat the pits.",
  },
  {
    id: "american-plum",
    common: "American Plum",
    aka: ["Wild plum"],
    sci: "Prunus americana",
    family: "Rosaceae",
    cat: "flowering",
    habitats: ["edge", "savanna"],
    origin: "native",
    idTips:
      "Small tree that suckers into dense thickets. Side twigs end in sharp thorn-like spurs. Fragrant white flowers before the leaves in spring. Sharply toothed leaves. Small red-to-yellow plums in late summer.",
    facts: [
      "Its thickets shelter birds and are often seen along prairie fencerows.",
      "Blooms are an early feast for native bees.",
    ],
    uses: {
      edible: [
        "Tart-sweet plums for eating fresh, jam, jelly and fruit leather; Plains peoples dried them for winter.",
      ],
      practical: [
        "Rootstock for grafting cultivated plums.",
        "Its thickets make windbreaks and wildlife cover.",
      ],
    },
    caution:
      "Leaves, twigs and pits contain cyanide-forming compounds; don't eat the pits.",
  },
  {
    id: "pawpaw",
    common: "Pawpaw",
    aka: ["Indiana banana", "Hoosier banana"],
    sci: "Asimina triloba",
    family: "Annonaceae",
    cat: "flowering",
    habitats: ["bottomland", "upland"],
    origin: "native",
    idTips:
      "Understory tree in clonal patches, with large (to 12 in), drooping, tropical-looking leaves widest toward the tip that smell of green pepper when crushed. Maroon, bell-shaped spring flowers. Green, potato-shaped fruits in late summer.",
    facts: [
      "The largest edible fruit native to the United States; it's Ohio's state native fruit.",
      "Its leaves are the only food of zebra swallowtail caterpillars.",
    ],
    uses: {
      edible: [
        "Ripe fruit (soft, fragrant, in September) has a banana-mango custard flavour. Scoop out the flesh for eating fresh, ice cream, bread or beer. It doesn't keep or ship well.",
      ],
      medicinal: [
        "Bark and seeds contain acetogenins, studied in labs as anti-cancer compounds; seed powder was a folk remedy for head lice.",
      ],
      practical: [
        "Native peoples twisted the fibrous inner bark into rope and nets.",
        "Extracts are used as a natural insecticide.",
      ],
    },
    caution:
      "Eat only the flesh: the skin and seeds are toxic, and some people get an upset stomach or a rash from handling the fruit.",
  },
  {
    id: "persimmon",
    common: "American Persimmon",
    aka: ["Common persimmon", "Possumwood"],
    sci: "Diospyros virginiana",
    family: "Ebenaceae",
    cat: "flowering",
    habitats: ["edge", "upland"],
    origin: "native",
    idTips:
      "Dark bark broken into small, square, blocky plates like alligator skin. Smooth-edged, glossy, oval leaves. Orange fruit about 1–2 in across that hangs on after the leaves drop.",
    facts: [
      "A member of the ebony family.",
      "Folklore says the shape inside a split seed — spoon, knife or fork — predicts the winter.",
    ],
    uses: {
      edible: [
        "Only fully ripe fruit — soft, wrinkled, often after frost — is sweet, like dates. It's the star of Indiana persimmon pudding.",
        "Roasted seeds were a Civil War coffee substitute.",
      ],
      medicinal: [
        "The astringent unripe fruit and bark were used for sore throats and diarrhea.",
      ],
      practical: [
        "Its hard, shock-resistant wood (an ebony relative) made the heads of classic “persimmon woods” golf clubs and textile shuttles.",
      ],
    },
    caution:
      "Unripe fruit is fiercely astringent, and eating lots of it can form hard masses (bezoars) in the stomach.",
  },
  {
    id: "cockspur-hawthorn",
    common: "Cockspur Hawthorn",
    aka: ["Thorn-apple", "Hawthorn"],
    sci: "Crataegus crus-galli",
    family: "Rosaceae",
    cat: "flowering",
    habitats: ["edge", "savanna"],
    origin: "native",
    idTips:
      "Low, flat-topped, wide-spreading tree armed with long (2–3 in), straight, needle-sharp thorns. Glossy, spoon-shaped leaves widest near the tip and toothed only on the upper half. White flowers in spring; small dull-red haws in fall.",
    facts: [
      "Crus-galli means “rooster's spur”, after the thorns.",
      "Shrikes sometimes impale their prey on hawthorn thorns.",
    ],
    uses: {
      edible: [
        "The haws are mealy raw but make jelly or fruit leather when cooked (strain out the seeds).",
      ],
      medicinal: [
        "Hawthorn berries, leaves and flowers are a long-standing heart tonic, and remain under study for heart failure.",
      ],
      practical: [
        "The long thorns served as awls, pins and fish hooks.",
        "Planted as an impenetrable living fence; tough wood for tool handles.",
      ],
    },
    caution:
      "Seeds contain cyanide-forming compounds. Hawthorn can interact with heart and blood pressure medicines — check with a doctor.",
  },
  {
    id: "prairie-crabapple",
    common: "Prairie Crabapple",
    aka: ["Iowa crabapple", "Wild crabapple"],
    sci: "Malus ioensis",
    family: "Rosaceae",
    cat: "flowering",
    habitats: ["savanna", "edge"],
    origin: "native",
    idTips:
      "Small, thicket-forming tree with stout, thorn-like spur shoots. Fragrant pink buds open to pinkish-white apple blossoms in late spring. Toothed, sometimes shallowly lobed leaves. Small, hard, waxy green apples.",
    facts: [
      "Native to the prairies and savannas of the Midwest; the species name means “of Iowa”.",
      "The fruit softens over winter and feeds birds and wildlife.",
    ],
    uses: {
      edible: [
        "Too sour raw, but cooked down they make excellent jelly, cider and preserves. Native peoples buried them over winter to soften and sweeten.",
      ],
      practical: [
        "So rich in pectin that a few crabapples help other jams set.",
        "Hard wood for tool handles and smoking meat.",
      ],
    },
    caution:
      "The seeds contain cyanide-forming compounds; don't eat the cores in quantity.",
  },
  {
    id: "sassafras",
    common: "Sassafras",
    aka: ["White sassafras"],
    sci: "Sassafras albidum",
    family: "Lauraceae",
    cat: "flowering",
    habitats: ["edge", "upland"],
    origin: "native",
    idTips:
      "Three leaf shapes on one tree: plain ovals, two-lobed “mittens” and three-lobed leaves. Bright green twigs smell spicy, like root beer, when scratched. Brilliant orange-red fall colour. Forms colonies along field edges.",
    facts: [
      "Its root bark once flavoured root beer.",
      "Spicebush swallowtail caterpillars feed on its leaves.",
    ],
    uses: {
      edible: [
        "Dried, ground leaves are filé powder, which thickens and flavours gumbo.",
        "Young leaves can be nibbled raw; they taste lemony and mucilaginous.",
      ],
      medicinal: [
        "Root-bark tea was a famous spring tonic, and sassafras was one of the first exports from Virginia to Europe, sold as a cure-all.",
      ],
      practical: [
        "Aromatic, rot-resistant wood for fence posts and small boats.",
        "The bark gives an orange dye.",
      ],
    },
    caution:
      "The roots and bark contain safrole, a likely carcinogen banned as a food additive by the FDA in 1960. Avoid root tea; the leaves contain little.",
  },
  {
    id: "northern-catalpa",
    common: "Northern Catalpa",
    aka: ["Cigar tree", "Hardy catalpa"],
    sci: "Catalpa speciosa",
    family: "Bignoniaceae",
    cat: "flowering",
    habitats: ["bottomland", "yard"],
    origin: "native",
    idTips:
      "Huge, heart-shaped leaves (to 12 in) arranged in whorls of three. Showy clusters of white, frilly flowers with purple and yellow spots inside in early summer. Long, thin, bean-like pods hang all winter.",
    facts: [
      "Originally native only to a small area near where the Ohio meets the Mississippi; now planted throughout the Midwest.",
      "Tiny nectar glands on its leaves attract ants, which help guard it from leaf-eaters.",
    ],
    uses: {
      practical: [
        "Planted in plantations for rot-resistant fence posts and railroad ties.",
        "Catalpa sphinx caterpillars (“catalpa worms”) are raised on it as prized fishing bait.",
      ],
    },
    caution:
      "The pods, seeds and roots are not edible.",
  },

  // ───────────── Other broadleaf trees ─────────────
  {
    id: "eastern-cottonwood",
    common: "Eastern Cottonwood",
    aka: ["Plains cottonwood", "Necklace poplar"],
    sci: "Populus deltoides",
    family: "Salicaceae",
    cat: "broadleaf",
    habitats: ["bottomland"],
    origin: "native",
    idTips:
      "Triangular leaves with coarse, curved teeth on flattened stalks, so they rattle and flutter in the breeze. Thick, deeply furrowed grey bark on massive trunks. Fluffy cotton-carried seeds fill the air in early summer.",
    facts: [
      "The state tree of both Kansas and Nebraska.",
      "A landmark for pioneers crossing the plains, where it meant water.",
    ],
    uses: {
      edible: [
        "Plains peoples ate the sweet inner bark and young shoots in spring, and fed the bark to horses in winter.",
      ],
      medicinal: [
        "The sticky, fragrant spring buds are infused in oil to make “Balm of Gilead” salve for sore muscles and dry skin.",
      ],
      practical: [
        "Light wood for crates, pallets and plywood; once hollowed into dugout canoes.",
        "Dry cottonwood root is a classic hand-drill fire-starting wood.",
      ],
    },
    caution:
      "The bud salve contains salicin, like aspirin; skip it if you're allergic to aspirin.",
  },
  {
    id: "quaking-aspen",
    common: "Quaking Aspen",
    aka: ["Trembling aspen", "Popple"],
    sci: "Populus tremuloides",
    family: "Salicaceae",
    cat: "broadleaf",
    habitats: ["northwoods", "edge"],
    origin: "native",
    idTips:
      "Small, round leaves with fine teeth and a short point, on flattened stalks that make them tremble in the slightest breeze. Smooth, pale greenish-white bark with black scars and knots. Grows in clonal groves.",
    facts: [
      "The most widely distributed tree in North America.",
      "A single grove can be one organism joined by its roots; Utah's “Pando” clone is one of the largest living things on Earth.",
    ],
    uses: {
      edible: [
        "The inner bark is a spring famine food.",
      ],
      medicinal: [
        "The bark contains salicin and was brewed for fever and pain, much like willow; the chalky powder on the bark was a folk sunscreen.",
      ],
      practical: [
        "Splinter-free, resin-free wood for sauna benches, chopsticks, matches and tongue depressors.",
        "Pulp and oriented strand board.",
      ],
    },
    caution:
      "Contains salicin; avoid if you can't take aspirin.",
  },
  {
    id: "paper-birch",
    common: "Paper Birch",
    aka: ["White birch", "Canoe birch"],
    sci: "Betula papyrifera",
    family: "Betulaceae",
    cat: "broadleaf",
    habitats: ["northwoods"],
    origin: "native",
    idTips:
      "Chalky white bark that peels in thin, papery horizontal sheets, marked with black horizontal lenticels. Oval, double-toothed leaves. Drooping catkins.",
    facts: [
      "Its white bark reflects sunlight, protecting the trunk from winter sun damage.",
      "Short-lived and sun-loving, it's often the first tree to return after fire or logging.",
    ],
    uses: {
      edible: [
        "Sap tapped in spring is a refreshing drink or can be boiled into birch syrup (about 100:1).",
      ],
      medicinal: [
        "Bark contains betulin; powdered bark and poultices were used on rashes and burns, and leaf tea as a mild diuretic.",
      ],
      practical: [
        "The Anishinaabe (Ojibwe) and other peoples built canoes, baskets, scrolls and wigwam covers from the waterproof bark.",
        "Bark burns even when wet — the classic fire starter; heated bark yields birch tar glue.",
      ],
    },
    caution:
      "Peel bark only from dead or fallen trees: stripping a living birch scars or kills it.",
  },
  {
    id: "river-birch",
    common: "River Birch",
    aka: ["Red birch"],
    sci: "Betula nigra",
    family: "Betulaceae",
    cat: "broadleaf",
    habitats: ["bottomland", "yard"],
    origin: "native",
    idTips:
      "Salmon-pink to cinnamon-brown bark that peels in shaggy, papery curls; old trunks become dark and scaly. Diamond-shaped, double-toothed leaves. Often multi-trunked along streams.",
    facts: [
      "Unlike most birches it thrives in hot summers and heavy soils.",
      "Its seeds ripen in late spring, just as river floods recede.",
    ],
    uses: {
      edible: [
        "Can be tapped in spring like other birches for sap and syrup.",
      ],
      practical: [
        "Planted along stream banks to stop erosion.",
        "A heat- and flood-tolerant ornamental that resists bronze birch borer.",
      ],
    },
  },
  {
    id: "american-sycamore",
    common: "American Sycamore",
    aka: ["Buttonwood", "American planetree"],
    sci: "Platanus occidentalis",
    family: "Platanaceae",
    cat: "broadleaf",
    habitats: ["bottomland"],
    origin: "native",
    idTips:
      "Camouflage-patterned bark that flakes off in patches, revealing ghostly white upper limbs. Very large, maple-like leaves with shallow lobes (alternate, not opposite). Round, bristly seed balls dangle on long stalks all winter.",
    facts: [
      "Its trunk can grow wider than any other eastern hardwood.",
      "Its rigid bark can't stretch as the tree grows, so it flakes away.",
    ],
    uses: {
      edible: [
        "Can be tapped for a mild syrup.",
      ],
      practical: [
        "Interlocked grain resists splitting: butcher blocks, buttons (“buttonwood”) and crates.",
        "Giant hollow trunks were used as smokehouses and animal shelters, and single trunks were carved into large dugout canoes.",
      ],
    },
    caution:
      "Fuzz from young leaves and seed balls can irritate the eyes and throat.",
  },
  {
    id: "american-elm",
    common: "American Elm",
    aka: ["White elm"],
    sci: "Ulmus americana",
    family: "Ulmaceae",
    cat: "broadleaf",
    habitats: ["bottomland", "yard"],
    origin: "native",
    idTips:
      "Graceful vase shape, with branches arching out from a forked trunk. Leaves double-toothed and lopsided at the base. Grey, ridged bark; a cut chunk shows alternating dark and pale (corky) layers. Round, papery seeds with a notched tip in spring.",
    facts: [
      "The state tree of North Dakota.",
      "Dutch elm disease, arriving in the 1930s, killed most of the elms that once arched over Midwest streets.",
    ],
    uses: {
      edible: [
        "The young, green seeds are edible raw in spring and taste mild and nutty.",
        "The inner bark was a famine food.",
      ],
      medicinal: [
        "Its inner bark was used, like its cousin slippery elm, as a soothing poultice, though it is less mucilaginous.",
      ],
      practical: [
        "Interlocking grain that won't split made it the wood for wagon-wheel hubs, saddle frames and boxes.",
        "Inner-bark fibre makes rope.",
      ],
    },
  },
  {
    id: "hackberry",
    common: "Common Hackberry",
    aka: ["Northern hackberry", "Nettletree"],
    sci: "Celtis occidentalis",
    family: "Cannabaceae",
    cat: "broadleaf",
    habitats: ["bottomland", "yard"],
    origin: "native",
    idTips:
      "Grey bark covered in distinctive warty, corky ridges and knobs. Toothed leaves lopsided at the base, often bumpy with small nipple galls. Small, dark purple, pea-sized berries.",
    facts: [
      "Hackberry seeds turn up at ancient human sites around the world — one of humanity's oldest snacks.",
      "The host plant of hackberry emperor and American snout butterflies.",
    ],
    uses: {
      edible: [
        "The small berries have a thin, date-like sweet skin over a crunchy seed. Pound berries and seeds together into a nutritious paste, or nibble them straight from the tree.",
      ],
      medicinal: [
        "Some Native peoples used bark tea for sore throats.",
      ],
      practical: [
        "Wood for furniture, crates and firewood.",
        "One of the toughest street trees for drought, wind and poor soil.",
      ],
    },
  },
  {
    id: "basswood",
    common: "American Basswood",
    aka: ["American linden", "Bee tree"],
    sci: "Tilia americana",
    family: "Malvaceae",
    cat: "broadleaf",
    habitats: ["upland", "yard"],
    origin: "native",
    idTips:
      "Large, heart-shaped leaves, lopsided at the base, with sharp teeth. Fragrant, creamy flower clusters dangle from a long, pale, leafy wing (bract). Plump red buds. Often sprouts several trunks from the base.",
    facts: [
      "Its summer flowers draw so many bees that it's called the “bee tree”.",
      "Often sprouts a ring of trunks from an old stump.",
    ],
    uses: {
      edible: [
        "Young spring leaves are mild and tender, among the best wild salad greens.",
        "The flowers make a fragrant tea, and bees turn them into prized basswood honey.",
      ],
      medicinal: [
        "Linden-flower tea is a traditional mild sedative and a remedy for colds, fevers and nervous tension.",
      ],
      practical: [
        "The fibrous inner bark (bast) was twisted into rope, nets and mats.",
        "Soft, even wood for carving, piano keys and beehive frames; a classic hand-drill fire board.",
      ],
    },
    caution:
      "Drink flower tea in moderation.",
  },
  {
    id: "tulip-tree",
    common: "Tulip Tree",
    aka: ["Tulip poplar", "Yellow poplar"],
    sci: "Liriodendron tulipifera",
    family: "Magnoliaceae",
    cat: "broadleaf",
    habitats: ["upland"],
    origin: "native",
    idTips:
      "Unique four-lobed leaves with a flat or notched tip, like a tulip silhouette or a cat's face. Tulip-shaped, green-and-orange flowers in late spring. Flat, duck-bill buds. Very tall, straight trunk.",
    facts: [
      "The state tree of Indiana.",
      "Not a poplar at all, but a member of the magnolia family, and one of the tallest eastern hardwoods.",
    ],
    uses: {
      edible: [
        "Its nectar-rich flowers produce dark, rich tulip poplar honey.",
      ],
      medicinal: [
        "Root and inner bark were a 19th-century fever remedy and quinine substitute.",
      ],
      practical: [
        "Light, straight trunks were hollowed into large dugout canoes and hewn into log cabins.",
        "Lumber for siding, trim, cabinet interiors and plywood.",
      ],
    },
  },
  {
    id: "green-ash",
    common: "Green Ash",
    aka: ["Red ash"],
    sci: "Fraxinus pennsylvanica",
    family: "Oleaceae",
    cat: "broadleaf",
    habitats: ["bottomland", "yard"],
    origin: "native",
    idTips:
      "Opposite, pinnate leaves with 5–9 leaflets, green on both sides. Bark with tight, interlacing ridges in a diamond pattern. Narrow, paddle-shaped seeds in clusters. Leaf scar flat across the top under the bud.",
    facts: [
      "The emerald ash borer, found near Detroit in 2002, has killed hundreds of millions of ash trees across the Midwest.",
      "It was the go-to street tree after Dutch elm disease, so many towns lost their trees twice.",
    ],
    uses: {
      practical: [
        "Strong, springy wood for tool handles, bats, snowshoe frames and bows.",
        "Firewood that burns well even unseasoned.",
      ],
    },
    caution:
      "Don't move ash firewood: it spreads emerald ash borer.",
  },
  {
    id: "white-ash",
    common: "White Ash",
    aka: ["American ash"],
    sci: "Fraxinus americana",
    family: "Oleaceae",
    cat: "broadleaf",
    habitats: ["upland"],
    origin: "native",
    idTips:
      "Opposite, pinnate leaves with 5–9 leaflets, pale whitish underneath. Diamond-patterned bark. U-shaped leaf scar that wraps around the bud. Purple-bronze fall colour.",
    facts: [
      "Old folklore claimed rattlesnakes avoid ash leaves — they don't.",
      "Like other ashes, it's being devastated by the emerald ash borer.",
    ],
    uses: {
      medicinal: [
        "Bark tea was a folk tonic and fever remedy.",
      ],
      practical: [
        "The traditional wood for baseball bats, hockey sticks, oars and tool handles.",
        "Bent into snowshoe and canoe frames; burns well even green.",
      ],
    },
    caution:
      "Don't move ash firewood: it spreads emerald ash borer.",
  },
  {
    id: "honey-locust",
    common: "Honey Locust",
    aka: ["Thorny locust"],
    sci: "Gleditsia triacanthos",
    family: "Fabaceae",
    cat: "broadleaf",
    habitats: ["bottomland", "edge", "yard"],
    origin: "native",
    idTips:
      "Wild trees bristle with large, branched thorns on the trunk and limbs. Fine, ferny, doubly compound leaves with tiny leaflets that cast light shade. Long, twisted, leathery brown pods with sweet pulp.",
    facts: [
      "Thornless varieties are among the most planted street trees in the Midwest.",
      "Its huge thorns may have evolved to fend off Ice Age mammoths and giant ground sloths.",
    ],
    uses: {
      edible: [
        "The sweet pulp lining young pods can be eaten raw or boiled into a molasses-like sweetener — the “honey” in its name.",
      ],
      practical: [
        "Its thorns were used as pins, nails and spear points.",
        "Pods are livestock fodder; thornless varieties are tough street trees.",
      ],
    },
    caution:
      "Don't confuse it with black locust, whose seeds, bark and leaves are toxic. The thorns can cause nasty puncture wounds.",
  },
  {
    id: "kentucky-coffeetree",
    common: "Kentucky Coffeetree",
    aka: ["Coffeenut"],
    sci: "Gymnocladus dioicus",
    family: "Fabaceae",
    cat: "broadleaf",
    habitats: ["bottomland", "yard"],
    origin: "native",
    idTips:
      "Enormous doubly compound leaves, up to 3 ft long, with many small oval leaflets. Thick, stubby, almost bare-looking winter twigs. Grey bark with scaly ridges curling at the edges. Thick, leathery pods with hard seeds.",
    facts: [
      "Its leaves are among the largest of any North American tree, and it's leafless for half the year.",
      "Its pods may once have been eaten and spread by giant Ice Age mammals.",
    ],
    uses: {
      practical: [
        "Rot-resistant wood for fence posts and rails.",
        "The hard seeds were used as beads and as dice in a Meskwaki game.",
      ],
    },
    caution:
      "Raw seeds and pod pulp contain cytisine and are poisonous to people and livestock. Settlers roasted the seeds as a coffee substitute, but it's not worth the risk.",
  },
  {
    id: "ironwood",
    common: "Ironwood",
    aka: ["American hophornbeam", "Eastern hophornbeam"],
    sci: "Ostrya virginiana",
    family: "Betulaceae",
    cat: "broadleaf",
    habitats: ["upland"],
    origin: "native",
    idTips:
      "Small understory tree with brown bark broken into thin, shreddy vertical strips. Birch-like, double-toothed leaves. Papery seed sacs hang in clusters that look like hops.",
    facts: [
      "Thrives in the shade beneath oaks and maples.",
      "Its hop-like fruit clusters feed grouse, turkeys and songbirds.",
    ],
    uses: {
      medicinal: [
        "Some Native peoples used inner-bark tea for coughs and toothache.",
      ],
      practical: [
        "One of the hardest native woods: mallets, levers, tool handles and sled runners.",
        "Superb firewood.",
      ],
    },
  },
  {
    id: "musclewood",
    common: "Musclewood",
    aka: ["American hornbeam", "Blue beech"],
    sci: "Carpinus caroliniana",
    family: "Betulaceae",
    cat: "broadleaf",
    habitats: ["bottomland", "upland"],
    origin: "native",
    idTips:
      "Smooth, blue-grey bark over a fluted, sinewy trunk that looks like flexed muscles. Small, double-toothed leaves. Seeds hang in clusters, each on a three-pointed leafy wing.",
    facts: [
      "A shade-loving understory tree of stream banks and moist woods.",
      "Beavers love it — look for gnawed stumps along streams.",
    ],
    uses: {
      medicinal: [
        "Some Native peoples used inner-bark tea for digestive complaints.",
      ],
      practical: [
        "Tough, non-splitting wood for mallets, ox yokes, bowls and tool handles.",
      ],
    },
  },
  {
    id: "black-willow",
    common: "Black Willow",
    aka: ["Swamp willow"],
    sci: "Salix nigra",
    family: "Salicaceae",
    cat: "broadleaf",
    habitats: ["bottomland"],
    origin: "native",
    idTips:
      "Long, narrow, lance-shaped leaves with fine teeth, green on both sides. Dark, deeply furrowed, shaggy bark. Often several leaning trunks right at the water's edge.",
    facts: [
      "The largest native willow in North America.",
      "Willow charcoal was once a key ingredient of gunpowder.",
    ],
    uses: {
      medicinal: [
        "The bark contains salicin and was brewed for pain and fever. It's the natural forerunner of aspirin.",
      ],
      practical: [
        "Flexible shoots for wicker baskets and furniture.",
        "Cut branches stuck in wet ground root readily as “live stakes” to stabilise stream banks; soaking twigs in water makes a natural rooting hormone.",
      ],
    },
    caution:
      "Contains salicin; avoid it if you can't take aspirin, and don't give it to children.",
  },
  {
    id: "osage-orange",
    common: "Osage-orange",
    aka: ["Hedge apple", "Bois d'arc"],
    sci: "Maclura pomifera",
    family: "Moraceae",
    cat: "broadleaf",
    habitats: ["edge"],
    origin: "introduced",
    idTips:
      "Bumpy, brain-like, softball-sized green fruits that drop in fall. Stiff thorns at the leaf bases. Glossy, pointed leaves. Orange-brown, furrowed bark; cut wood is bright yellow-orange and twigs bleed milky sap.",
    facts: [
      "Native to the Red River region of Texas and Oklahoma, it was planted by the millions on Midwest farms.",
      "Its giant fruits may once have been eaten by mammoths and giant ground sloths.",
    ],
    uses: {
      practical: [
        "One of the world's best bow woods — bois d'arc, “bow wood”.",
        "Rot-proof fence posts that last for decades; the wood gives a yellow dye and burns extremely hot.",
        "Planted as living “hedge rows” before barbed wire.",
      ],
    },
    caution:
      "The fruit isn't edible, and the milky sap can irritate skin. (Hedge apples are said to repel spiders, but studies show it doesn't work.)",
  },

  // ───────────── Non-native & invasive ─────────────
  {
    id: "norway-maple",
    common: "Norway Maple",
    aka: ["Crimson King"],
    sci: "Acer platanoides",
    family: "Sapindaceae",
    cat: "nonnative",
    habitats: ["yard", "upland"],
    origin: "introduced",
    idTips:
      "Looks like sugar maple, but the leaves are broader with fine pointed lobe tips, and a snapped leaf stalk oozes milky white sap. Seeds with wings spread almost in a straight line. Some cultivars have purple leaves.",
    facts: [
      "A European tree planted along streets, it now invades woodlands, where its dense shade crowds out native wildflowers.",
      "The milky sap test is the quickest way to tell it from sugar maple.",
    ],
    uses: {
      edible: [
        "Can be tapped for syrup like other maples.",
      ],
      practical: [
        "A shade-tolerant, pollution-tolerant street tree — but don't plant it near woods.",
        "Its seedlings are easy to pull while small.",
      ],
    },
    caution:
      "Invasive: please remove seedlings and choose a native maple instead.",
  },
  {
    id: "tree-of-heaven",
    common: "Tree-of-heaven",
    aka: ["Ailanthus", "Stink tree"],
    sci: "Ailanthus altissima",
    family: "Simaroubaceae",
    cat: "nonnative",
    habitats: ["edge", "yard"],
    origin: "introduced",
    idTips:
      "Long pinnate leaves like sumac, but each leaflet has one or two small, gland-tipped notches near its base. Crushed leaves smell like rancid peanut butter. Smooth grey bark. Clusters of twisted, papery winged seeds.",
    facts: [
      "From China, it sprouts from cracks in pavement and spreads aggressively by root suckers.",
      "The favourite host of the invasive spotted lanternfly, which is spreading into the Midwest.",
    ],
    uses: {
      medicinal: [
        "The bark (chun pi) is used in traditional Chinese medicine for diarrhea and dysentery.",
      ],
      practical: [
        "Brought over in the 1800s, partly as food for ailanthus silk moths.",
        "Cutting it just makes it resprout; control takes herbicide applied by professionals or careful volunteers.",
      ],
    },
    caution:
      "The sap can cause skin rashes, and there are reports of heart inflammation in people who cut it bare-handed. Wear gloves and long sleeves.",
  },
  {
    id: "siberian-elm",
    common: "Siberian Elm",
    aka: ["Dwarf elm", "Asiatic elm"],
    sci: "Ulmus pumila",
    family: "Ulmaceae",
    cat: "nonnative",
    habitats: ["edge", "yard"],
    origin: "introduced",
    idTips:
      "Small (1–2 in), nearly symmetrical leaves with simple teeth — unlike the lopsided, double-toothed leaves of native elms. Rough, furrowed grey bark. Masses of round, papery seeds in early spring.",
    facts: [
      "Planted in Great Plains shelterbelts after the Dust Bowl because it survives drought and Dutch elm disease.",
      "Its brittle limbs break in storms and its seeds sprout everywhere.",
    ],
    uses: {
      edible: [
        "The young, green seeds are edible raw in spring; in northern China they are called “elm money” and cooked into dishes.",
      ],
      practical: [
        "A drought-hardy windbreak and firewood tree.",
      ],
    },
    caution:
      "Invasive: don't plant it.",
  },
  {
    id: "callery-pear",
    common: "Callery Pear",
    aka: ["Bradford pear"],
    sci: "Pyrus calleryana",
    family: "Rosaceae",
    cat: "nonnative",
    habitats: ["yard", "edge"],
    origin: "introduced",
    idTips:
      "Teardrop-shaped tree smothered in white flowers in early spring with a strong, fishy smell. Glossy, rounded, finely wavy-edged leaves that turn red-purple late in fall. Wild offspring in fields are often thorny.",
    facts: [
      "Once the most popular ornamental tree, its seedlings now form thorny thickets in old fields.",
      "Ohio banned its sale starting in 2023.",
    ],
    uses: {
      edible: [
        "The marble-sized fruit is hard and astringent; it softens after frost, but it's food for birds, not people.",
      ],
      practical: [
        "Hard wood for turning.",
        "Remove and replace with native serviceberry, redbud or hawthorn.",
      ],
    },
    caution:
      "Invasive and weak-wooded: it splits in storms. Its thorny wild offspring can puncture tyres.",
  },
  {
    id: "common-buckthorn",
    common: "Common Buckthorn",
    aka: ["European buckthorn"],
    sci: "Rhamnus cathartica",
    family: "Rhamnaceae",
    cat: "nonnative",
    habitats: ["edge", "upland"],
    origin: "introduced",
    idTips:
      "Small tree or large shrub with oval, finely toothed leaves whose veins curve toward the tip. Twigs often end in a sharp thorn between the last pair of buds. Scrape the bark to reveal orange inner bark. Black berries; leaves stay green long after native trees turn.",
    facts: [
      "Restricted or banned from sale in several Midwest states, including Minnesota and Wisconsin.",
      "It leafs out early and drops leaves late, shading out native wildflowers.",
    ],
    uses: {
      medicinal: [
        "The berries and bark were a powerful purgative (hence cathartica) — now considered far too harsh to use.",
      ],
      practical: [
        "The bark gives a yellow dye.",
        "Pull small plants, and cut larger ones and treat the stumps, or they resprout.",
      ],
    },
    caution:
      "The berries cause severe vomiting and diarrhea; don't eat them.",
  },
  {
    id: "white-mulberry",
    common: "White Mulberry",
    aka: ["Silkworm mulberry"],
    sci: "Morus alba",
    family: "Moraceae",
    cat: "nonnative",
    habitats: ["edge", "yard"],
    origin: "introduced",
    idTips:
      "Glossy leaves in a confusing mix of shapes on one tree: unlobed, mitten-shaped and multi-lobed, all toothed. Blackberry-like fruits ripen white, pink or purple in early summer. Twigs bleed milky sap.",
    facts: [
      "Brought from Asia in colonial times for a silk industry that never took off.",
      "It hybridises with the native red mulberry, threatening that species.",
    ],
    uses: {
      edible: [
        "Sweet berries ripen in early summer — eat them fresh, in jam, or dried like raisins.",
        "Young leaves are edible cooked, and are steeped into tea.",
      ],
      medicinal: [
        "Mulberry leaf tea is used in traditional Chinese medicine and is being studied for blood-sugar control.",
      ],
      practical: [
        "The only food of silkworms.",
      ],
    },
    caution:
      "Unripe berries and the milky sap can upset the stomach or irritate skin.",
  },
];

export const byId = Object.fromEntries(SPECIES.map((s) => [s.id, s]));
