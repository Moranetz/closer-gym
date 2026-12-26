# Closer Gym

Chess.com, but for sales conversations. You practice on puzzles, then play full conversations against buyers who push back.

A puzzle drops you into one moment of a sales call. The buyer has just said something hard, and you have 30 seconds to pick a reply. There are 20 of them, with a new one featured each day, and they run without an account or an API key.

Full games need your own Anthropic key. You type whatever you like to one of 15 buyers, from a skeptical CFO to a union negotiator, and Claude answers in character. A bar on the side moves as the conversation turns. Each buyer gives you one reason and decides on another. The review starts with the reason that mattered and whether you found it, then goes through your moves. My estimate is about $0.50 a game.

You can also read five annotated sales conversations, written in the style of well-known sellers and negotiators. Those are invented, not real transcripts.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For full games, copy `.env.example` to `.env.local` and add your key.

## What to know before trusting it

An AI buyer isn't a real one. Nobody has measured how often the app spots a technique correctly, and I set the scoring weights by hand. The rating tells you how you're doing in this game, not on real calls. Uploading your own calls has a page but doesn't work yet.

Your sessions stay in your browser. In full games, the conversation is also sent to Anthropic.

The scoring is in [src/lib/eval.ts](src/lib/eval.ts), the puzzles are in [src/lib/puzzle-library.ts](src/lib/puzzle-library.ts) and the buyers are in [src/lib/personas.ts](src/lib/personas.ts).

MIT license.
