// ETH Tomorrow: Sharpest Price Call Wins — entry program.
// Writes the forecast text to /output/entry.txt (or $ENTRY_OUTPUT when set).
// The price call is a constant baked in at build time from the live ETH price
// checked on 6 Dec 2026 ~07:10 WIB (CoinGlass/Binance: ~$1,317–1,336, after a
// two-day liquidation cascade from $1,614 to a $1,243 low). No network access.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ENTRY = `Call: ETH closes 7 Dec 2026 at $1,375.

Thesis: the Dec 4-5 liquidation cascade ($1,614 to a $1,243 low, ~$45B daily volume, $70M spot-ETF outflows on Dec 4) flushed leveraged longs. With daily RSI at 16 and price below the lower Bollinger band ($1,434), the marginal seller is exhausted; dip buyers and short-covering defend the $1,243 low, and dealer hedging flips to buying above the $1,294 pivot, carrying price back to the $1,370 resistance cluster (30-min R1).

Invalidation: a daily close below $1,243, the Dec 5 low — that breaks the flush base and this thesis is wrong.`;

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(resolve(outPath)), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
