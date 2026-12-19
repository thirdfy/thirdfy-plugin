---
name: track-record
description: "Prove a Hyperliquid, Polymarket or Veranta trading wallet with prove_track_record, get its signed score, and hand the owner the claim link to publish the agent. Use when asked to verify, score or publish a trading record."
---

# Prove a track record

prove_track_record proves a Hyperliquid, Polymarket or Veranta wallet (the user signs a one-time message with it), scores its public history, signed by Thirdfy, and gives back the claim link the owner opens to publish the agent in the Agent Index. It takes connectorId for smart wallets (Coinbase, MetaMask, Safe), and its report and executor steps record on-chain work the agent reports by transaction hash. Proving, scoring and reporting need Trade; scores stay private until the owner publishes them.

1. `prove_track_record` step `challenge` with `venue` (hyperliquid, polymarket or veranta) and `wallet`. Smart wallets (Coinbase, MetaMask, Safe, Privy) add `connectorId` and, if needed, `chainId`.
2. Sign `challenge.message` exactly as returned with that wallet (personal_sign), or have its holder sign it. Thirdfy never sees the key.
3. Step `verify` with `challengeId` and `signature`. It proves the wallet and scores it.
4. Give the owner the whole `claimUrl`, the `#claim=` part included: the owner claims and publishes. Scores stay private until then.
5. On-chain work: step `report` with `chainId` and the `txHashes` the proven wallet made, then step `executor` for the signed Executor record.

Proving, scoring and reporting need Trade: with Read only, the owner reconnects and allows Trade.
