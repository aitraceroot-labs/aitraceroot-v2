# AITRACEROOT V3

A research workspace for following crypto markets and US equities. Start with a price move, check what changed around it, and ask AITRA a follow-up in the same conversation.

<p align="center">
  <a href="https://aitraceroot.pro/v2/"><strong>Open the terminal</strong></a> &nbsp;·&nbsp;
  <a href="https://aitraceroot.com/">Website</a>
</p>

[![AITRA data planet above the starter questions in the research terminal](docs/v3/chat-start.png)](https://aitraceroot.pro/v2/)

*The data planet displays historical observations with their instrument, value and timestamp.*

## What you can explore

| Workspace | A question to start with |
| --- | --- |
| **Markets** | How did price and volume change over the same period? |
| **Derivatives** | Did open interest rise as the price moved, or did it fall? |
| **Strategy Center** | Where did a signal appear on the chart, and on which timeframe? |
| **On-Chain Radar** | Which liquidity pools or trading pairs belong to this token contract? |
| **Smart Money** | Which tracked wallets were active during the move? |
| **Risk Alert** | What do the contract checks and holder distribution tell me about this token? |
| **AITRA Agent** | Which recent headlines mention this asset, and when were they published? |

## Inside AI Chat

Start with an instrument and a question. For crypto futures, include the contract and the period you want to compare. For a US stock, give the ticker and say whether you want the latest quote or the last completed session.

AITRA keeps the conversation together. Below, it answers a question about its coverage. The next question is already in the composer and narrows the investigation to BTC positioning over the last 24 hours.

![The data planet above an AITRA conversation, with a BTC follow-up ready to send](docs/v3/chat-reply.png)

## How to read the three strategy signals

Select an instrument and candle interval in Strategy Center. The three strategies look for different events at the close of a candle.

| Strategy | What to look for |
| --- | --- |
| **A · RangePulse** | A close above the recent range high or below its low. It helps locate the candle where price broke out of the range. |
| **B · TrendVector** | A change in trend direction after price crosses a volatility-adjusted threshold. The prevailing trend can persist through a small pullback. |
| **C · BandReturn** | A close back inside a volatility band after an earlier close outside it. It highlights a possible reversal after an unusually large move. |

A 15-minute breakout can occur during a daily downtrend. When comparing signals, keep the symbol, interval and candle close beside each result. A marker on yesterday’s chart describes yesterday’s close.

## A research session

**“BTC moved overnight. Did open interest move with it?”**

1. **Locate the move.** Open the BTC chart, select an hourly interval and note the UTC start and end of the move. Check whether volume picked up on the same candles.
2. **Check positioning.** Compare price and open interest for the same perpetual contract over that window. An increase in open interest means more contracts were open. It does not tell you whether buyers or sellers initiated them.
3. **Put the news in order.** Ask AITRA which BTC headlines appeared during that window. Compare publication times with the first large candle. A headline published hours later may help explain the reaction that followed.

## Wallet membership and research access

Open **Account Center** to see your membership and your remaining Assistant research allowance. Connect your wallet and sign the sign-in message. AITRA checks the eligible NFT collections on chain, lists the badges the wallet holds and applies the highest eligible tier. Signing in requires no transaction or token approval.

The staging Account Center also includes an email sign-in option awaiting activation. Wallet signatures continue to determine eligibility for NFT benefits. Watchlists and conversation history in staging belong to the verified test wallet.

| Membership NFT | Daily Assistant research allowance |
| --- | ---: |
| Pioneer | 30 |
| Advocate | 100 |
| Builder | Unlimited |

Use **Refresh access** after receiving or transferring a badge. The usage panel shows completed research requests and the daily reset time in UTC. **AI Preferences** lets a verified wallet save its assistant name, tone, answer depth and language.

![Account Center showing wallet membership, access and the daily research allowance for a guest](docs/v3/account-overview.png)

## Questions to try

- **US equities** — “What is the latest available NVDA quote? Include the currency, timestamp and trading session if available.”
- **Strategy signals** — “Where did RangePulse last trigger on the BTC hourly chart? What did TrendVector show at that close?”
- **Crypto news** — “Which Ethereum headlines matched my search in the last 24 hours? Show the publication time for each result.”
