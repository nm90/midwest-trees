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
//   facts     short "did you know" notes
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
      "Its wood's pores are plugged with tyloses, making it watertight — the classic wood for whiskey and wine barrels.",
    ],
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
      "The yellow inner bark was the source of quercitron, a yellow dye.",
      "Thrives on dry, sandy soils — it dominates the black oak savannas of the Indiana Dunes.",
    ],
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
      "Its small acorns are among the sweetest of any oak, so deer, turkeys and squirrels go for them first.",
    ],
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
      "Settlers split its wood into roof shingles; imbricaria means “overlapping like tiles”.",
      "Easily mistaken for a willow or laurel until you spot the acorns.",
    ],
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
      "It takes about 40 gallons of sap to boil down 1 gallon of maple syrup.",
    ],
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
      "The nuts are poisonous to people and livestock, though squirrels eat them.",
    ],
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
      "Its dark heartwood is among the most valuable hardwoods in North America, prized for furniture and gunstocks.",
    ],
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
      "The husks give a brown dye; homespun dyed with it gave Confederate soldiers the nickname “butternuts”.",
    ],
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
      "The nuts are sweet and were a staple food for Native peoples.",
      "Its wood is used for tool handles and to smoke meats.",
    ],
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
      "Its nuts are too bitter for people, and even squirrels eat them last.",
      "Often called the fastest-growing hickory.",
    ],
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
      "Its tough, shock-resistant wood was used for wagon wheels and axe handles.",
    ],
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
      "The tallest tree of the northern forests.",
    ],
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
      "Not related to poison hemlock, the plant that killed Socrates; the name comes from a similar smell of crushed leaves.",
      "The invasive hemlock woolly adelgid has reached western Michigan and threatens its hemlock forests.",
    ],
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
      "“Arborvitae” means tree of life: its vitamin-C-rich tea is thought to have saved Jacques Cartier's crew from scurvy in 1536.",
      "The most common hedge evergreen in Midwest yards.",
    ],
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
      "Not a true cedar but a juniper. Its fragrant red heartwood lines cedar chests.",
      "Without fire it quickly spreads into prairies and pastures.",
    ],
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
      "A classic Christmas tree, prized for its fragrance.",
      "Its clear resin, Canada balsam, was used to mount microscope slides and glue lenses.",
    ],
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
      "Its spruce gum was chewed long before modern chewing gum.",
    ],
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
      "The flowers are edible and add colour to salads.",
      "A member of the pea family; it's the state tree of Oklahoma.",
    ],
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
      "The berries taste like a nutty blueberry, if the birds don't get them first.",
      "Folklore says it's named because it bloomed when roads thawed enough for preachers to hold spring services.",
    ],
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
      "Wilted leaves, twigs and pits release cyanide and can poison livestock.",
      "Its reddish-brown wood is prized for fine furniture.",
    ],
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
      "The tart plums make excellent jam.",
    ],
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
      "The largest edible fruit native to the United States, with a banana-mango custard flavour. It's Ohio's state native fruit.",
      "Its leaves are the only food of zebra swallowtail caterpillars.",
    ],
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
      "Unripe fruit is fiercely astringent; once soft and wrinkled it's sweet as candy.",
      "Folklore says the shape inside a split seed — spoon, knife or fork — predicts the winter.",
    ],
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
      "The sour fruit softens over winter and feeds birds and wildlife.",
    ],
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
      "Its root bark once flavoured root beer, until the FDA banned its oil (safrole) as a food additive in 1960.",
      "Ground dried leaves are filé powder, used to thicken gumbo.",
    ],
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
      "Catalpa sphinx caterpillars, called “catalpa worms”, are prized fishing bait.",
    ],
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
      "Among the fastest-growing trees in North America; a landmark for pioneers crossing the plains, where it meant water.",
    ],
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
      "The Anishinaabe (Ojibwe) and other peoples built canoes, containers and wigwam covers from its waterproof bark.",
      "The oily bark burns even when wet, making it a classic fire starter.",
    ],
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
      "Unlike most birches it tolerates heat and flooding, and resists the bronze birch borer, so it's popular in landscaping.",
      "Its seeds ripen in late spring, just as river floods recede.",
    ],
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
      "Its trunk can grow wider than any other eastern hardwood; hollow sycamores once sheltered settlers and livestock.",
      "Its rigid bark can't stretch as the tree grows, so it flakes away.",
    ],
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
      "The bumps on its leaves are galls made by tiny insects called psyllids.",
      "The host plant of hackberry emperor and American snout butterflies.",
    ],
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
      "Its summer flowers draw so many bees that it's called the “bee tree”, and basswood honey is prized.",
      "Its soft, even wood is a favourite of carvers, and the fibrous inner bark (bast) was twisted into rope.",
    ],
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
      "Strong, springy white ash has long been the wood of choice for baseball bats and tool handles.",
      "Like other ashes, it's being devastated by the emerald ash borer.",
    ],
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
      "Settlers roasted the seeds as a coffee substitute; raw seeds and pods are poisonous.",
      "Its leaves are among the largest of any North American tree, and it's leafless for half the year.",
    ],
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
      "One of the hardest, heaviest woods in North America, once used for tool handles and sled runners.",
      "Thrives in the shade beneath oaks and maples.",
    ],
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
      "Its tough wood resists splitting; pioneers used it for mallets and ox yokes.",
      "A shade-loving understory tree of stream banks and moist woods.",
    ],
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
      "Willow bark contains salicin, the natural forerunner of aspirin; cut branches root readily and are used to stabilise stream banks.",
    ],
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
      "Native to the Red River region of Texas and Oklahoma, it was planted by the millions as living “hedge rows” on Midwest farms before barbed wire.",
      "Its rot-proof wood makes the best fence posts, and Native peoples prized it for bows — hence bois d'arc, “bow wood”.",
    ],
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
      "Its berries are a strong laxative for birds, which spread the seeds far and wide.",
    ],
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
  },
];

export const byId = Object.fromEntries(SPECIES.map((s) => [s.id, s]));
