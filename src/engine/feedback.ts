export type FeedbackInput = {
  feedback: string;
  itemContext?: string;
  occasion?: string;
  preferenceScope: "this_item" | "this_category" | "this_occasion" | "general";
  explicitlyStatedAsOngoing?: boolean;
};

export function processStyleFeedback(input: FeedbackInput) {
  const text = input.feedback.trim();
  const negative = /\b(don't like|do not like|hate|too long|too short|too tight|too loose|not for me|doesn't work|do not want|avoid)\b/i.test(text);
  const positive = /\b(love|really like|prefer|this works|looks good|my style|want more)\b/i.test(text);
  const sentiment = negative && positive ? "mixed" : negative ? "negative" : positive ? "positive" : "unclear";
  const confidence = input.explicitlyStatedAsOngoing ? "explicit_ongoing_signal" : "single_context_signal";
  return {
    capturedFeedback: text,
    itemContext: input.itemContext ?? null,
    occasion: input.occasion ?? null,
    scope: input.preferenceScope,
    sentiment,
    evidenceType: confidence,
    suggestedHandling: input.preferenceScope === "general" && input.explicitlyStatedAsOngoing
      ? "Candidate for a general style preference, but ask the user to confirm the exact attribute before saving."
      : "Keep this as context-specific feedback. Do not convert it into a permanent global preference.",
    clarification: sentiment === "unclear" ? "Ask what specifically worked or did not work: fit, length, colour, material, styling, price, or occasion." : null,
    persistence: "No feedback is saved by HUGO v1. The connected assistant may carry this signal in the current conversation; durable memory is not implemented."
  };
}
