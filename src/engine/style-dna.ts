export type StyleDnaInput = {
  likes?: string[];
  dislikes?: string[];
  styleReferences?: string[];
  preferredColours?: string[];
  dislikedColours?: string[];
  fitPreferences?: string[];
  garmentPreferences?: string[];
  budgetRange?: string;
  brandingPreference?: string;
  occasions?: string[];
  notes?: string;
};

export function buildStyleDna(input: StyleDnaInput) {
  const explicitSignals = {
    likes: input.likes ?? [],
    dislikes: input.dislikes ?? [],
    styleReferences: input.styleReferences ?? [],
    preferredColours: input.preferredColours ?? [],
    dislikedColours: input.dislikedColours ?? [],
    fitPreferences: input.fitPreferences ?? [],
    garmentPreferences: input.garmentPreferences ?? [],
    budgetRange: input.budgetRange ?? null,
    brandingPreference: input.brandingPreference ?? null,
    occasions: input.occasions ?? [],
    notes: input.notes ?? null
  };
  const suppliedCount = Object.values(explicitSignals).reduce((total, value) => {
    if (Array.isArray(value)) return total + value.length;
    return total + (value ? 1 : 0);
  }, 0);
  return {
    profileName: "Your working style DNA",
    status: suppliedCount ? "built_from_explicit_inputs" : "needs_user_inputs",
    explicitSignals,
    interpretationRules: [
      "Treat user-stated likes and dislikes as explicit preference evidence.",
      "Keep occasion-specific preferences separate from global preferences.",
      "Do not turn one disliked product into a permanent dislike of its whole category.",
      "Do not infer body type, gender, income, identity, or size from aesthetic preferences.",
      "When evidence conflicts, keep both signals and ask which context matters."
    ],
    readyToUseStyleSummary: suppliedCount
      ? "Use the explicit signals above as the working profile for this conversation. Do not invent preferences that are not listed."
      : "Ask the user about what they like, what they avoid, preferred fits, colours, budget, and typical occasions.",
    persistence: "Not saved. HUGO v1 is stateless; the connected assistant must include this style DNA again in a later conversation."
  };
}
