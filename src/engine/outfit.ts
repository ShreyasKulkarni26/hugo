export type GarmentInput = {
  name: string;
  category?: "top" | "bottom" | "outerwear" | "footwear" | "accessory" | "one_piece" | "unknown";
  colour?: string;
  fit?: string;
  material?: string;
  formality?: "very_casual" | "casual" | "smart_casual" | "formal" | "unknown";
};

const FORMALITY: Record<string, number> = {
  very_casual: 0, casual: 1, smart_casual: 2, formal: 3, unknown: -1
};

const NEUTRALS = new Set(["black", "white", "cream", "ivory", "beige", "tan", "brown", "grey", "gray", "navy", "charcoal", "denim"]);

export type OutfitInput = {
  occasion: string;
  garments: GarmentInput[];
  climate?: string;
  aesthetic?: string;
  constraints?: string[];
  desiredEffect?: string;
};

export function evaluateOutfit(input: OutfitInput) {
  const names = input.garments.map((g) => g.name);
  const categories = input.garments.map((g) => g.category ?? "unknown");
  const knownFormalities = input.garments.map((g) => g.formality).filter((v): v is NonNullable<GarmentInput["formality"]> => Boolean(v) && v !== "unknown");
  const formalityLevels = knownFormalities.map((v) => FORMALITY[v]);
  const signals: string[] = [];
  const watchouts: string[] = [];
  const missingEvidence: string[] = [];

  if (!categories.includes("footwear")) watchouts.push("Footwear is not listed. It can change the formality and visual weight of the whole look.");
  if (!categories.includes("top") && !categories.includes("one_piece")) missingEvidence.push("A top or one-piece garment was not identified in the supplied outfit.");
  if (!categories.includes("bottom") && !categories.includes("one_piece")) missingEvidence.push("A bottom or one-piece garment was not identified in the supplied outfit.");

  if (formalityLevels.length >= 2 && Math.max(...formalityLevels) - Math.min(...formalityLevels) >= 2) {
    watchouts.push("The supplied formality levels span very casual to formal. That contrast can work, but it needs to look deliberate.");
  } else if (formalityLevels.length >= 2) {
    signals.push("The supplied pieces sit within a reasonably compatible formality range.");
  } else {
    missingEvidence.push("Formality has not been supplied for enough pieces to assess how dressy the outfit reads.");
  }

  const colours = input.garments.map((g) => g.colour?.trim().toLowerCase()).filter((v): v is string => Boolean(v));
  if (colours.length >= 2) {
    const distinct = [...new Set(colours)];
    const nonNeutral = distinct.filter((colour) => !NEUTRALS.has(colour));
    if (distinct.length <= 3) signals.push("The palette is relatively edited. Use texture or shade differences to keep it dimensional.");
    if (nonNeutral.length >= 3) watchouts.push("There are several distinct non-neutral colours. Check whether they create a deliberate palette or compete for attention.");
  } else {
    missingEvidence.push("Colour information is limited; palette coherence cannot be judged confidently.");
  }

  const fitDescriptions = input.garments.map((g) => g.fit?.toLowerCase() ?? "");
  if (fitDescriptions.some((v) => /relaxed|oversized|wide/.test(v)) && fitDescriptions.some((v) => /slim|skinny|tapered/.test(v))) {
    signals.push("There is a clear volume contrast between pieces. Check that the transition looks intentional at the waist, hem, and footwear.");
  } else if (fitDescriptions.filter(Boolean).length >= 2) {
    signals.push("There is enough fit information to consider the outfit's overall volume; check garment lengths and how the pieces meet at their hems.");
  } else {
    missingEvidence.push("Fit/volume details are limited, so silhouette balance remains an open question.");
  }

  const climate = input.climate?.toLowerCase() ?? "";
  const materials = input.garments.map((g) => g.material?.toLowerCase() ?? "").join(" ");
  if (/hot|humid|tropical|summer/.test(climate) && /heavy wool|thick wool|heavy knit|fleece|heavy leather/.test(materials)) {
    watchouts.push("Some supplied materials may feel heavy for the stated warm climate. Check actual fabric weight and the amount of time spent outdoors.");
  }
  if (!input.climate) missingEvidence.push("Climate was not supplied, so comfort and layering cannot be fully assessed.");

  for (const constraint of input.constraints ?? []) {
    const term = constraint.toLowerCase();
    if (names.join(" ").toLowerCase().includes(term)) {
      watchouts.push(`Potential conflict: a supplied garment name contains the avoided term "${constraint}".`);
    }
  }

  const hardConcernCount = watchouts.length;
  const verdict = missingEvidence.length >= 3
    ? "Promising idea, but there isn't enough detail for a confident read."
    : hardConcernCount >= 2
      ? "The direction has potential, but I'd edit a couple of things before calling it done."
      : "The direction looks workable. The final call comes down to fit, finish, and the setting.";

  return {
    verdict,
    occasion: input.occasion,
    aestheticReference: input.aesthetic ?? null,
    desiredEffect: input.desiredEffect ?? null,
    suppliedPieces: names,
    positiveSignals: signals,
    watchouts,
    missingEvidence,
    editChecklist: [
      "Check top length against trouser rise and the intended leg line.",
      "Look at the outfit in a full-length mirror, including shoes.",
      "Make sure the dressiness matches the actual venue, not just the label of the occasion.",
      "Prioritise comfort and movement; the outfit should work beyond a still photo."
    ],
    instructionForAssistant: "Give a direct stylist verdict, explain the two strongest points, then the most useful edit. Do not invent garment attributes. This is a heuristic critique, not an objective fashion score."
  };
}
