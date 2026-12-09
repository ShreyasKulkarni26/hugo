export type GlossaryEntry = {
  term: string;
  category: "fabric" | "fit" | "silhouette" | "construction" | "footwear" | "detail";
  definition: string;
  stylingNote: string;
};

export const GLOSSARY: GlossaryEntry[] = [
  { term: "Oxford cloth", category: "fabric", definition: "A basket-weave cotton fabric commonly used for button-down shirts; it usually has more visible texture than poplin.", stylingNote: "A versatile smart-casual option. The fabric's weight and exact finish vary by shirt." },
  { term: "Poplin", category: "fabric", definition: "A smooth, tightly woven fabric often used for crisp shirts.", stylingNote: "Works well when a cleaner, sharper shirt surface is the goal; check opacity and weight." },
  { term: "Twill", category: "fabric", definition: "A weave with a diagonal rib, used across shirts, chinos, denim, and outerwear.", stylingNote: "The texture can add depth while staying relatively understated." },
  { term: "Jersey", category: "fabric", definition: "A knitted fabric commonly used for tees and casual tops; stretch and drape depend on fibre and construction.", stylingNote: "Check weight and recovery if shape retention matters." },
  { term: "Piqué", category: "fabric", definition: "A textured knit often used for polo shirts.", stylingNote: "A classic polo texture, but not every piqué knit has the same weight or hand-feel." },
  { term: "Linen", category: "fabric", definition: "A flax-based fibre known for breathability and a characteristic tendency to crease.", stylingNote: "Creasing is part of the fabric's character; blends and fabric weight change the look and feel." },
  { term: "Denim", category: "fabric", definition: "A durable cotton twill, traditionally indigo-dyed, available in many weights and washes.", stylingNote: "Wash, rise, leg shape, and hem matter as much as the label 'denim'." },
  { term: "Canvas", category: "fabric", definition: "A sturdy plain-weave fabric often used in utility garments and footwear.", stylingNote: "Adds a practical, workwear texture; consider weight and stiffness." },
  { term: "Merino wool", category: "fabric", definition: "A fine wool fibre used in lightweight knitwear and base layers.", stylingNote: "Fibre name alone does not prove quality; check knit density, pilling reports, and care instructions." },
  { term: "Straight leg", category: "silhouette", definition: "A trouser shape that keeps a relatively consistent width from thigh toward hem.", stylingNote: "A versatile line that can work with loafers, sneakers, and boots depending on hem opening." },
  { term: "Wide leg", category: "silhouette", definition: "A trouser shape with more room through the leg, often creating a stronger vertical volume.", stylingNote: "Pay attention to rise, length, and shoe profile so the volume looks deliberate." },
  { term: "Tapered", category: "silhouette", definition: "A shape that narrows toward the hem.", stylingNote: "The degree of taper matters; a gentle taper reads differently from a narrow ankle." },
  { term: "Cropped", category: "fit", definition: "A garment length that intentionally ends above a conventional full length.", stylingNote: "Check where the hem lands relative to the waist, hip, ankle, and intended layers." },
  { term: "Boxy", category: "fit", definition: "A cut with a squarer outline and often more room through the body.", stylingNote: "Shoulder placement and body length usually decide whether it feels intentional or simply too large." },
  { term: "Relaxed fit", category: "fit", definition: "A cut with additional ease compared with a close-fitting block, without necessarily being oversized.", stylingNote: "Look for ease through the chest, seat, or thigh while keeping key lengths considered." },
  { term: "Rise", category: "construction", definition: "The distance from the crotch seam to the top of the waistband on trousers.", stylingNote: "Rise changes where the waist sits and affects the relationship between shirt length and trouser line." },
  { term: "Trouser break", category: "detail", definition: "The amount the trouser hem folds or rests on the shoe.", stylingNote: "No-break, slight-break, and full-break choices alter the finish; garment length and shoe shape both matter." },
  { term: "Camp collar", category: "detail", definition: "An open, flat shirt collar often associated with relaxed short-sleeve or resort shirts.", stylingNote: "It naturally reads relaxed; fabric, print, and trousers determine how dressed-up it feels." },
  { term: "Polo collar", category: "detail", definition: "A soft collar with a short button placket, commonly paired with knit or piqué fabrics.", stylingNote: "Collar structure and placket shape can make a polo feel sporty, classic, or refined." },
  { term: "Loafer", category: "footwear", definition: "A slip-on shoe with a low heel and no laces; styles include penny, tassel, and horsebit designs.", stylingNote: "Leather, suede, sole thickness, and toe shape change the formality significantly." },
  { term: "Derby", category: "footwear", definition: "A lace-up shoe with open lacing, typically more adaptable across dress codes than highly formal oxfords.", stylingNote: "A simple leather or suede derby can sharpen relaxed tailoring; check sole weight." },
  { term: "Chore jacket", category: "construction", definition: "A utility-inspired jacket traditionally featuring a simple front, workwear pockets, and practical construction.", stylingNote: "Use it as the focal layer and keep the base outfit relatively edited." }
];

export function findGlossaryEntries(topic: string, limit = 8): GlossaryEntry[] {
  const query = topic.toLowerCase();
  const terms = query.split(/[^a-z0-9]+/).filter((term) => term.length > 2);
  return GLOSSARY.map((entry) => {
    const searchable = `${entry.term} ${entry.category} ${entry.definition} ${entry.stylingNote}`.toLowerCase();
    const score = terms.reduce((sum, term) => sum + (searchable.includes(term) ? (entry.term.toLowerCase().includes(term) ? 3 : 1) : 0), 0);
    return { entry, score };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map((item) => item.entry);
}
