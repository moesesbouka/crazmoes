import type { StorefrontDepartment, StorefrontListing, StorefrontSubcategory } from "./types";

export const STOREFRONT_DEPARTMENTS: StorefrontDepartment[] = [
  {
    name: "Electronics",
    slug: "electronics",
    description: "TVs, monitors, computers, audio, cameras and connected tech.",
    keywords: ["tv", "television", "monitor", "computer", "laptop", "desktop", "soundbar", "speaker", "audio", "camera", "projector", "router", "network", "headphone", "keyboard", "mouse"],
    subcategories: [
      { name: "TVs", slug: "tvs", keywords: ["tv", "television"] },
      { name: "Monitors", slug: "monitors", keywords: ["monitor", "display"] },
      { name: "Computers", slug: "computers", keywords: ["computer", "laptop", "desktop", "workstation", "thinkstation", "pc"] },
      { name: "Audio", slug: "audio", keywords: ["soundbar", "speaker", "subwoofer", "receiver", "audio", "bose", "headphone"] },
      { name: "Networking", slug: "networking", keywords: ["router", "mesh", "wifi", "wi-fi", "network", "ethernet"] },
      { name: "Projectors", slug: "projectors", keywords: ["projector"] },
      { name: "Cameras", slug: "cameras", keywords: ["camera", "kodak", "canon", "nikon", "webcam"] },
    ],
  },
  {
    name: "Appliances",
    slug: "appliances",
    description: "Cooling, cleaning and kitchen appliances at liquidation pricing.",
    keywords: ["air conditioner", "portable ac", "window ac", "dehumidifier", "fan", "vacuum", "microwave", "refrigerator", "fridge", "freezer", "dishwasher", "range", "oven", "washer", "dryer", "appliance"],
    subcategories: [
      { name: "Air Conditioners", slug: "air-conditioners", keywords: ["air conditioner", "portable ac", "window ac", "a/c"] },
      { name: "Dehumidifiers", slug: "dehumidifiers", keywords: ["dehumidifier"] },
      { name: "Fans", slug: "fans", keywords: ["fan", "air circulator"] },
      { name: "Microwaves", slug: "microwaves", keywords: ["microwave"] },
      { name: "Vacuums", slug: "vacuums", keywords: ["vacuum", "shop vac"] },
      { name: "Kitchen Appliances", slug: "kitchen-appliances", keywords: ["refrigerator", "fridge", "freezer", "dishwasher", "range", "oven", "cooktop", "air fryer", "toaster"] },
    ],
  },
  {
    name: "Furniture",
    slug: "furniture",
    description: "Living room, bedroom, office, patio and sleep essentials.",
    keywords: ["sofa", "couch", "sectional", "chair", "desk", "table", "bed", "mattress", "dresser", "cabinet", "nightstand", "stool", "recliner", "shelf", "bookcase", "furniture"],
    subcategories: [
      { name: "Living Room", slug: "living-room", keywords: ["sofa", "couch", "sectional", "recliner", "coffee table", "tv stand"] },
      { name: "Bedroom", slug: "bedroom", keywords: ["bed", "dresser", "nightstand", "headboard", "bedroom"] },
      { name: "Office", slug: "office", keywords: ["office chair", "desk", "file cabinet", "workstation"] },
      { name: "Mattresses", slug: "mattresses", keywords: ["mattress", "box spring"] },
      { name: "Desks", slug: "desks", keywords: ["desk", "gaming desk"] },
      { name: "Chairs", slug: "chairs", keywords: ["chair", "stool"] },
    ],
  },
  {
    name: "Home Improvement",
    slug: "home-improvement",
    description: "Fixtures, cabinets, plumbing, hardware and renovation finds.",
    keywords: ["vanity", "faucet", "sink", "toilet", "bidet", "bathtub", "tub", "shower", "cabinet", "door", "hardware", "fixture", "plumbing", "fireplace", "blind", "home improvement"],
    subcategories: [
      { name: "Bathroom", slug: "bathroom", keywords: ["vanity", "toilet", "bidet", "bathtub", "tub", "shower", "bathroom"] },
      { name: "Plumbing", slug: "plumbing", keywords: ["faucet", "sink", "plumbing", "valve"] },
      { name: "Cabinets", slug: "cabinets", keywords: ["cabinet", "medicine cabinet"] },
      { name: "Fixtures", slug: "fixtures", keywords: ["fixture", "faucet", "sink", "lighting"] },
      { name: "Doors", slug: "doors", keywords: ["door"] },
      { name: "Hardware", slug: "hardware", keywords: ["hardware", "lock", "kwikset"] },
    ],
  },
  {
    name: "Tools & Equipment",
    slug: "tools-equipment",
    description: "Power tools, shop equipment and jobsite gear.",
    keywords: ["tool", "drill", "saw", "chainsaw", "compressor", "generator", "welder", "grinder", "sander", "work light", "toolbox"],
    subcategories: [],
  },
  {
    name: "Outdoor & Seasonal",
    slug: "outdoor-seasonal",
    description: "Patio, lawn, camping and seasonal inventory.",
    keywords: ["patio", "outdoor", "grill", "camp", "sleeping bag", "lawn", "garden", "snow", "heater", "umbrella", "gazebo"],
    subcategories: [],
  },
  {
    name: "Fitness",
    slug: "fitness",
    description: "Exercise machines, training gear and recovery equipment.",
    keywords: ["treadmill", "exercise", "fitness", "bike", "elliptical", "proform", "weight", "dumbbell", "ab roller"],
    subcategories: [],
  },
  {
    name: "Scooters & E-Bikes",
    slug: "scooters-ebikes",
    description: "Electric scooters, e-bikes, go-karts and rideables.",
    keywords: ["scooter", "e-bike", "ebike", "electric bike", "ninebot", "segway", "niu", "go kart", "gokart", "razor"],
    subcategories: [],
  },
  {
    name: "Gaming & Arcade",
    slug: "gaming-arcade",
    description: "Arcade cabinets, gaming furniture, accessories and collectibles.",
    keywords: ["arcade", "pac-man", "pacman", "ridge racer", "terminator", "atari", "big buck hunter", "gaming", "game cabinet", "game table"],
    subcategories: [],
  },
  {
    name: "Smart Home & Security",
    slug: "smart-home-security",
    description: "Cameras, locks, sensors and connected-home gear.",
    keywords: ["security", "camera", "smart lock", "doorbell", "sensor", "kidde", "alarm", "thermostat", "smart home"],
    subcategories: [],
  },
  {
    name: "Automotive",
    slug: "automotive",
    description: "Garage, vehicle and automotive accessories.",
    keywords: ["automotive", "car", "vehicle", "garage", "charger", "jump starter", "tire", "motorcycle"],
    subcategories: [],
  },
  {
    name: "Kids & Toys",
    slug: "kids-toys",
    description: "Toys, kids furniture and family finds.",
    keywords: ["toy", "kids", "child", "baby", "ride on", "playset", "doll", "lego"] ,
    subcategories: [],
  },
  { name: "Pet Supplies", slug: "pets", description: "Pet Supplies", keywords: [], subcategories: [] },
  { name: "Home & Office Essentials", slug: "home-essentials", description: "Home & Office Essentials", keywords: [], subcategories: [] },
  { name: "Personal Care", slug: "health-beauty", description: "Personal Care", keywords: [], subcategories: [] },
  { name: "Clothing & Accessories", slug: "clothing", description: "Clothing & Accessories", keywords: [], subcategories: [] },
  { name: "Other Finds", slug: "other", description: "Other Finds", keywords: [], subcategories: [] },
];

export function getDepartment(slug?: string | null): StorefrontDepartment | undefined {
  if (!slug) return undefined;
  return STOREFRONT_DEPARTMENTS.find((department) => department.slug === slug);
}

export function getSubcategory(department: StorefrontDepartment | undefined, slug?: string | null): StorefrontSubcategory | undefined {
  if (!department || !slug) return undefined;
  return department.subcategories.find((subcategory) => subcategory.slug === slug);
}


// One decision per item. Do not infer product type from marketing or compatibility text.
const reviewed: Record<string,string> = {
  "14149": "home-essentials",
  "16772": "appliances/fans",
  "17407": "tools-equipment",
  "17382": "home-improvement/fixtures",
  "17067": "health-beauty",
  "16544": "appliances/kitchen-appliances",
  "16557": "electronics/cameras",
  "16706": "electronics/tvs",
  "16814": "appliances/fans",
  "16835": "home-improvement",
  "16859": "clothing",
  "16861": "automotive",
  "16910": "home-improvement/bathroom",
  "16930": "kids-toys",
  "16940": "electronics/cameras",
  "17007": "outdoor-seasonal",
  "17088": "health-beauty",
  "17104": "furniture",
  "17160": "appliances",
  "17188": "home-improvement",
  "17221": "automotive",
  "17242": "appliances/fans",
  "17290": "home-improvement",
  "17376": "automotive",
  "17439": "home-improvement/fixtures",
  "17495": "electronics",
  "17499": "home-improvement/fixtures",
  "17564": "electronics"
};
const rules = String.raw`furniture/mattresses:mattress(?:es)?|mattress topper
outdoor-seasonal:birdfy|hummingbird feeder|bird feeder|seed feeder
fitness:running watch|step counter
tools-equipment:power station|jackery|pressure washer
furniture/living-room:tv media stand|tv entertaiment stands
electronics/projectors:projectors?
electronics/monitors:gaming monitor|computer monitor|odyssey g70b
home-improvement/cabinets:wall cabinet|base cabinet|medicine cab|shaker cabinet
home-improvement:main breaker|circuit breaker|firebox|dryer vent|drop in grate|allergen filter|fire extinguishers?|cry[o]-tek|rough in|recirculation kit|water chiller|sinkology
home-improvement/fixtures:flood bright|miracle led|halo hl6
electronics/tvs:customizable bezel
electronics/audio:sub[ -]?woofer|tower speakers?|power amp|salaman[d]er designs|bowers|mcintosh|subwoofers?|hi-fi|av receiver|home theater sound|soundbar|loudspeaker|martinlogan|sonance|denon|marantz|rotel
electronics/cameras:vertical grip
electronics:interactive touch panel|universal remote|cam/plus|cartridge
outdoor-seasonal:fire pit|pool hot tub|grill combo
health-beauty:trimmer with vacuum|cosmetic storage|extrication collar
automotive:distribution kit|konig oversteer|sound damping|grounding terminal
furniture/chairs:rocker in|trueseating|office chair|gaming chair
furniture/desks:gaming desk
home-essentials:organizer coffee|glass charger|cleaning solution|12oz|tr[a-z]+ luggage|map - palestine|pod holder|k-cup holder
clothing:heated vest|boot size|adidas|ugg|dress w|tiffany & co|ear muff|card holder|glasses with microfiber
tools-equipment:rubber roll|thimble|castable|stanchions|retractable belts
gaming-arcade:poker chip
pets:petkit|petsafe|petlibro|neakasa|litter box|pet (?:dryer|feeder|fountain)|bird cage|dog crate|cat tree|cat water
furniture/living-room:coffee tables?|accent chest|end tables?|side tables?|sofa table|console tables?|tv stands?
furniture:table and chairs|room divider
kids-toys:baby monitor|baby & home|infant optics|toy storage|jonti-craft
automotive:carplay|vehicle charger|westin|tow hitch|nerf bars?|trailer|supercross|motorcycle|audi s4|mazda|kia cadenza|towing|auto parts|pintle hook
outdoor-seasonal:patio heater|sleeping bag|blackstone|ooni|barbecue|bbq|weber|meater|grill cover|grilling|hanging basket|watering|aquasav|arbor|colmet
home-improvement:load center|circuit breaker|gfci|leviton|eken[a]? millwork|staircase|deck railing|deck post|fireplace|gibraltar|mailbox|balusters?|aluminum perforated|waterproofing|shampoo caddy|recessed|merv|air filters?|furnace|vent termination|southwire|drawer slide|gordon skylight|nuvo iron|closet organizer|wallvent|apec|rubber sheet|service entrance|reverse osmosis|aprilair[e]?|contractor select|pre-hung|prehung|insulating|kitchen island flush|kitchen taps
health-beauty:hair dryer|makeup|hair styling|shaver|body wash|hair brush|hair straightener|hair curler|wet/dry electric
appliances/kitchen-appliances:multicooker|warming tray|kitchen system|espresso machine|food processor|air fryer|sous vide|convection range|juice fountain|juice extractor|sodastream|smartburner|centrifugal|food steamer|gas stove|wok ring
appliances:purifier|electric dryer|gas dryer|heat pump dryer|steam iron|stainforce
appliances/vacuums:crosswave|onepwr
electronics/audio:airpods?|rotel|xboom|sound system|streambar|polk|soundbase|acoustimass
electronics/computers:nzxt|wacom|stylus|surface slim|motherboard|fujitsu|camtasia
electronics/tvs:the frame|commercial lite
electronics/cameras:snaptain|drone|digiPower
electronics:cyberpower|vidbox|insignia.*remote|saharacase|logitech|energizer|ghostek|ip[o]rt|skylight.*calendar|vhs|battery backup|watt power supply|tdk lambda|white noise|yogasleep|sound machine|screen protector
fitness:ab roller|trx|bumper plate|basketball|hockey|goalie|wesing|sports equipment
tools-equipment:skil|mixpac|dewalt|heat press|utility cart|wire dispenser|telescoping|expertpower|greenworks|machinery|rack-a-tiers|hydraulic|tractor|plastic barrier
home-essentials:pillow|bedgear|sheex|shearling|blanket|ghostbed|sealy|casper|sleep innovations|tumbler|cast iron|cookware|stoneware|kitchen knife|chopper|fondue|linen|hangers?|ironing board|damprid|whiteboard|swingline|shredder|paper punch|scotch-brite|scent bomb|closet|garment|home decor|fireproof|honeywell fire|entry mat|entrance mat|trash|wastebasket
electronics/audio:sub ?woofers?|woofers?|loudspeakers?|speakers?|receivers?|sound ?bars?|amplifiers?|preamps?|turntables?|headphones?|headsets?|earbuds?|earphones?|stereo|audio|amplification|martin ?logan|marantz|sonance|denon|kef|sonos|klipsch|bowers|bose|yamaha aventage|pioneer elite|svs|pro-ject|sennheiser|sound system|cd player|record player|microphone|bluetooth sound|sub bass
scooters-ebikes:scooters?|e-?bikes?|electric (?:mountain |folding )?(?:bikes?|bicycles?)|hoverboard|segway|ninebot
gaming-arcade:arcade|pinball|pac[ -]?man|arcade1up|atari|xbox|playstation|nintendo|gaming console|foosball|air hockey
fitness:massage (?:gun|chair)|massagers?|theragun|treadmills?|dumbbells?|elliptical|weight bench|weight set|exercise|fitness|rowing machine|kettlebell|barbell|olympic|workout|yoga
appliances/air-conditioners:air condition(?:ing|ers?)|portable ac|window ac|btu cooling|mini split
appliances/dehumidifiers:dehumidifiers?
appliances/microwaves:microwaves?
appliances/vacuums:vacuums?|roomba|floor cleaner|carpet clean(?:ing|ers?)|shop vac|stick vac|wet dry vac|steam mop|robot mop|floor washer
appliances/kitchen-appliances:air ?fryers?|espresso|coffeemaker|coffeemaker|coffee maker|coffee grinder|coffee machine|kettles?|rice cooker|slow cooker|pressure cooker|toasters?|blenders?|dishwashers?|refrigerators?|fridge|freezers?|cooktops?|ovens?|food processor|ice makers?|ice machine|waffle|stand mixer|juicers?|bread maker|griddles?|induction burner|gas range|electric range|range hood|wine cooler|beverage cooler|crock-pot|milk frother
appliances/fans:fans?|air circulator
appliances:air purifiers?|air filters?|air cleaners?|humidifiers?|heaters?|laundry|washing machine|clothes dryer|washer dryer|steamers?|sewing machine|water cooler
furniture/living-room:tv (?:stand|console)|entertainment center|media console|sofas?|couches?|loveseats?|sectional|recliners?|futons?|ottomans?|coffee table
furniture/mattresses:mattress(?:es)?|box spring
furniture/desks:desks?
furniture/chairs:chairs?|stools?
furniture/bedroom:beds?|bedframes?|headboards?|night ?stands?|dressers?|bunk bed|bedroom
furniture/office:file cabinet|filing cabinet
furniture:tables?|shelves|shelf|shelving|furniture|bookcases?|bookshelf|benches|wardrobe|sideboards?|buffet|storage cabinet|dining|shoe rack|kitchen cart|armoire
smart-home-security:doorbells?|smart locks?|security|thermostats?|smoke|carbon monoxide|smart home|alarm|google nest|smart plug|smart switch|video door|surveillance|blink|ring camera
electronics/monitors:monitors?|computer display
electronics/projectors:projectors?
electronics/networking:routers?|modems?|mesh wi-?fi|network switch|ethernet|orbi|wifi extender
electronics/cameras:cameras?|lenses|dslr|gopro|camcorder|lens|webcam|canon eos|nikon|dji
electronics/computers:laptops?|computers?|desktops?|chromebook|macbook|thinkpad|thinkstation|ideapad|ipad|tablet|notebook|gaming pc|keyboard|mouse|imac|surface pro
electronics/tvs:tvs?|televisions?|hdtv|oled|qled|roku|fire tv
electronics:printers?|wireless|usb|chargers?|bluetooth|phones?|iphone|smartwatch|watch|hdmi|scanner|power bank|apple|electronics|blu-ray|dvd player|projector|gaming|smart glasses
automotive:car|vehicle|tire|auto|automotive|garage|motorcycle|jump starter|truck|carplay|dash cam
kids-toys:toys?|kids?|baby|dolls?|playset|lego|ride on|toddler|children|stroller|crib
outdoor-seasonal:outdoor|patio|grills?|camping|tent|pool|gazebo|lawn|garden|snow|fire pit|bbq|halloween|christmas|umbrella|canopy|kayak|fishing|smoker|cooler|hammock|trampoline
tools-equipment:tool|drill|saws?|pressure washer|workbench|generator|compressor|sander|nailer|ladder|dewalt|milwaukee|ryobi|impact driver|chainsaw|wrench|grinder|craftsman|makita|mower|trimmer|blower|portable power station
home-improvement/bathroom:bath|bathroom|shower|toilets?|vanity|tub|bathtub
home-improvement/plumbing:plumbing|faucets?|sink|pipe|drain|water filter|pump|water softener
home-improvement/cabinets:cabinets?
home-improvement/doors:doors?
home-improvement/fixtures:lighting|lights?|lamps?|fixture|chandelier|sconce|pendant|bulbs?
home-improvement/hardware:locks?|hardware|kwikset|lever|hinge
home-improvement:tiles?|flooring|vinyl|wood|rug|mirror|paint|floor|blinds|ceiling|window|vanity|curtain|wall|electrical|fence|siding|safety|insulation|molding`.split("\n").map(line => {
  const at = line.indexOf(":");
  return { route: line.slice(0,at), pattern: new RegExp("\\b(?:" + line.slice(at+1) + ")\\b","i") };
});

export function classifyListing(listing: Pick<StorefrontListing,"title"|"category"> & Partial<Pick<StorefrontListing,"id"|"description">>) {
  const title = String(listing.title || "").replace(/[™®©]/g,"").replace(/[–—‐‑]/g,"-").replace(/\s+/g," ").trim();
  const explicit = String(listing.category || "").trim().toLowerCase();
  const fallback = STOREFRONT_DEPARTMENTS.find(d=>d.name.toLowerCase()===explicit || d.slug===explicit);
  const inferred = rules.find(r=>r.pattern.test(title))?.route;
  const departmentMatch = fallback && inferred?.split("/")[0] === fallback.slug;
  const route = reviewed[String(listing.id)] ||
    (explicit === "audio" ? "electronics/audio" : undefined) ||
    (fallback && !departmentMatch ? fallback.slug : inferred) || "other";
  const [dept,sub] = route.split("/");
  const department = getDepartment(dept);
  return {department,subcategory:getSubcategory(department,sub)};
}

export function keywordsForRoute(departmentSlug?: string | null, subcategorySlug?: string | null): string[] {
  const department = getDepartment(departmentSlug);
  const subcategory = getSubcategory(department, subcategorySlug);
  if (subcategory) return subcategory.keywords;
  return department?.keywords ?? [];
}
