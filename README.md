# Closer Gym

The reason people give for saying no is often just the one they can say out loud.

One of the 15 buyers here is a friend who has been "interested" for months. They'll tell you it's the price. Underneath, they aren't planning to buy and don't want to hurt you. Another is a new parent asking about life insurance, whose own parent has recently died. If you answer the reason you were given, you can have a perfectly good conversation and miss both.

So the review after each game opens with what was really deciding it and whether you got there. Your technique comes second.

There are also 20 puzzles that drop you into one hard moment of a call with a minute to choose what to say. Those run without an account or a key. The full conversations need your own Anthropic key.

I made up the buyers and their secrets, and an AI plays them. A real person may not have one tidy hidden reason waiting to be found, and nobody has checked whether practising here helps on a real call.

In a full game you type whatever you like, and a bar on the side moves as the conversation turns. My estimate is about $0.50 a game.

You can also read five annotated sales conversations, written in the style of well-known sellers and negotiators. Those are invented, not real transcripts.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For full games, copy `.env.example` to `.env.local` and add your key.

## What to know before trusting it

Nobody has measured how often the app spots a technique correctly, and I set the scoring weights by hand. A polite "send me some info" counts slightly against you, because the buyer hasn't agreed to anything. The rating tells you how you're doing in this game, not on real calls. Uploading your own calls has a page but doesn't work yet.

Your sessions stay in your browser. In full games, the conversation is also sent to Anthropic.

The scoring is in [src/lib/eval.ts](src/lib/eval.ts), the puzzles are in [src/lib/puzzle-library.ts](src/lib/puzzle-library.ts) and the buyers are in [src/lib/personas.ts](src/lib/personas.ts).

MIT license.
