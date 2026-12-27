// 20 hand-written puzzles. Each one is a common moment in a sales conversation.
//
// Every choice is something you could say out loud. They used to be written as notation
// ("Test the underlying constraint"), and the best one was the longest in 18 of 20, so you
// could win by picking the longest. tests/puzzles.test.mjs checks that neither the longest
// nor the shortest gives the answer away.
//
// The products and buyers are invented. The points are the author's own judgment.
//
// The best choice is written first. PuzzleSolver shuffles the order on screen.

import type { Puzzle } from "./puzzles";

export const PUZZLES: Puzzle[] = [
  // ─── Budget (4) ────────────────────────────────────────────────────────
  {
    id: "p001", theme: "budget", difficulty: 1300,
    buyerRole: "VP Operations, mid-market SaaS",
    setup: "Eighteen minutes into discovery. You've established the onboarding-churn problem. Buyer just heard pricing.",
    buyerLine: "It's just not in the FY26 envelope. We'd have to pull from training or shift the hire freeze around, and neither one's going to fly with the board.",
    candidates: [
      { text: "If the budget were there tomorrow, would this be the first thing you'd fund, or the third?", eval: 0.7, rationale: "Finds out whether the budget is a rule or a ranking. Those need different next steps.", atlasTags: ["calibrated-question"] },
      { text: "That makes sense, it's a tough year for everyone. Let's put something on the calendar for the first quarter and see where things are.", eval: -0.5, rationale: "You agreed to wait without learning what would be different in the first quarter.", atlasTags: [] },
      { text: "Let me put together a document showing what the onboarding churn is costing you each month, and you can take it to the board when you're ready.", eval: -0.7, rationale: "You just gave yourself homework. They haven't said they would read it.", atlasTags: ["reciprocity", "loss-framing"] },
      { text: "We do have some room on the price. What number would work for you this year?", eval: -1.1, rationale: "Nobody asked for a discount. Now every later talk about price starts lower.", atlasTags: [] },
    ],
    bestIndex: 0,
    themeHint: "\"No budget\" can mean a rule or a ranking. Neither one is a complaint about the price.",
    transcriptId: "voss-haiti-how",
  },

  {
    id: "p002", theme: "budget", difficulty: 1600,
    buyerRole: "CFO, $200M revenue SaaS",
    setup: "Fourth meeting. Champion VP-Eng on the call. Value mapped at $1.2M last week. CFO just joined.",
    buyerLine: "I need a payback number I can defend to the board. Anything past 14 months and I'm not pushing this up. What's your math?",
    candidates: [
      { text: "On the $1.2M we mapped last week, it pays back inside your 14 months. Want to pull that number apart with me, line by line?", eval: 0.9, rationale: "Uses their own number and invites the CFO to attack it. A figure they have tested is one they can defend.", atlasTags: ["calibrated-question"] },
      { text: "Most of our customers see payback within a year. I'll send you the full ROI study right after this call.", eval: -0.3, rationale: "An average from strangers doesn't help someone who has to defend one number to a board.", atlasTags: [] },
      { text: "Let me have our team build a custom model for your business. I can get it back to you by the end of the week.", eval: -0.5, rationale: "The meeting with the CFO in it is now. By Friday the attention is gone.", atlasTags: [] },
      { text: "What payback period would you need to see for this to be an easy yes? We can work backwards from there.", eval: -1.1, rationale: "They already told you: 14 months. Asking again sounds as if you weren't listening.", atlasTags: [] },
    ],
    bestIndex: 0,
    themeHint: "A number the CFO has already argued with is easier for them to defend than one you hand over finished.",
    transcriptId: "tracy-money-reframe",
  },

  {
    id: "p003", theme: "procurement", difficulty: 1800,
    buyerRole: "Procurement specialist, F500",
    setup: "First procurement call after business team agreed in principle. Procurement specialist has very high persuasion-knowledge.",
    buyerLine: "Our procurement guidelines flag anything above 12% premium versus the next bid. You're at 15. Either we close the delta or this goes to a re-bid process I can't accelerate.",
    candidates: [
      { text: "Before we talk about the 15%, can we put the two scopes side by side? I'm not sure both bids cover the same work.", eval: 0.6, rationale: "A premium only means something if the two bids are for the same thing.", atlasTags: ["calibrated-question"] },
      { text: "If I can match the other bid, can you sign today and keep this out of a re-bid?", eval: -0.2, rationale: "It ends the argument by giving away the whole gap. They'll remember how easy it was.", atlasTags: ["sharp-angle"] },
      { text: "Give me until tomorrow. I'll go back to my team, rework the pricing and come back with a revised package.", eval: -0.6, rationale: "You took their problem home with you and got nothing in return.", atlasTags: [] },
      { text: "Okay, I'll save us both some time. Our best and final is 8% under what you have in front of you.", eval: -1.2, rationale: "You cut your price before finding out what they were comparing it to.", atlasTags: [] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "klaff-time-reversal",
  },

  {
    id: "p004", theme: "budget", difficulty: 1500,
    buyerRole: "Founder, Series A startup",
    setup: "Cash-conscious founder, real burn-rate constraints, also genuinely interested. Twenty-eight minutes in.",
    buyerLine: "Real talk, we're burning $310K a month and can't push the round. $30K is what I have. If your product isn't a $30K product, we'll find a workaround.",
    candidates: [
      { text: "Then let's see what $30K should buy. If it doesn't fix your problem, I'll tell you by tomorrow.", eval: 0.7, rationale: "It takes the limit as real and changes the size of the work. The honest no makes the offer believable.", atlasTags: ["calibrated-question", "concrete-construal"] },
      { text: "I hear you. Let me check with my manager and see if I can come back to you with a number that works for everyone.", eval: 0.1, rationale: "Not harmful, but you left with their number and they left with nothing.", atlasTags: [] },
      { text: "If you can commit to three years, I can get year one down to $30K and we make it up later on.", eval: -0.3, rationale: "They told you they are watching the runway, and you asked them to owe more of it.", atlasTags: [] },
      { text: "With respect, if you're burning $310K a month, another twenty on something that fixes churn isn't what will sink you.", eval: -1.0, rationale: "You argued with a founder about their own bank account.", atlasTags: [] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "tracy-money-reframe",
  },

  // ─── Procurement (3 more) ──────────────────────────────────────────────
  {
    id: "p005", theme: "procurement", difficulty: 1900,
    buyerRole: "Senior procurement specialist",
    setup: "Late stage. Champion verbally committed. Procurement running 'standard process.'",
    buyerLine: "We've been burned twice in the last 18 months on year-one cancellations. Procurement now requires a 90-day evaluation period before any multi-year. That's policy, not preference.",
    candidates: [
      { text: "Fine by me. What would the 90 days have to show, and who on the business side is waiting on this?", eval: 0.8, rationale: "You accept the rule, agree what passing looks like, and find the person who feels the delay.", atlasTags: ["calibrated-question", "multi-threading"] },
      { text: "Ninety days is a long time for a tool like ours. Could we do a focused evaluation in 30 instead?", eval: -0.2, rationale: "You're haggling over a rule they called policy before asking what it is for.", atlasTags: [] },
      { text: "We're fully certified, so I can send over all of our security and compliance reports today if that helps speed things up.", eval: -0.5, rationale: "They were burned by cancellations. Security reports answer a question they didn't ask.", atlasTags: [] },
      { text: "What if the business team signs a multi-year now and we add a side letter that lets them out after 90 days?", eval: -1.0, rationale: "You asked procurement to help you get around procurement.", atlasTags: [] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "voss-two-copies",
  },

  {
    id: "p006", theme: "procurement", difficulty: 2100,
    buyerRole: "Procurement counterparty in adversarial negotiation",
    setup: "You've named your number. They've named theirs. The gap is $40K. Earlier, they told you the launch date matters most.",
    buyerLine: "We're $40K apart. Before either of us makes a move, what's your last quarter's win-loss ratio at our deal size? I want to know what the next vendor in line costs us.",
    candidates: [
      { text: "I'm not going to make up a number for you. You said the launch date matters most. Can we start there?", eval: 0.7, rationale: "It turns down the question without a lie and moves to something they already said they care about.", atlasTags: ["calibrated-question", "concrete-construal"] },
      { text: "Honestly, it's mixed at this size. We win some and lose some, and I'd have to look up the exact figure for you.", eval: 0.1, rationale: "Truthful, which counts for something. The gap is still $40K.", atlasTags: [] },
      { text: "We're both reasonable people. Why don't we split it down the middle at $20K each and get this done?", eval: 0.2, rationale: "It might close today. It also teaches them that your first number was padded.", atlasTags: [] },
      { text: "Tell you what, I'll take the whole $40K off if you can get me a signature by the end of the day.", eval: -1.1, rationale: "You gave up everything and invented a deadline to do it.", atlasTags: ["scarcity"] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "voss-accusation-audit",
  },

  {
    id: "p007", theme: "procurement", difficulty: 1700,
    buyerRole: "IT security architect, technical evaluator",
    setup: "Security review meeting. Architect finished walking through their concerns.",
    buyerLine: "SOC2's fine. FedRAMP's the issue. We're under a federal data-sharing agreement and audit's been getting more aggressive. Even a Moderate ATO would unblock us.",
    candidates: [
      { text: "We don't have FedRAMP, and I won't guess at a date you'd have to rely on. When does your next audit start?", eval: 0.6, rationale: "It tells the truth about the gap and asks for the one date that decides whether it matters.", atlasTags: ["calibrated-question", "concrete-construal"] },
      { text: "We're planning to start on Moderate next year. If we committed to that in writing, would it be enough to keep this moving?", eval: 0.3, rationale: "This can work if the plan is real. You've still promised something you don't control.", atlasTags: [] },
      { text: "To be fair, a lot of teams with federal data agreements find they don't strictly need FedRAMP for a tool like this.", eval: -0.5, rationale: "You told a security architect that they've misread their own obligations.", atlasTags: ["social-proof"] },
      { text: "Our SOC 2 controls cover almost everything in FedRAMP Moderate, so for practical purposes you're already there.", eval: -0.9, rationale: "They can check that in five minutes, and they will.", atlasTags: [] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "voss-live-label",
  },

  // ─── Stall (3) ────────────────────────────────────────────────────────
  {
    id: "p008", theme: "stall", difficulty: 1400,
    buyerRole: "VP Sales, mid-market",
    setup: "Second meeting. Proposal sent three weeks ago. Follow-ups unanswered. You finally got them back on a call.",
    buyerLine: "Yeah. I should've gotten back to you. We're still in it but I'm not the priority right now. Leadership has me on a sales-comp redesign that's eating my Q.",
    candidates: [
      { text: "Should we park this until the comp plan ships, or is there a smaller piece worth doing now?", eval: 0.6, rationale: "Both answers are easy to give, and either one tells you how much this matters.", atlasTags: ["calibrated-question", "alternative-choice"] },
      { text: "Totally understand, sounds like a lot is going on over there. I'll check back in with you next month.", eval: -0.3, rationale: "Polite, and it puts you back in the pile that went unanswered for three weeks.", atlasTags: [] },
      { text: "I've seen a lot of comp redesigns. Why don't I put together some benchmarks for you to use? No strings attached.", eval: -0.4, rationale: "A lot of free work in the hope of attention. It's also a different project.", atlasTags: ["reciprocity"] },
      { text: "I should mention that the pricing in the proposal expires on Friday, so we'd need to move this week to keep it.", eval: -0.8, rationale: "They said they have no time, and you answered with a fake clock.", atlasTags: ["scarcity"] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "tracy-think-it-over",
  },

  {
    id: "p009", theme: "stall", difficulty: 1700,
    buyerRole: "Founder, post-Series B",
    setup: "Founder said yes 30 days ago to a $200K contract. Legal review has been 'in progress' for three weeks.",
    buyerLine: "Still with legal. They bumped it for a vendor dispute that broke this week. I'll get them back on it Monday.",
    candidates: [
      { text: "Has legal actually raised something about our contract, or have they not had time to open it yet?", eval: 0.7, rationale: "Not opened and stuck are different problems, and Monday won't tell you which one you have.", atlasTags: [] },
      { text: "Would it help if our lawyer called yours directly? We can turn any redlines around the same day.", eval: 0.3, rationale: "Useful once you know there are redlines. You don't yet.", atlasTags: ["multi-threading"] },
      { text: "No problem at all, these things happen. I'll look out for something from you on Monday, then.", eval: -0.2, rationale: "Three weeks of waiting just became four.", atlasTags: [] },
      { text: "I want to be upfront that I can only hold this price until Friday, and after that it's out of my hands.", eval: -0.7, rationale: "The delay isn't theirs to fix, so the pressure lands on the person who is on your side.", atlasTags: ["scarcity"] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "cardone-snapbacks",
  },

  {
    id: "p010", theme: "stall", difficulty: 2000,
    buyerRole: "Champion VP-Eng",
    setup: "You've pushed for close for two weeks. Champion unusually quiet after a month of high engagement.",
    buyerLine: "Have to push to Q3. CTO's been pulled into the Series B prep and the spend committee is on hold until that closes. Not a no. Just a wrong-quarter.",
    candidates: [
      { text: "Then let's drop Q2. If the timing were perfect and the committee met tomorrow, is there anything you'd still be unsure of?", eval: 0.8, rationale: "Taking the date away makes it safe to say what else is wrong. A quiet champion usually knows.", atlasTags: ["calibrated-question"] },
      { text: "Okay, that makes sense given the raise. I'll get back in touch at the start of Q3 and we'll pick it up from there.", eval: -0.2, rationale: "Gracious, but you never found out why they went quiet.", atlasTags: [] },
      { text: "While you're tied up, is there anyone else on the team I could keep things warm with until the round closes?", eval: 0.3, rationale: "Reasonable, as long as they agree. You still don't know what changed.", atlasTags: ["multi-threading"] },
      { text: "If I could get fifteen minutes with the CTO this week, I think I can save the discount before it runs out.", eval: -0.9, rationale: "You pushed past your champion to the one person they just said is unavailable.", atlasTags: ["scarcity"] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "tracy-think-it-over",
  },

  // ─── Renewal (3) ──────────────────────────────────────────────────────
  {
    id: "p011", theme: "renewal", difficulty: 1500,
    buyerRole: "New VP Operations, renewal contact",
    setup: "Thirty days before renewal. Usage data shows heavy team adoption. New VP doesn't know you.",
    buyerLine: "I inherited this and three other contracts in a similar range. I'm running a baseline-vs-replace evaluation across all of them this quarter. Walk me through what your team's been getting.",
    candidates: [
      { text: "What are you scoring all four on? I'll show you where we do well and where we don't.", eval: 0.7, rationale: "It joins their evaluation instead of defending the last one. Admitting a weak spot makes the rest believable.", atlasTags: ["calibrated-question"] },
      { text: "Usage has been strong across the team. I can pull the full report and send it over to you after this call.", eval: 0.2, rationale: "Usage shows that people log in. It doesn't tell a new VP what they got for the money.", atlasTags: [] },
      { text: "Since you have four of these to get through, I'd be happy to build the comparison for all of them and save you the time.", eval: -0.3, rationale: "A vendor marking its own exam. They would have to redo it.", atlasTags: ["reciprocity"] },
      { text: "I'd be careful about replacing this one. Your team depends on it, and the last company that switched regretted it.", eval: -1.2, rationale: "A threat is a bad first impression for someone who inherited you.", atlasTags: ["loss-framing"] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "klaff-prize-frame",
  },

  {
    id: "p012", theme: "renewal", difficulty: 1900,
    buyerRole: "CFO at renewal, considering seat downgrade",
    setup: "Quarterly business review just ended. CFO questioning the seat count.",
    buyerLine: "We pay for 200, 130 are active by your dashboard. I have a board-asked-question on idle seats and I need an answer before close-of-quarter. Tell me why I shouldn't cut to 130.",
    candidates: [
      { text: "Some of those 70 may be seasonal. Can we check last year's peak before you cut, so you don't buy them back at full price?", eval: 0.7, rationale: "It gives them a fact they can check and take to the board. If the seats really are idle, you'll both find out.", atlasTags: ["calibrated-question", "concrete-construal"] },
      { text: "How about we meet in the middle? We could go to 150 seats and I'll adjust the per-seat price a little so that it works out.", eval: 0.1, rationale: "It might be where you end up. Said first, it admits the seats are idle.", atlasTags: [] },
      { text: "For a company your size, 65% active is actually pretty healthy. Most of our customers are somewhere in that range.", eval: -0.2, rationale: "The board asked about their seats, and you answered about someone else's.", atlasTags: ["social-proof"] },
      { text: "I should warn you that if you drop to 130, you'd lose the volume discount and the per-seat price goes up quite a bit.", eval: -0.6, rationale: "It may be true, but as a first answer it sounds like a penalty for asking.", atlasTags: [] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "voss-two-copies",
  },

  {
    id: "p013", theme: "renewal", difficulty: 1700,
    buyerRole: "Champion being recruited elsewhere",
    setup: "Champion has hinted they may not be at the company at renewal time. Renewal in 60 days.",
    buyerLine: "Heads up. I've got an offer I'm probably taking. Renewal's in 60 days and the new person will want to look at things from scratch. Just so you can plan.",
    candidates: [
      { text: "Congratulations. Could you introduce me before you go? I'd rather they judge this for themselves than inherit it.", eval: 0.7, rationale: "It starts the next relationship while someone who trusts you is still there, and it gives the new person a real choice.", atlasTags: ["multi-threading", "calibrated-question"] },
      { text: "That's great news for you. Is there any chance we could get the renewal signed before you leave?", eval: -0.3, rationale: "Good for you, awkward for them. The new person would inherit a contract they never chose.", atlasTags: [] },
      { text: "Congratulations! Do you know who'll be taking over this area once you've left?", eval: 0.4, rationale: "A sensible question. You still need the introduction.", atlasTags: ["multi-threading"] },
      { text: "Thanks for telling me, and congratulations. I'm sure we'll be fine with whoever comes in next.", eval: 0.0, rationale: "Kind, and nothing happens next.", atlasTags: [] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "voss-accusation-audit",
  },

  // ─── Multi-stakeholder (2) ────────────────────────────────────────────
  {
    id: "p014", theme: "multistakeholder", difficulty: 1700,
    buyerRole: "Champion VP-Eng, with quiet CFO on the call",
    setup: "Joint call with champion + CFO. Champion enthusiastic for 35 minutes. CFO has said almost nothing.",
    buyerLine: "[CFO finally speaks] Deployment risk. What's the operational profile? I've been through three vendor rollouts where the technical part went fine and the operational part broke a process owner.",
    candidates: [
      { text: "When it broke, was it the handover itself, or the weeks after, when the owner had to live with it? Those need different plans.", eval: 0.7, rationale: "It shows you know how rollouts fail and lets the CFO say which one hurt.", atlasTags: ["calibrated-question", "concrete-construal"] },
      { text: "I hear that a lot, but deployment really isn't a problem for us. The vast majority of our customers go live on schedule.", eval: -0.4, rationale: "Three vendors have already told the CFO something like that.", atlasTags: ["social-proof"] },
      { text: "That's a great question. You've been closest to the rollout plan, so do you want to take that one?", eval: -0.2, rationale: "You handed the hardest question in the room to your own champion.", atlasTags: [] },
      { text: "It depends on a lot of factors. We'd normally work through all of that with you in the implementation phase, once we've signed.", eval: -0.5, rationale: "You asked for a signature first and an answer to the risk later.", atlasTags: [] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "voss-live-label",
  },

  {
    id: "p015", theme: "multistakeholder", difficulty: 2000,
    buyerRole: "Independent board director joining the eval call",
    setup: "Board director with audit-committee experience has joined a deal call. Very high persuasion-knowledge.",
    buyerLine: "If this vendor blows up in eighteen months, what does the proxy paragraph look like? I've sat through two of those and I want to know what I'm signing up for.",
    candidates: [
      { text: "It would say you relied on one vendor with no way out. So let's write the exit terms before you sign.", eval: 0.8, rationale: "It answers the exact question, out loud, and then does something about it.", atlasTags: [] },
      { text: "We work with a lot of companies at board level, and their directors have been very comfortable with our governance.", eval: -0.5, rationale: "Other people's comfort isn't something a director can put in a filing.", atlasTags: ["social-proof"] },
      { text: "I can send you our security reports, our insurance certificates and our standard contract protections this afternoon.", eval: 0.3, rationale: "They will need these. It doesn't answer what happens if you fail.", atlasTags: [] },
      { text: "I really don't see that happening. We're well funded, we're growing and this is a very low-risk decision for you.", eval: -1.0, rationale: "They asked about the day it goes wrong, and you said it won't.", atlasTags: [] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "voss-accusation-audit",
  },

  // ─── Endgame (2) ──────────────────────────────────────────────────────
  {
    id: "p016", theme: "endgame", difficulty: 1800,
    buyerRole: "Champion who has just verbally committed",
    setup: "Champion just said yes. You have 30 seconds before they pivot to another meeting.",
    buyerLine: "Yeah, this is making sense. I'm in. What do you need from me?",
    candidates: [
      { text: "Two quick things. Who should I send the contract to, and can we book the signing call now?", eval: 0.8, rationale: "A yes is easy to lose by Friday. A name and a time on the calendar make it harder to lose.", atlasTags: ["mutual-close-plan"] },
      { text: "That's great to hear, thank you! I'll send you an email tomorrow with all of the next steps.", eval: 0.1, rationale: "Pleasant. The yes now depends on an email being opened.", atlasTags: [] },
      { text: "Fantastic. If I send the contract over in the next few minutes, could you sign it before your next meeting?", eval: -0.4, rationale: "It skips whoever else has to approve it, so the yes can come undone.", atlasTags: [] },
      { text: "You won't regret it. Let me quickly show you two more customer stories that I think you're going to love.", eval: -0.9, rationale: "They already said yes. All you can do now is give them a reason to think again.", atlasTags: [] },
    ],
    bestIndex: 0,
    themeHint: "Once someone says yes, stop selling. Use the time you have left to agree what happens next.",
    transcriptId: "cardone-yay-or-nay",
  },

  {
    id: "p017", theme: "endgame", difficulty: 2200,
    buyerRole: "Procurement, final call before signature",
    setup: "Final call. They've sent redlines. You're walking through.",
    buyerLine: "Last item. Unilateral termination at 90 days, 50% refund. That's the clause language. Standard in our vendor contracts since the [redacted competitor] incident.",
    candidates: [
      { text: "I see why you have that clause. Would paying in 90-day stages protect you just as well, with no refund to chase?", eval: 0.7, rationale: "It takes the reason seriously and offers the same protection in a form you can both live with.", atlasTags: ["calibrated-question", "concrete-construal"] },
      { text: "We couldn't do that. The best we can offer is a 30-day termination window with no refund.", eval: -0.3, rationale: "A counter with no word about what happened to them. They'll hear that you weren't listening.", atlasTags: [] },
      { text: "What would you need to see from us in the first 90 days to feel comfortable without that clause?", eval: 0.4, rationale: "A good question, a little late. On the final call they want an answer.", atlasTags: ["calibrated-question"] },
      { text: "If that clause has to stay in, then I'm not sure this is the right fit and we may need to walk away.", eval: -0.5, rationale: "Only say this if you'd really go. On the last item, they'll guess that you won't.", atlasTags: ["takeaway"] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "cardone-trial-close",
  },

  // ─── Cold open (3) ────────────────────────────────────────────────────
  {
    id: "p018", theme: "cold-open", difficulty: 1300,
    buyerRole: "VP at a target account who just answered the cold call",
    setup: "Cold call to a senior VP who actually picked up. You have eight seconds before they say 'not interested.'",
    buyerLine: "Hello?",
    candidates: [
      { text: "This is a cold call, so you can hang up. Or give me thirty seconds and then decide.", eval: 0.7, rationale: "It says what it is and lets them choose. The way out is real, which is why some people stay.", atlasTags: ["accusation-audit"] },
      { text: "Hi there! How are you doing today? I hope I'm not catching you at a bad time.", eval: -0.6, rationale: "They know what this is by the second sentence, and you've offered them the way out.", atlasTags: [] },
      { text: "Hi, I saw your post on LinkedIn last week about hiring and I really enjoyed what you had to say about it.", eval: 0.1, rationale: "It shows you looked them up. They still don't know why you're calling.", atlasTags: ["liking"] },
      { text: "Hi, quick question for you. Are you the person who looks after sales software over there?", eval: -0.4, rationale: "No is the easiest answer, and it ends the call.", atlasTags: [] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "klaff-time-reversal",
  },

  {
    id: "p019", theme: "cold-open", difficulty: 1700,
    buyerRole: "Senior procurement lead, intro email reply",
    setup: "You sent a referral-led cold email. They replied with a two-word question.",
    buyerLine: "What do you do? Need under thirty seconds.",
    candidates: [
      { text: "We find duplicate supplier invoices before you pay them. If that's not a problem you have, ignore me.", eval: 0.7, rationale: "One plain job, well under thirty seconds, and permission to say no.", atlasTags: ["concrete-construal"] },
      { text: "We're a leading spend management platform trusted by hundreds of enterprises to transform the way they work.", eval: -0.5, rationale: "It could be any company. They asked what you do, and they still don't know.", atlasTags: ["social-proof", "authority"] },
      { text: "Great question! I've attached a one-pager that explains everything we do. Happy to walk you through it whenever suits.", eval: -0.3, rationale: "They asked for thirty seconds and got a document.", atlasTags: [] },
      { text: "Your colleague suggested I reach out to you. They thought it would be worth the two of us having a conversation.", eval: 0.0, rationale: "The referral got you the reply. It doesn't answer the question.", atlasTags: ["liking"] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "belfort-aerotyne",
  },

  {
    id: "p020", theme: "cold-open", difficulty: 1500,
    buyerRole: "Founder, intro Zoom — first 60 seconds",
    setup: "First Zoom. Founder opens before you can.",
    buyerLine: "Okay. Pitch me. I've got 18 minutes.",
    candidates: [
      { text: "I'd rather not guess. What made you take this call today? If it turns out I can't help, I'll say so and you'll get your time back.", eval: 0.6, rationale: "It finds out what matters before using up the time, and it promises to stop if there's no fit.", atlasTags: ["calibrated-question", "concrete-construal"] },
      { text: "Thanks so much for having me! We help founders like you grow faster. Let me share my screen and take you through the deck.", eval: -0.8, rationale: "Eighteen minutes of a deck that would be the same for anyone.", atlasTags: [] },
      { text: "Sure. I'll take two minutes to tell you what we do and who it's for, and then you can tell me if it's relevant.", eval: 0.4, rationale: "Short, and it does what they asked. You're still guessing at what they need.", atlasTags: [] },
      { text: "Before I start, on a scale of one to ten, how ready would you say you are to solve this problem today?", eval: -0.4, rationale: "They don't know what the problem is yet, and it sounds like a script.", atlasTags: ["trial-close"] },
    ],
    bestIndex: 0, themeHint: undefined,
    transcriptId: "klaff-time-reversal",
  },
];

export function getPuzzle(id: string) {
  return PUZZLES.find((p) => p.id === id);
}

export function puzzlesByTheme(theme: string) {
  return PUZZLES.filter((p) => p.theme === theme);
}

// Deterministic daily puzzle pick.
export function dailyPuzzleId(date: Date = new Date()): string {
  const key = date.toISOString().slice(0, 10);
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) & 0xffffffff;
  }
  const idx = Math.abs(hash) % PUZZLES.length;
  return PUZZLES[idx].id;
}
