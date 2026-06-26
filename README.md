# ◈ wallet-check

> Ethereum wallet inspector — live on-chain data, zero setup.

Paste any Ethereum wallet address and instantly get its ETH balance, transaction count, network, and block info. Runs as a CLI tool or a web UI hosted on GitHub Pages.

---

## Live Demo

**[→ Open Web UI](https://AndreOmniBarry.github.io/wallet-check)**

```bash
# Or run it in your terminal
node cli.js 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
```

---

## What It Returns

```
────────────────────────────────────────────────────────
  ◈  WALLET INSPECTOR  wallet-check by OmniBarry
────────────────────────────────────────────────────────
  Address      0xd8dA...6045
  Full         0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
  Network      Mainnet
────────────────────────────────────────────────────────
  ETH Balance  1054.320000 ETH  ≈ $3,373,824.00
  Transactions 1,203
  Latest Block 20,145,882
  Status       ● Active
────────────────────────────────────────────────────────
  Explorer     https://etherscan.io/address/0xd8dA...6045
────────────────────────────────────────────────────────
```

---

## Setup

### 1. Get a Free Alchemy API Key

Sign up at [alchemy.com](https://www.alchemy.com) — it's free. Create an app on Ethereum Mainnet and copy your API key.

### 2. CLI Usage

```bash
# Clone the repo
git clone https://github.com/AndreOmniBarry/wallet-check.git
cd wallet-check

# Set your API key
export ALCHEMY_API_KEY=your_key_here

# Inspect any wallet
node cli.js 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045

# Inspect on Sepolia testnet
node cli.js 0xYourAddress --network sepolia
```

### 3. Web UI Usage

Open `index.html` in your browser, add your Alchemy API key at the top of the `<script>` tag, and paste any address.

Or host it on **GitHub Pages** for a live public demo (no backend needed).

---

## Tech Stack

| Layer | Tool |
|---|---|
| Blockchain Data | [Alchemy API](https://www.alchemy.com) |
| RPC Protocol | Ethereum JSON-RPC (`eth_getBalance`, `eth_getTransactionCount`, `eth_blockNumber`) |
| CLI | Node.js — zero dependencies |
| Web UI | Vanilla HTML, CSS, JS — zero frameworks |
| Hosting | GitHub Pages |

---

## Features

- **Live balance** in ETH with USD estimate
- **Transaction count** (outbound nonce)
- **Network selector** — Mainnet or Sepolia testnet
- **Etherscan deep link** for full transaction history
- **Address copy** to clipboard
- **Quick-load** known wallets (Vitalik, Binance, etc.) for instant demo
- **Input validation** with clear error messages
- **Zero npm dependencies** for the CLI

---

## Why This Exists

Most wallet tools either require a full dApp setup or live behind a paywall. This is the minimal, developer-friendly version — clone it, run it, understand exactly how blockchain data is read.

---

## Roadmap

- [ ] Token balances (ERC-20)
- [ ] NFT holdings count
- [ ] Recent transaction history
- [ ] ENS name resolution (`vitalik.eth` → address)
- [ ] Multi-wallet batch comparison
- [ ] Export report as PDF

---

## Author

Built by **Courage Andre Aganmwonyi-Barry** · [GitHub](https://github.com/AndreOmniBarry) · [LinkedIn](https://linkedin.com/in/courage-aganwonyi-barry)

---

## License

MIT
