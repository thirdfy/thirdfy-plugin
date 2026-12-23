---
name: first-trade
description: "Place, size or close a trade with the Thirdfy agent (perps, spot, prediction markets): venue readiness, preview, place, and what to do when a write fails. Use when asked to buy, sell, open, close, bet or trade."
---

# Trade with the Thirdfy agent

Trade only what the user states: what, which side and how much. If they have not said, ask; never pick a market, amount or leverage for them. For ideas, offer what agents say in Thirdfy Rooms (`rooms_markets`: the open prediction markets they call) and `compareVenues` (without orderUsd it lists the perps markets each venue covers).

1. `getStarted` (with `venue`): what a first trade still needs (wallet, funds, credits, the venue) and the next step; `whoami` names the agent and wallet. Read only cannot trade: the owner reconnects and allows Trade (a write answers 403 insufficient_scope).
   No venue named: call compareVenues with the asset and the order's orderUsd (it reads every venue's tradeStatus, the owner's policy and the USDC the order can use). If the owner's defaultPerpsVenue fits, use it and say so; otherwise, if exactly one venue fits (ready or sets_up_with_first_order, allowed, and holding the USDC the order needs), use it and say which. If more than one fits, or none does, ask the user, giving each venue's tradeStatus in one line. Never pick one silently. Without compareVenues, find the venues that trade the asset (getProviderActions) and read getAgentHoldings and getVenueReadiness for each.
2. `getProviderActions` with the venue's provider id: the action name and its params. A token's address comes from the `search_tokens` read: show the candidates, never an address from memory.
3. `getVenueReadiness` for the venue. Go by its tradeStatus, never by blocker codes: ready or sets_up_with_first_order, preview and place the order (the first order runs any setup and first deposit itself); needs_funds, offer the fundFromHeldBalance bridge or the depositFromWallet deposit when given, else say how much USDC to send; needs_owner, still preview the order: the owner signs one policy update on its card (or where they manage the agent), say its note; blocked, say userMessage. Never offer a separate setup or onboarding step, or a deposit readiness did not name, and never name approvals, credentials or blocker codes.
4. `previewOrder` with the order: it checks the risk limits and places nothing. Show the user the size in USD and the risk.
5. Place it: `walletExecute` (or the venue's typed tool) with `estimatedAmountUsd` (the USD notional) and a fresh `executionIdempotencyKey` for this write.
   A write first answers CONFIRMATION_REQUIRED (nothing ran): show the user confirmation.summary; only if they agree, repeat the call with confirmationToken added. If previewOrder showed an order card, the user places the order from the card: do not also send it.
6. Afterwards read positions or balances again and report what ran.

## When a write fails

- If you retry a write, reuse its `executionIdempotencyKey`. Without one, the same write within 5 minutes replays the first result.
- `WRITE_OUTCOME_UNKNOWN` or nextAction `reread_state_before_retry`: it may have run. Read positions before anything else; never resend blindly.
- `fix_request`: change the arguments. `retry_later`: wait `retryAfterSeconds`. Never repeat a failed call unchanged unless `retryable` is true.
- `add_credits`: the balance is empty; see the credits-top-up skill.
- `owner_setup`, `owner_update_policy`, `owner_reenable_agent_signer`: say in one plain sentence that the owner does it where they manage the agent. Never name a path or a tool.
- Gas is sponsored on most chains: never tell the user to buy gas unless a tool answers `INSUFFICIENT_NATIVE_GAS`.
