# HUGO Fashion Intelligence v1

## Product boundary

HUGO is a specialist fashion-intelligence layer exposed through MCP. The connected AI assistant supplies general language reasoning and any web/search capability. HUGO supplies a fashion-focused persona, curated knowledge, structured styling briefs, deterministic evaluation heuristics, product evidence comparison, and feedback-handling rules.

HUGO does not call a model, browse shops, maintain a private product catalogue, or persist personal profiles in v1.

## Intelligence modules

1. **Fashion ontology** — aesthetic definitions, silhouette, fit, colour, fabrics, layering, occasion, footwear, and reusable outfit formulas.
2. **Style DNA** — structures only explicit user-provided preferences into a temporary profile card.
3. **Styling brief** — separates hard constraints from soft preferences and asks the host AI to reason through proportion, colour, fabric, and occasion.
4. **Outfit evaluator** — flags useful considerations and missing information without pretending style is an objective score.
5. **Product discovery** — creates search queries for the host AI and ranks candidate listings by supplied attributes.
6. **Feedback handling** — scopes feedback to the item/category/occasion/general preference and discourages over-generalisation.
7. **HUGO voice** — fashion-creator/editor energy: confident, concise, specific, conversational, never salesy or exaggerated.

## The recommendation loop

1. Interpret the request and identify hard constraints.
2. Build a temporary Style DNA card if the user has supplied preferences.
3. Create a styling brief.
4. Select and adapt an outfit formula.
5. Evaluate the outfit against context and user constraints.
6. If shopping, search through the host AI's tools and collect real candidate attributes.
7. Compare candidates; preserve unknown product fields as unknown.
8. Explain the strongest option and trade-offs.
9. Process feedback without silently turning a one-off dislike into a permanent rule.

## Product scoring

The product comparator uses weighted attribute matches for category, colour, material, fit, aesthetic tags, and required attributes. Missing fields reduce evidence coverage and do not count as positive matches. Budget is checked separately when the user provides a maximum and currency. The result is a shortlist heuristic, not a quality rating.

## Evaluation plan

The included tests cover constraint separation, stateless profile behaviour, missing outfit data, missing product evidence, search query construction, and safe feedback scope. Future evaluation should add a human-reviewed set of varied occasions, styles, climates, body-neutral fit needs, and product listings.
