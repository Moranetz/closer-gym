// What a buyer's line says about the deal. Word patterns only, so it will miss things.
// A polite line that costs the buyer nothing ("sounds good", "send me some info") is not a yes.

export type BuyerSignal = "refusal" | "stall" | "commitment" | null;

const REFUSAL = [
  /\b(not interested|not a fit|no thanks|don't see|won't work|too expensive|can't justify)\b/,
  /\b(we're|i'm|we are|i am) (all set|good for now|fine for now)\b/,
  /\b(not|don't|won't|can't|never)\b(?! wait)[^.!?]{0,30}\b((move|moving|go|going) (forward|ahead|with)|proceed)/,
];

const STALL = [
  /\b(send|email|shoot|forward) (me|us|over|it over)\b[^.!?]{0,30}\b(email|info|information|deck|something|materials?|brochure|one-pager|details|pricing|link)\b/,
  /\b(send|shoot) (me|us) an? (email|note)\b/,
  /\bthink (about it|it over)\b/,
  /\b(circle|get|come|check) back\b/,
  /\b(next (quarter|year)|not the right time|down the road|keep (you|it|this) in mind)\b/,
];

const COMMITMENT = [
  /\b(book|schedule|set up) (a|the|that|it|some)\b/,
  /\blet's (do|start|go|get|try|sign|book|schedule|set|move|put)\b/,
  /\bsend (me|us|over) (the|a|your) (contract|agreement|order form|invoice|paperwork)\b/,
  /\b(next steps?|move forward|move ahead|where do i sign)\b/,
];

export function buyerSignal(text: string): BuyerSignal {
  const t = text.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ")
    .replace(/\bwhy don't (we|you|i)\b/g, "let's");
  const has = (list: RegExp[]) => list.some((re) => re.test(t));
  if (has(REFUSAL)) return "refusal";
  if (has(STALL)) return "stall";
  return has(COMMITMENT) ? "commitment" : null;
}
