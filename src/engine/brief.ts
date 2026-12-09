import { AESTHETICS } from "../knowledge/ontology.ts";

export type StylingBriefInput = {
  occasion: string;
  climate?: string;
  location?: string;
  aesthetics?: string[];
  preferredColours?: string[];
  preferredMaterials?: string[];
  fitPreferences?: string;
  avoid?: string[];
  budget?: string;
  wardrobePieces?: string[];
  desiredEffect?: string;
  notes?: string;
};

function aestheticGuidance(tags: string[]) {
  const lower = tags.map((tag) => tag.toLowerCase());
  return AESTHETICS.filter((aesthetic) => lower.some((tag) =>
    aesthetic.name.toLowerCase().includes(tag) || tag.includes(aesthetic.name.toLowerCase())
  )).map((aesthetic) => ({
    aesthetic: aesthetic.name,
    cues: aesthetic.visualCues,
    guardrail: aesthetic.avoidMisreading
  }));
}

export function buildStylingBrief(input: StylingBriefInput) {
  const hardConstraints = [
    `Occasion: ${input.occasion}`,
    ...(input.avoid ?? []).map((item) => `Avoid: ${item}`),
    ...(input.budget ? [`Budget: ${input.budget}`] : [])
  ];
  const preferences = {
    aestheticDirection: input.aesthetics ?? [],
    preferredColours: input.preferredColours ?? [],
    preferredMaterials: input.preferredMaterials ?? [],
    fitPreferences: input.fitPreferences ?? null,
    desiredEffect: input.desiredEffect ?? null,
    climate: input.climate ?? null,
    location: input.location ?? null,
    wardrobePieces: input.wardrobePieces ?? [],
    additionalNotes: input.notes ?? null
  };
  return {
    hugoVerdict: "Brief ready. The goal is a look that feels intentional, not like you tried on every trend at once.",
    hardConstraints,
    softPreferences: preferences,
    decodedAestheticCues: aestheticGuidance(input.aesthetics ?? []),
    stylistChecklist: [
      "Lock the occasion and hard constraints before styling around the aesthetic.",
      "Choose a silhouette and garment proportions before adding accessories.",
      "Build a coherent colour relationship; do not force everything to match.",
      "Use material and texture to add depth, but verify composition from product details.",
      "Use existing wardrobe pieces where practical and explain what a new purchase adds.",
      "Offer two or three genuinely distinct directions rather than near-identical outfits."
    ],
    requestedOutput: {
      directions: "Give 2-3 outfit directions with named concepts.",
      forEach: ["key pieces", "silhouette and proportion logic", "colour and texture logic", "footwear", "optional layer or accessory", "trade-off or what to watch"],
      finalPick: "Choose the strongest direction and explain why it is the best fit for the stated brief.",
      shopping: "If products are requested, search using the host assistant's own tools and evaluate only supplied listing evidence."
    },
    unknownsToResolve: [
      ...(!input.climate ? ["Climate/weather was not supplied."] : []),
      ...(!input.budget ? ["Budget was not supplied."] : []),
      ...(!input.fitPreferences ? ["Fit preference was not supplied."] : [])
    ]
  };
}
