export type ProductCandidate = {
  name: string;
  url?: string;
  category?: string;
  colours?: string[];
  materials?: string[];
  fit?: string;
  aestheticTags?: string[];
  attributes?: string[];
  priceAmount?: number;
  currency?: string;
  brand?: string;
  description?: string;
};

export type ProductBrief = {
  desiredCategories?: string[];
  colours?: string[];
  materials?: string[];
  fitTerms?: string[];
  aestheticTags?: string[];
  requiredAttributes?: string[];
  avoidTerms?: string[];
  budgetMax?: number;
  currency?: string;
};

const normalize = (value: string) => value.toLowerCase().trim().replace(/[_-]/g, " ");
const hasTerm = (values: string[], terms: string[]) => values.some((value) => terms.some((term) => {
  const a = normalize(value);
  const b = normalize(term);
  return a === b || a.includes(b) || b.includes(a);
}));

export function compareProducts(candidates: ProductCandidate[], brief: ProductBrief) {
  const dimensions = [
    { key: "category", weight: 20, wanted: brief.desiredCategories ?? [], value: (p: ProductCandidate) => p.category ? [p.category] : [] },
    { key: "colour", weight: 15, wanted: brief.colours ?? [], value: (p: ProductCandidate) => p.colours ?? [] },
    { key: "material", weight: 15, wanted: brief.materials ?? [], value: (p: ProductCandidate) => p.materials ?? [] },
    { key: "fit", weight: 15, wanted: brief.fitTerms ?? [], value: (p: ProductCandidate) => p.fit ? [p.fit] : [] },
    { key: "aesthetic", weight: 20, wanted: brief.aestheticTags ?? [], value: (p: ProductCandidate) => p.aestheticTags ?? [] },
    { key: "attributes", weight: 15, wanted: brief.requiredAttributes ?? [], value: (p: ProductCandidate) => p.attributes ?? [] }
  ].filter((dimension) => dimension.wanted.length > 0);

  const evaluated = candidates.map((product) => {
    let matchedWeight = 0;
    let possibleWeight = dimensions.reduce((sum, dimension) => sum + dimension.weight, 0);
    let coverageWeight = 0;
    const matches: string[] = [];
    const unknowns: string[] = [];
    const mismatches: string[] = [];
    const hardConflicts: string[] = [];

    for (const dimension of dimensions) {
      const supplied = dimension.value(product);
      if (supplied.length === 0) {
        unknowns.push(`No ${dimension.key} information supplied.`);
        continue;
      }
      coverageWeight += dimension.weight;
      if (hasTerm(supplied, dimension.wanted)) {
        matchedWeight += dimension.weight;
        matches.push(`${dimension.key} matches: ${dimension.wanted.join(", ")}`);
      } else {
        mismatches.push(`${dimension.key} does not match the stated preference: ${dimension.wanted.join(", ")}`);
      }
    }

    const searchable = [product.name, product.category, product.brand, product.fit, ...(product.colours ?? []), ...(product.materials ?? []), ...(product.aestheticTags ?? []), ...(product.attributes ?? []), product.description].filter(Boolean).join(" ");
    for (const term of brief.avoidTerms ?? []) {
      if (normalize(searchable).includes(normalize(term))) hardConflicts.push(`Potential avoid-list conflict: ${term}`);
    }

    let budgetStatus: "within_budget" | "over_budget" | "unknown" | "currency_mismatch" = "unknown";
    if (brief.budgetMax !== undefined && product.priceAmount !== undefined) {
      if (brief.currency && !product.currency) {
        budgetStatus = "unknown";
        unknowns.push("Price currency was not supplied, so budget fit cannot be verified.");
      } else if (brief.currency && product.currency && normalize(brief.currency) !== normalize(product.currency)) {
        budgetStatus = "currency_mismatch";
        unknowns.push(`Price is in ${product.currency}; budget is in ${brief.currency}.`);
      } else if (product.priceAmount <= brief.budgetMax) {
        budgetStatus = "within_budget";
        matches.push(`Price is within the stated budget (${product.priceAmount} ${product.currency ?? "currency not supplied"}).`);
      } else {
        budgetStatus = "over_budget";
        hardConflicts.push(`Price exceeds the stated budget (${product.priceAmount} ${product.currency ?? "currency not supplied"}).`);
      }
    } else if (brief.budgetMax !== undefined) {
      unknowns.push("Price was not supplied, so budget fit is unknown.");
    }

    possibleWeight += brief.budgetMax !== undefined ? 10 : 0;
    if (brief.budgetMax !== undefined && budgetStatus === "within_budget") matchedWeight += 10;
    if (brief.budgetMax !== undefined && budgetStatus === "over_budget") matchedWeight -= 10;
    if (brief.budgetMax !== undefined && budgetStatus === "unknown") unknowns.push("Budget match cannot be verified.");

    const score = Math.max(0, Math.round((matchedWeight / Math.max(possibleWeight, 1)) * 100));
    const coverageDenominator = possibleWeight;
    const evidenceCoverage = Math.round((coverageWeight + (budgetStatus === "within_budget" || budgetStatus === "over_budget" ? 10 : 0)) / Math.max(coverageDenominator, 1) * 100);
    const conflicts = [...hardConflicts, ...mismatches];
    const status = hardConflicts.length > 0
      ? "conflicts_with_brief"
      : evidenceCoverage < 40
        ? "insufficient_evidence"
        : score >= 75 && mismatches.length === 0 && evidenceCoverage >= 85
          ? "strong_match"
          : score >= 45
            ? "possible_match"
            : "weak_match";

    return {
      product,
      score,
      evidenceCoverage,
      status,
      budgetStatus,
      matches,
      conflicts,
      unknowns,
      evidenceWarning: "This is a transparent attribute-match heuristic, not a product-quality, authenticity, durability, or value rating."
    };
  });

  evaluated.sort((a, b) => b.score - a.score || b.evidenceCoverage - a.evidenceCoverage);
  return {
    ranking: evaluated,
    scoringMethod: "Weighted match against explicitly requested attributes. Missing metadata does not count as a match. Budget is a separate 10-point check when supplied.",
    verifyBeforeRecommending: [
      "Open the supplied listing URL and verify the exact product variant.",
      "Check current price, currency, stock, shipping region, and seller.",
      "Check garment measurements and the size chart, not just the letter size.",
      "Verify the full material composition and construction details.",
      "Review return/exchange terms."
    ]
  };
}

export function buildProductQueries(input: {
  item: string;
  aestheticTags?: string[];
  colours?: string[];
  materials?: string[];
  fit?: string;
  useCase?: string;
  region?: string;
  budgetMax?: number;
  currency?: string;
  avoidTerms?: string[];
}) {
  const mainTerms = [input.item, ...(input.aestheticTags ?? []), ...(input.colours ?? []), ...(input.materials ?? []), input.fit, input.useCase, input.region].filter(Boolean);
  const base = mainTerms.join(" ");
  const budget = input.budgetMax !== undefined ? `under ${input.budgetMax} ${input.currency ?? ""}`.trim() : "";
  const exclusions = (input.avoidTerms ?? []).map((term) => `-${term}`).join(" ");
  return {
    primaryQuery: [base, budget, exclusions].filter(Boolean).join(" "),
    alternateQueries: [
      [input.item, ...(input.materials ?? []), ...(input.colours ?? []), input.region].filter(Boolean).join(" "),
      [input.item, ...(input.aestheticTags ?? []), input.fit, input.useCase].filter(Boolean).join(" ")
    ],
    filtersToVerify: ["Price and currency", "Exact product variant", "Full material composition", "Garment measurements and size chart", "Seller and return policy", "Stock and shipping region"],
    hostAssistantInstruction: "Use your own available web/shopping search. Return actual source URLs and separate facts confirmed on the listing from interpretation. HUGO does not search stores or verify live catalogue data."
  };
}
