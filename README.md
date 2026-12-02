# AITRACEROOT V3

[Open the terminal](https://aitraceroot.pro/v3/) · [AI Chat](https://aitraceroot.pro/v3/chat) · [Connect your AI client](https://agent.aitraceroot.pro/)

The terminal brings market charts, strategy backtests and a research assistant into one workspace. The product entry is now `/v3/`. Existing public terminal bookmarks open the corresponding V3 page, including the selected strategy view.

## Run the public preview

With a current Node.js LTS release and npm installed, run the following from the repository root.

```sh
npm ci
npm run build
npm run preview
```

Visit [the local V3 preview](http://127.0.0.1:4173/v3/). Filter the strategy directory, select a free study and open its corresponding hosted chart. The legacy terminal is also available at `/v2/`.

## Try the strategy directory

Open [the standalone preview](webroot/v3/index.html) in a browser, or serve `webroot` locally and open `/v3/`. The directory describes all eight studies. The preview opens as a guest, with A/B/C available in the backtest selector.

| Wallet access in the hosted terminal | Selectable studies | Backtest menu |
| --- | ---: | --- |
| Guest or signed-in wallet without a qualifying entitlement | 3 | A · Range breakout, B · Trend following, C · Band re-entry |
| Active subscription (purchased or gifted), highest-tier NFT membership, or active allowlist entry | 8 | A/B/C and all five in-house studies |

The hosted terminal checks the signed-in wallet before showing member options and again before serving a member chart, including when opened by a direct link. Signing out or switching to an ineligible wallet clears the member chart. Once a subscription or allowlist entry expires, the wallet needs another qualifying entitlement to retain access.

## Research and account access

Ask “Are there only three strategies?” to learn about all eight library entries. Ask “Which ones require membership?” to see the access rules. For a market signal, include the instrument and time interval. When the assistant cannot verify a market observation, it asks for the asset and metric.

Account Center offers monthly (14.9 USDT), quarterly (39.9 USDT) and annual (149 USDT) terms. Each includes five member studies, access to future member studies as they arrive and 3,000 credits per subscription month. Unused monthly credits expire. Members can view the studies and run at least 30 daily chat analyses without spending monthly credits.

In the hosted terminal, choose a term, verify the paying wallet and confirm the one-time USDT payment on the network shown at checkout. With multiple wallet extensions installed, choose one by name. Sign-in and checkout use the same wallet. When the browser reports a pending request, open that extension to finish or dismiss it. Membership activates after network confirmation. Renewals extend the current term. You can close the browser while a payment is being confirmed.

For a compatible remote research client, use **Copy setup** on the agent page and paste the connection settings into the client's private connector configuration. Its access token belongs in that client.

The standalone preview illustrates navigation and labels. Live market data, account checks, signal generation and backtest results run in the hosted terminal.
