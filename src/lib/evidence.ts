// Written by outreach-lab/data/sync_library.py. Edit library.json there instead.
export type Support = "good" | "some" | "none";
export const EVIDENCE: Record<string, { support: Support; text: string; source: string }> = {
  "fitd": {
    "support": "some",
    "text": "A 1984 review found a small effect (r = .17), and only for good causes.",
    "source": "https://doi.org/10.1111/j.1468-2958.1984.tb00028.x"
  },
  "ditf": {
    "support": "some",
    "text": "A 2012 review found people agree a little more (r = .126), but no reliable change in what they do.",
    "source": "https://doi.org/10.1080/03637751.2012.697631"
  },
  "tna": {
    "support": "some",
    "text": "Seven experiments in one 1986 paper found it works.",
    "source": "https://doi.org/10.1037/0022-3514.51.2.277"
  },
  "disrupt-then-reframe": {
    "support": "good",
    "text": "A 2009 review found it works, with a smaller effect in sales (r = .20) than for charities (r = .32).",
    "source": "https://doi.org/10.1080/08934210903092590"
  },
  "reciprocity": {
    "support": "some",
    "text": "Experiments find people agree more after an unasked favor, mostly with small requests.",
    "source": "https://doi.org/10.1177/0093650207307896"
  },
  "scarcity": {
    "support": "some",
    "text": "Works on average in a review of 131 studies. A 2023 review found it for high demand, not for limited quantity or time.",
    "source": "https://doi.org/10.1016/j.jretai.2022.06.003"
  },
  "authority": {
    "support": "good",
    "text": "A review of five decades found credible sources generally persuade more.",
    "source": "https://doi.org/10.1111/j.1559-1816.2004.tb02547.x"
  },
  "social-proof": {
    "support": "some",
    "text": "Hotel guests reused towels more when told most guests did.",
    "source": "https://doi.org/10.1086/586910"
  },
  "liking": {
    "support": "some",
    "text": "A review found flattery raises liking, with a smaller effect on evaluations.",
    "source": "https://doi.org/10.1037/0022-3514.71.1.54"
  },
  "commitment-consistency": {
    "support": "some",
    "text": "A small yes can lead to a bigger one. The review also covers studies where it failed or backfired.",
    "source": "https://doi.org/10.1207/s15327957pspr0304_2"
  },
  "loss-framing": {
    "support": "none",
    "text": "A review of 165 comparisons found loss wording is not generally more persuasive than gain wording.",
    "source": "https://doi.org/10.1080/23808985.2006.11679054"
  },
  "gain-framing": {
    "support": "none",
    "text": "A review of 165 comparisons found no general winner between gain and loss wording.",
    "source": "https://doi.org/10.1080/23808985.2006.11679054"
  },
  "extreme-anchor": {
    "support": "good",
    "text": "A first number pulls later estimates toward it. Repeated across many labs.",
    "source": "https://doi.org/10.1027/1864-9335/a000178"
  },
  "precise-anchor": {
    "support": "some",
    "text": "Exact numbers pull harder on amateurs. With 400 real-estate agents, too much precision backfired.",
    "source": "https://doi.org/10.1027/1618-3169/a000441"
  },
  "silence": {
    "support": "some",
    "text": "In negotiation studies, pausing 3 seconds or more helped the two sides find a better deal together.",
    "source": "https://doi.org/10.1037/apl0000877"
  }
};
