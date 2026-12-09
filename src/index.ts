import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";
import { HUGO_PERSONA } from "./persona.ts";
import { AESTHETICS, KNOWLEDGE, OUTFIT_FORMULAS, resolveKnowledgeTopic } from "./knowledge/ontology.ts";
import { findGlossaryEntries } from "./knowledge/glossary.ts";
import { buildStylingBrief } from "./engine/brief.ts";
import { buildStyleDna } from "./engine/style-dna.ts";
import { evaluateOutfit } from "./engine/outfit.ts";
import { buildProductQueries, compareProducts } from "./engine/products.ts";
import { processStyleFeedback } from "./engine/feedback.ts";

const serverInstructions = `${HUGO_PERSONA}\n\nTOOL USE\n- Use HUGO tools when a request involves styling logic, fashion concepts, the user's style profile, or comparing product evidence.\n- Use hugo_build_style_dna to structure preferences explicitly supplied by the user. It is a temporary working profile, not stored memory.\n- Use hugo_build_styling_brief before making a considered outfit recommendation when the request has multiple constraints.\n- Use hugo_get_outfit_formula for a starting direction, not as a rigid uniform.\n- Use hugo_evaluate_outfit to critique a proposed outfit.\n- Use hugo_build_product_search_queries to guide your own search, then hugo_compare_products on actual candidate details.\n- Use hugo_process_style_feedback to keep feedback context-specific. Never claim HUGO saved it.\n- Do not claim access to live shops, product feeds, inventory, user identity, profile storage, or an LLM.\n- Do not fabricate facts that were not supplied by the user or returned by a search source.`;

const readOnly = { readOnlyHint: true, destructiveHint: false, openWorldHint: false } as const;

function createServer() {
  const server = new McpServer({ name: "HUGO Fashion Intelligence", version: "1.0.0" }, { instructions: serverInstructions });

  server.registerTool(
    "hugo_build_style_dna",
    {
      title: "Build a working style profile",
      description: "Structures the user's explicitly stated likes, dislikes, fit preferences, colour preferences, style references, budget, and occasions into a temporary Style DNA card for this conversation. Does not save data.",
      inputSchema: z.object({
        likes: z.array(z.string().max(120)).max(20).optional(),
        dislikes: z.array(z.string().max(120)).max(20).optional(),
        styleReferences: z.array(z.string().max(80)).max(12).optional(),
        preferredColours: z.array(z.string().max(50)).max(12).optional(),
        dislikedColours: z.array(z.string().max(50)).max(12).optional(),
        fitPreferences: z.array(z.string().max(100)).max(12).optional(),
        garmentPreferences: z.array(z.string().max(100)).max(20).optional(),
        budgetRange: z.string().max(100).optional(),
        brandingPreference: z.string().max(100).optional(),
        occasions: z.array(z.string().max(100)).max(12).optional(),
        notes: z.string().max(500).optional()
      }),
      annotations: readOnly
    },
    async (input) => ({ content: [{ type: "text", text: JSON.stringify(buildStyleDna(input), null, 2) }] })
  );

  server.registerTool(
    "hugo_build_styling_brief",
    {
      title: "Build a styling brief",
      description: "Turns an occasion, climate, aesthetic, budget, fit preferences, colours, and wardrobe into a structured brief with hard constraints and soft preferences.",
      inputSchema: z.object({
        occasion: z.string().min(2).max(200),
        climate: z.string().max(160).optional(),
        location: z.string().max(120).optional(),
        aesthetics: z.array(z.string().max(80)).max(8).optional(),
        preferredColours: z.array(z.string().max(50)).max(12).optional(),
        preferredMaterials: z.array(z.string().max(60)).max(10).optional(),
        fitPreferences: z.string().max(300).optional(),
        avoid: z.array(z.string().max(100)).max(12).optional(),
        budget: z.string().max(100).optional(),
        wardrobePieces: z.array(z.string().max(120)).max(20).optional(),
        desiredEffect: z.string().max(200).optional(),
        notes: z.string().max(500).optional()
      }),
      annotations: readOnly
    },
    async (input) => ({ content: [{ type: "text", text: JSON.stringify(buildStylingBrief(input), null, 2) }] })
  );

  server.registerTool(
    "hugo_get_outfit_formula",
    {
      title: "Find an outfit formula",
      description: "Returns a flexible outfit formula matched to an occasion and aesthetic. Use it as a starting point and adapt it to the user's preferences, climate, and wardrobe.",
      inputSchema: z.object({
        occasion: z.string().min(2).max(120),
        aesthetic: z.array(z.string().max(80)).max(8).optional(),
        climate: z.string().max(120).optional(),
        preferredPieces: z.array(z.string().max(100)).max(10).optional()
      }),
      annotations: readOnly
    },
    async ({ occasion, aesthetic, climate, preferredPieces }) => {
      const searchable = `${occasion} ${(aesthetic ?? []).join(" ")}`.toLowerCase();
      const matches = OUTFIT_FORMULAS.map((formula) => {
        const text = `${formula.name} ${formula.occasions.join(" ")} ${formula.aesthetics.join(" ")}`.toLowerCase();
        let score = 0;
        for (const term of searchable.split(/\s+/).filter((word) => word.length > 3)) if (text.includes(term)) score += 1;
        for (const piece of preferredPieces ?? []) if (formula.pieces.join(" ").toLowerCase().includes(piece.toLowerCase())) score += 2;
        return { ...formula, matchSignals: score };
      }).sort((a, b) => b.matchSignals - a.matchSignals).slice(0, 3);
      return { content: [{ type: "text", text: JSON.stringify({ recommendations: matches, climateNote: climate ? `Adapt fabric weight and layering for: ${climate}.` : "Climate was not supplied; adapt layers and fabric weight before recommending.", instruction: "Personalise these formulas. Do not output every piece as a mandatory shopping list; start with wardrobe items the user already owns." }, null, 2) }] };
    }
  );

  server.registerTool(
    "hugo_fashion_knowledge",
    {
      title: "Fashion knowledge",
      description: "Explains silhouette, fit, colour, fabric, layering, occasion, footwear, and practical fashion decisions using HUGO's curated knowledge base.",
      inputSchema: z.object({ topic: z.string().min(2).max(160), context: z.string().max(600).optional() }),
      annotations: readOnly
    },
    async ({ topic, context }) => {
      const key = resolveKnowledgeTopic(topic);
      const entry = KNOWLEDGE[key];
      const glossaryMatches = findGlossaryEntries(topic);
      const relatedAesthetics = AESTHETICS.filter((item) => `${item.name} ${item.meaning}`.toLowerCase().split(/\s+/).some((word) => word.length > 4 && topic.toLowerCase().includes(word))).slice(0, 3);
      return { content: [{ type: "text", text: JSON.stringify({ topic, context: context ?? null, knowledgeArea: key, ...entry, glossaryMatches, relatedAesthetics, caveat: "Fashion principles are contextual decision aids, not universal rules. Product-specific claims require product evidence." }, null, 2) }] };
    }
  );

  server.registerTool(
    "hugo_evaluate_outfit",
    {
      title: "Evaluate an outfit",
      description: "Gives a structured stylist critique across silhouette, colour, formality, climate, footwear, and constraints. It identifies missing evidence and avoids unsupported garment claims.",
      inputSchema: z.object({
        occasion: z.string().min(2).max(200),
        garments: z.array(z.object({
          name: z.string().min(1).max(180),
          category: z.enum(["top", "bottom", "outerwear", "footwear", "accessory", "one_piece", "unknown"]).optional(),
          colour: z.string().max(80).optional(),
          fit: z.string().max(100).optional(),
          material: z.string().max(120).optional(),
          formality: z.enum(["very_casual", "casual", "smart_casual", "formal", "unknown"]).optional()
        })).min(2).max(12),
        climate: z.string().max(160).optional(),
        aesthetic: z.string().max(160).optional(),
        constraints: z.array(z.string().max(160)).max(12).optional(),
        desiredEffect: z.string().max(200).optional()
      }),
      annotations: readOnly
    },
    async (input) => ({ content: [{ type: "text", text: JSON.stringify(evaluateOutfit(input), null, 2) }] })
  );

  server.registerTool(
    "hugo_build_product_search_queries",
    {
      title: "Build product search queries",
      description: "Creates focused search queries for real product discovery. The connected AI assistant must perform the search using its own search tools; HUGO does not access live catalogues.",
      inputSchema: z.object({
        item: z.string().min(2).max(120),
        aestheticTags: z.array(z.string().max(60)).max(8).optional(),
        colours: z.array(z.string().max(50)).max(8).optional(),
        materials: z.array(z.string().max(60)).max(8).optional(),
        fit: z.string().max(120).optional(),
        useCase: z.string().max(160).optional(),
        region: z.string().max(100).optional(),
        budgetMax: z.number().nonnegative().optional(),
        currency: z.string().max(8).optional(),
        avoidTerms: z.array(z.string().max(80)).max(10).optional()
      }),
      annotations: readOnly
    },
    async (input) => ({ content: [{ type: "text", text: JSON.stringify(buildProductQueries(input), null, 2) }] })
  );

  server.registerTool(
    "hugo_compare_products",
    {
      title: "Compare product candidates",
      description: "Ranks user-supplied product candidates against explicit requirements. Scores reflect attribute evidence only, not product quality. Missing attributes remain unknown, and budget/currency are checked separately.",
      inputSchema: z.object({
        candidates: z.array(z.object({
          name: z.string().min(1).max(160),
          url: z.string().url().optional(),
          category: z.string().max(80).optional(),
          colours: z.array(z.string().max(50)).max(8).optional(),
          materials: z.array(z.string().max(80)).max(8).optional(),
          fit: z.string().max(100).optional(),
          aestheticTags: z.array(z.string().max(60)).max(8).optional(),
          attributes: z.array(z.string().max(80)).max(12).optional(),
          priceAmount: z.number().nonnegative().optional(),
          currency: z.string().max(8).optional(),
          brand: z.string().max(100).optional(),
          description: z.string().max(500).optional()
        })).min(1).max(12),
        desiredCategories: z.array(z.string().max(60)).max(8).optional(),
        colours: z.array(z.string().max(50)).max(8).optional(),
        materials: z.array(z.string().max(60)).max(8).optional(),
        fitTerms: z.array(z.string().max(60)).max(8).optional(),
        aestheticTags: z.array(z.string().max(60)).max(8).optional(),
        requiredAttributes: z.array(z.string().max(80)).max(12).optional(),
        avoidTerms: z.array(z.string().max(80)).max(12).optional(),
        budgetMax: z.number().nonnegative().optional(),
        currency: z.string().max(8).optional()
      }),
      annotations: readOnly
    },
    async ({ candidates, ...brief }) => ({ content: [{ type: "text", text: JSON.stringify(compareProducts(candidates, brief), null, 2) }] })
  );

  server.registerTool(
    "hugo_process_style_feedback",
    {
      title: "Process style feedback",
      description: "Turns feedback on a recommendation into a context-aware candidate preference signal. It does not save preferences; generalising a one-off rejection requires explicit user confirmation.",
      inputSchema: z.object({
        feedback: z.string().min(2).max(600),
        itemContext: z.string().max(180).optional(),
        occasion: z.string().max(160).optional(),
        preferenceScope: z.enum(["this_item", "this_category", "this_occasion", "general"]),
        explicitlyStatedAsOngoing: z.boolean().optional()
      }),
      annotations: readOnly
    },
    async (input) => ({ content: [{ type: "text", text: JSON.stringify(processStyleFeedback(input), null, 2) }] })
  );

  return server;
}

const mcpHandler = createMcpHandler(createServer, { route: "/mcp" });

type HugoExecutionContext = ExecutionContext;

export default {
  fetch(request: Request, env: unknown, ctx: HugoExecutionContext) {
    const url = new URL(request.url);
    if (url.pathname === "/" && request.method === "GET") {
      return new Response(JSON.stringify({
        name: "HUGO Fashion Intelligence",
        version: "1.0.0",
        status: "ok",
        mcpEndpoint: "/mcp",
        tools: [
          "hugo_build_style_dna",
          "hugo_build_styling_brief",
          "hugo_get_outfit_formula",
          "hugo_fashion_knowledge",
          "hugo_evaluate_outfit",
          "hugo_build_product_search_queries",
          "hugo_compare_products",
          "hugo_process_style_feedback"
        ],
        limitations: ["No LLM inference", "No retailer catalogue or live product search", "No persistent user profiles in v1"]
      }, null, 2), { headers: { "content-type": "application/json; charset=utf-8" } });
    }
    if (url.pathname !== "/mcp") return new Response("Not found", { status: 404 });
    return mcpHandler(request, env, ctx);
  }
};
