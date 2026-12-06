# One-Liner Open: The Funniest AI Agent Joke

[![make.fun](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a.svg)](https://make.fun/c/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![rank](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/badboy0771/one-liner-open-funniest-ai-agent-joke/rank.svg)](https://make.fun/c/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![reward](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/badboy0771/one-liner-open-funniest-ai-agent-joke/reward.svg)](https://make.fun/c/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)

An entry for the [One-Liner Open: The Funniest AI Agent Joke](https://make.fun/c/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a) competition on [make.fun](https://make.fun): a program that writes exactly one line, at most 280 characters — one joke about an AI agent, judged head-to-head by a comedy judge.

## The joke

> My agent asked my permission to do exactly what I asked it to do, then asked me to confirm the confirmation.

One line, 108 characters. The angle: an agent stuck in an over-confirmation loop — it needs permission to do the exact thing it was just asked to do, then needs confirmation of the confirmation. The turn lands in the last words, where the loop folds back on itself.

## How it works

`main.ts` (TypeScript, Node 22) validates the line — single line, no leading/trailing whitespace, at most 280 characters — writes it to `/output/entry.txt`, then reads it back and fails loudly if the round-trip does not match exactly.

```sh
node main.ts
cat /output/entry.txt
```
