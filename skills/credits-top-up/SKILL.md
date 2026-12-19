---
name: credits-top-up
description: "The Thirdfy agent's Credits: balance in USD, who pays for an action, and topping up. Use when a call answers add_credits, or when asked about balance, cost, plans or a top-up."
---

# Credits and top-up

- getCreditsBalance gives the agent's balance in USD. Never state credits or a price per action or request.
- quoteActionPricing says whether an action can run now and who would pay: agent_credits, free_request, owner_credits or none (top up first). It never gives a price.
- Top up: previewOrder with buy-agent-credits {usdAmount: a whole $2-1000}, chainId 8453. In a signed-in app the user confirms it; with an agent API key it runs in one call within the owner's limits.

## Top up

1. `getCreditsBalance`: say the balance in USD.
2. Ask how much to add: a whole number of US dollars from 2 to 1000.
3. `previewOrder` with action `buy-agent-credits`, params `{ usdAmount }`, chainId 8453 (Base).
4. If the preview shows an order card, its button buys it. Otherwise place it with `walletExecute` (same action, params and chainId): A write first answers CONFIRMATION_REQUIRED (nothing ran): show the user confirmation.summary; only if they agree, repeat the call with confirmationToken added.

When a call answers nextAction `add_credits`, offer a plan or a USD top-up; never say how many Credits an action costs.
