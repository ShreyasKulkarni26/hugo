import test from "node:test";
import assert from "node:assert/strict";
import { buildStylingBrief } from "../src/engine/brief.ts";
import { evaluateOutfit } from "../src/engine/outfit.ts";
import { compareProducts, buildProductQueries } from "../src/engine/products.ts";
import { buildStyleDna } from "../src/engine/style-dna.ts";
import { processStyleFeedback } from "../src/engine/feedback.ts";
import { findGlossaryEntries } from "../src/knowledge/glossary.ts";

test("styling brief keeps budget and avoid-list as hard constraints", () => {
  const result = buildStylingBrief({ occasion: "dinner", budget: "₹8,000", avoid: ["long oversized tees"], aesthetics: ["minimal"] });
  assert.ok(result.hardConstraints.includes("Budget: ₹8,000"));
  assert.ok(result.hardConstraints.includes("Avoid: long oversized tees"));
});

test("style DNA reports that it is not persisted", () => {
  const result = buildStyleDna({ likes: ["muted colours"], fitPreferences: ["relaxed"] });
  assert.equal(result.status, "built_from_explicit_inputs");
  assert.match(result.persistence, /Not saved/);
});

test("outfit evaluation flags missing footwear and climate", () => {
  const result = evaluateOutfit({ occasion: "dinner", garments: [{ name: "knit polo", category: "top", colour: "navy" }, { name: "trousers", category: "bottom", colour: "beige" }] });
  assert.ok(result.watchouts.some((item) => item.includes("Footwear")));
  assert.ok(result.missingEvidence.some((item) => item.includes("Climate")));
});

test("product comparison does not count missing material data as a match", () => {
  const result = compareProducts([{ name: "Classic polo", category: "polo", colours: ["navy"], fit: "regular" }], {
    desiredCategories: ["polo"], colours: ["navy"], materials: ["cotton"], fitTerms: ["regular"]
  });
  assert.ok(result.ranking[0].unknowns.some((item) => item.includes("material")));
  assert.ok(result.ranking[0].evidenceCoverage < 100);
});

test("search query builder preserves region and exclusions", () => {
  const result = buildProductQueries({ item: "knitted polo", region: "India", avoidTerms: ["large logo"] });
  assert.match(result.primaryQuery, /India/);
  assert.match(result.primaryQuery, /-large logo/);
});

test("single rejection is not treated as a permanent global preference", () => {
  const result = processStyleFeedback({ feedback: "The shirt is too long", preferenceScope: "this_item" });
  assert.equal(result.scope, "this_item");
  assert.match(result.suggestedHandling, /context-specific/);
});


test("fashion glossary can find concrete garment and fabric terms", () => {
  const results = findGlossaryEntries("Oxford cloth shirt");
  assert.ok(results.some((item) => item.term === "Oxford cloth"));
});

test("over-budget candidate cannot be labelled a strong match", () => {
  const result = compareProducts([{
    name: "Navy cotton polo", category: "polo", colours: ["navy"], materials: ["cotton"], fit: "regular", aestheticTags: ["minimal"], priceAmount: 9000, currency: "INR"
  }], {
    desiredCategories: ["polo"], colours: ["navy"], materials: ["cotton"], fitTerms: ["regular"], aestheticTags: ["minimal"], budgetMax: 8000, currency: "INR"
  });
  assert.equal(result.ranking[0].status, "conflicts_with_brief");
});


test("a numeric price without its currency cannot satisfy a currency-specific budget", () => {
  const result = compareProducts([{ name: "Cotton polo", category: "polo", priceAmount: 5000 }], {
    desiredCategories: ["polo"], budgetMax: 8000, currency: "INR"
  });
  assert.equal(result.ranking[0].budgetStatus, "unknown");
  assert.ok(result.ranking[0].unknowns.some((item) => item.includes("currency")));
});
