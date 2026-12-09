export type Aesthetic = {
  name: string;
  meaning: string;
  visualCues: string[];
  avoidMisreading: string;
};

export const AESTHETICS: Aesthetic[] = [
  {
    name: "Quiet luxury",
    meaning: "An understated approach that puts fit, material, proportion, and restraint ahead of visible logos.",
    visualCues: ["restrained branding", "clean lines", "considered fit", "subtle texture", "versatile colours"],
    avoidMisreading: "It is not synonymous with expensive labels, beige-only outfits, or buying a status symbol."
  },
  {
    name: "Old money-inspired",
    meaning: "A classic, heritage-leaning visual language built from timeless shapes and polished casual pieces.",
    visualCues: ["Oxford shirts", "knitwear", "pleated or straight trousers", "loafers", "leather or suede details"],
    avoidMisreading: "Treat it as a styling reference, not a claim about wealth, class, or social background."
  },
  {
    name: "Minimal",
    meaning: "An edited wardrobe where shape, proportion, texture, and thoughtful details do most of the work.",
    visualCues: ["simple shapes", "controlled palette", "low visual noise", "repeatable combinations"],
    avoidMisreading: "Minimal does not have to mean plain, monochrome, or devoid of personality."
  },
  {
    name: "Smart casual",
    meaning: "A flexible middle ground combining polished pieces with relaxed elements; the venue sets the ceiling.",
    visualCues: ["knit polos", "Oxford shirts", "tailored chinos", "dark denim where appropriate", "clean footwear"],
    avoidMisreading: "It is not one universal dress code. A hotel dinner and a casual cafe can mean different things."
  },
  {
    name: "Preppy",
    meaning: "A collegiate-inspired language of neat layers, classic sportswear, and familiar wardrobe staples.",
    visualCues: ["knitwear", "striped shirts", "chinos", "polo shirts", "clean sneakers or loafers"],
    avoidMisreading: "Avoid turning every outfit into a costume; one or two references are often enough."
  },
  {
    name: "Workwear",
    meaning: "Utility-led clothing that values durable fabrics, practical details, and relaxed structure.",
    visualCues: ["overshirts", "denim", "canvas", "chore jackets", "utility pockets"],
    avoidMisreading: "A workwear reference is about design language, not a requirement to look rugged head-to-toe."
  },
  {
    name: "Streetwear",
    meaning: "A contemporary casual language shaped by sneakers, graphic or oversized pieces, and subcultural references.",
    visualCues: ["volume", "layering", "sneaker focus", "graphic elements", "contrast"],
    avoidMisreading: "Streetwear is broad; do not assume every look needs oversized fits or visible logos."
  },
  {
    name: "Gorpcore",
    meaning: "Outdoor and technical apparel used as everyday styling, with function becoming part of the look.",
    visualCues: ["technical shells", "cargo details", "trail footwear", "technical fabrics", "layering"],
    avoidMisreading: "Technical features should be real and useful; do not claim water resistance or performance without product evidence."
  }
];

export const KNOWLEDGE: Record<string, { title: string; principles: string[]; checks: string[]; watchOuts: string[] }> = {
  silhouette: {
    title: "Silhouette and proportion",
    principles: [
      "Read the outfit as one outline: shoulder, torso, waist, leg line, hem, and footwear all contribute.",
      "Volume can be balanced, echoed, or deliberately contrasted. There is no universal rule that a wide top must have a slim bottom.",
      "Use garment length and where hems land to control the visual rhythm of an outfit.",
      "A clean silhouette usually comes from intentional relationships between pieces, not from every piece being slim."
    ],
    checks: ["Shoulder and sleeve placement", "Top length relative to rise and leg line", "Trouser break and shoe profile", "Ease of movement when sitting and walking"],
    watchOuts: ["Do not assume body proportions or prescribe body-shape rules.", "Do not label a fit wrong simply because it is relaxed or oversized."]
  },
  fit: {
    title: "Fit and garment measurements",
    principles: [
      "Fit is a relationship between the garment, the wearer, and the intended silhouette—not a size label.",
      "Check shoulders, chest ease, sleeve length, body length, rise, thigh, hem opening, and garment measurements separately.",
      "A relaxed fit should still look intentional at key points such as shoulder, collar, waist, and hem.",
      "Compare garment measurements with a well-fitting item the wearer already owns."
    ],
    checks: ["Size chart units and measurement method", "Model height and worn size, if listed", "Return/exchange policy", "Whether measurements are garment or body measurements"],
    watchOuts: ["Brand size labels are not consistent across brands.", "Product photos alone cannot verify fit."]
  },
  colour: {
    title: "Colour and palette",
    principles: [
      "Build a palette through hue, value (lightness), and saturation (intensity), not colour names alone.",
      "Tonal outfits can feel rich when shades and textures differ; contrast outfits need a clear focal point.",
      "Neutrals can anchor stronger colours, but a wardrobe does not need to be neutral to feel considered.",
      "Skin undertone can be one input, but lighting, exact shade, personal taste, and context matter too."
    ],
    checks: ["Whether colours are warm, cool, muted, or vivid", "Light/dark contrast between pieces", "How the palette looks in natural light", "Whether footwear and accessories repeat or deliberately contrast a colour"],
    watchOuts: ["Do not make rigid colour rules from a single undertone label.", "Do not infer exact shade from a low-quality product image."]
  },
  fabric: {
    title: "Fabric, texture, and construction",
    principles: [
      "Evaluate fibre, yarn, weave or knit, fabric weight, drape, hand-feel, finish, and construction as separate factors.",
      "Fibre content alone does not establish quality. A well-made cotton garment can outperform a poorly made premium-fibre one.",
      "Fabric weight and structure influence how a garment hangs and whether it suits the intended silhouette.",
      "Texture can add depth to a restrained palette without introducing more colours."
    ],
    checks: ["Full fibre composition", "Fabric weight or GSM when available", "Weave/knit and lining", "Seam finish, buttons, zips, and care label"],
    watchOuts: ["Do not infer fibre composition or hand-feel from photography.", "Avoid claiming a fabric is breathable, durable, or premium without evidence."]
  },
  layering: {
    title: "Layering",
    principles: [
      "Start with comfort and temperature, then build layers that each have a clear role.",
      "Consider friction, bulk, sleeve width, collar height, and how layers sit when the wearer moves.",
      "Vary texture or structure to make layers distinct; contrast does not need to come only from colour.",
      "An outer layer should work both open and closed if it is expected to carry the look."
    ],
    checks: ["Indoor/outdoor temperature changes", "Sleeve and shoulder room", "Collar/hood interaction", "Whether the outer layer fits over the base layer"],
    watchOuts: ["More layers do not automatically make an outfit more styled.", "Do not recommend heavy layers without considering local climate."]
  },
  occasion: {
    title: "Occasion and dress code",
    principles: [
      "Translate the event into venue, audience, time, local norms, and expected formality.",
      "When the dress code is vague, choose a flexible base and adjust footwear or an outer layer.",
      "Polish often comes from fit, condition, and coherence more than conspicuous branding.",
      "Ask about the venue only when it would change the recommendation materially."
    ],
    checks: ["Venue and stated dress code", "Indoor/outdoor setting", "Day/evening timing", "Expected walking, travel, or movement"],
    watchOuts: ["Smart casual and cocktail attire vary by context.", "Do not assume cultural dress norms from location alone."]
  },
  footwear: {
    title: "Footwear and outfit grounding",
    principles: [
      "Footwear changes the formality and visual weight of an outfit; it is not a last-minute afterthought.",
      "Consider toe shape, sole thickness, colour, texture, and trouser hem together.",
      "A clean sneaker can work in relaxed settings; a loafer or derby can raise formality without making every outfit formal.",
      "Comfort and the amount of walking should influence the choice."
    ],
    checks: ["Venue formality", "Walking distance and weather", "Trouser opening and hem length", "Condition and care of the footwear"],
    watchOuts: ["Do not assume a shoe is leather, waterproof, or comfortable from its name alone."]
  },
  general: {
    title: "Fashion decision framework",
    principles: [
      "Separate the objective facts (measurements, composition, price, return terms) from subjective judgments (aesthetic, vibe, personal preference).",
      "Optimise first for hard constraints, then for silhouette, colour, material, and versatility.",
      "A good recommendation should explain why it works and what trade-off it makes.",
      "Missing evidence should become a question or a caveat—not an invented fact."
    ],
    checks: ["Occasion and climate", "Budget and hard exclusions", "Fit and comfort", "Wardrobe compatibility", "Evidence quality"],
    watchOuts: ["Do not equate price with quality.", "Do not present personal taste as a universal rule."]
  }
};

export const OUTFIT_FORMULAS = [
  {
    id: "knit-polo-tailored-trouser",
    name: "The elevated casual",
    occasions: ["dinner", "date", "smart casual", "weekend"],
    aesthetics: ["quiet luxury", "old money-inspired", "minimal", "smart casual"],
    pieces: ["knit polo or fine-gauge knit", "straight or gently tapered tailored trousers", "loafers or clean minimal sneakers", "optional simple belt or watch"],
    logic: "The knit adds texture, the trouser gives structure, and restrained footwear keeps the look polished without feeling formal.",
    variation: "Try a tonal top and trouser combination, or add contrast through suede or leather footwear."
  },
  {
    id: "oxford-chino-loafer",
    name: "The modern classic",
    occasions: ["brunch", "casual office", "dinner", "smart casual"],
    aesthetics: ["preppy", "old money-inspired", "classic", "smart casual"],
    pieces: ["Oxford or relaxed button-down shirt", "straight chinos", "loafers or clean leather sneakers", "optional lightweight overshirt"],
    logic: "A familiar shirt-and-trouser base feels considered when the fit is clean and the colour palette is deliberate.",
    variation: "Roll sleeves once or twice and leave the shirt untucked only if the length and hem are designed for it."
  },
  {
    id: "overshirt-denim",
    name: "The texture play",
    occasions: ["weekend", "casual outing", "travel", "concert"],
    aesthetics: ["workwear", "minimal", "streetwear"],
    pieces: ["plain tee or lightweight knit", "overshirt or chore jacket", "straight denim or relaxed trousers", "sneakers or boots"],
    logic: "The outer layer adds structure and texture while the base stays simple. Keep one piece as the focal point.",
    variation: "Use a tonal base if the overshirt has a strong colour or visible texture."
  },
  {
    id: "tonal-monochrome",
    name: "The tonal edit",
    occasions: ["dinner", "gallery", "city day", "smart casual"],
    aesthetics: ["minimal", "quiet luxury", "modern classic"],
    pieces: ["top and bottom in related shades", "one texture contrast", "footwear that either blends in or creates one deliberate break"],
    logic: "A limited colour family makes the outfit feel cohesive; differences in shade and fabric stop it from looking flat.",
    variation: "Use two or three related shades rather than forcing an exact match."
  },
  {
    id: "technical-layered",
    name: "The functional layer",
    occasions: ["travel", "outdoor day", "casual weekend"],
    aesthetics: ["gorpcore", "streetwear", "utility"],
    pieces: ["comfortable base layer", "technical shell or utility overshirt", "functional trousers", "weather-appropriate sneakers or trail footwear"],
    logic: "Function leads, but keeping the palette controlled makes technical pieces feel intentional in an everyday outfit.",
    variation: "Only claim waterproofing, insulation, or performance when the product specification confirms it."
  }
];

export function resolveKnowledgeTopic(topic: string): keyof typeof KNOWLEDGE {
  const t = topic.toLowerCase();
  if (/silhouette|proportion|volume|shape/.test(t)) return "silhouette";
  if (/fit|size|measurement|length|rise|shoulder/.test(t)) return "fit";
  if (/colou?r|palette|undertone|contrast/.test(t)) return "colour";
  if (/fabric|material|textile|cotton|linen|wool|denim|knit/.test(t)) return "fabric";
  if (/layer|overshirt|jacket/.test(t)) return "layering";
  if (/occasion|dress code|formal|smart casual|event/.test(t)) return "occasion";
  if (/shoe|footwear|sneaker|loafer|boot/.test(t)) return "footwear";
  return "general";
}
