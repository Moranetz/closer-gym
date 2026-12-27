import { test } from "node:test";
import assert from "node:assert/strict";
import { buyerSignal } from "../src/lib/buyer-signal.ts";

const cases = {
  refusal: ["Let's not move forward.", "We won't be going ahead.", "I don't think we'll go with you.", "I'm not going to move forward with this.", "I don’t see how this fits us.", "We can’t justify the cost.", "That sounds good, but we're all set for now."],
  stall: ["Just send me an email and I'll take a look.", "Send me some info.", "Can you send over a deck?", "Let me think about it.", "Let's circle back next quarter.", "Sounds good, email me the pricing."],
  commitment: ["Let's set up a call for Tuesday.", "Send me the contract.", "Sounds good, book the demo for Thursday.", "What are the next steps?", "Okay, let's do it.", "Why don't we go ahead?", "Why don’t we set up a call?", "I can't wait, let's get going."],
  null: ["Sounds good.", "I don't go to conferences.", "We never moved off paper.", "We use a spreadsheet today.", "Who else have you worked with?", "I don't know. Where are you going with this?"],
};

for (const [want, lines] of Object.entries(cases)) {
  for (const line of lines) test(`${want}: ${line}`, () => assert.equal(String(buyerSignal(line)), want));
}
