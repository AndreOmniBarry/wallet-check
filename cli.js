#!/usr/bin/env node

/**
 * wallet-check CLI
 * Usage: node cli.js <wallet-address> [--network mainnet|sepolia]
 */

const https = require("https");

const ALCHEMY_API_KEY = process.env.ALCHEMY_API_KEY || "demo";

const NETWORKS = {
  mainnet: `https://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}`,
  sepolia: `https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}`,
};

const COLORS = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  magenta: "\x1b[35m",
  blue: "\x1b[34m",
  white: "\x1b[37m",
};

function c(color, text) {
  return `${COLORS[color]}${text}${COLORS.reset}`;
}

function rpc(url, method, params) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ jsonrpc: "2.0", id: 1, method, params });
    const options = {
      method: "POST",
      headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) },
    };
    const req = https.request(url, options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try {
          const json = JSON.parse(data);
          if (json.error) reject(new Error(json.error.message));
          else resolve(json.result);
        } catch (e) {
          reject(e);
        }
      });
    });
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

function hexToEth(hex) {
  const wei = BigInt(hex);
  const eth = Number(wei) / 1e18;
  return eth.toFixed(6);
}

function formatAddress(addr) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

function parseArgs() {
  const args = process.argv.slice(2);
  if (!args.length) {
    console.log(`\n${c("cyan", "Usage:")} node cli.js <wallet-address> [--network mainnet|sepolia]\n`);
    console.log(`${c("dim", "Example:")} node cli.js 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045`);
    console.log(`${c("dim", "Example:")} node cli.js 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045 --network sepolia\n`);
    process.exit(0);
  }
  const address = args[0];
  const netFlag = args.indexOf("--network");
  const network = netFlag !== -1 ? args[netFlag + 1] : "mainnet";
  if (!NETWORKS[network]) {
    console.error(c("red", `Unknown network "${network}". Use mainnet or sepolia.`));
    process.exit(1);
  }
  if (!/^0x[0-9a-fA-F]{40}$/.test(address)) {
    console.error(c("red", `Invalid Ethereum address: ${address}`));
    process.exit(1);
  }
  return { address, network };
}

function spinner(msg) {
  const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
  let i = 0;
  const interval = setInterval(() => {
    process.stdout.write(`\r${c("cyan", frames[i % frames.length])} ${msg}`);
    i++;
  }, 80);
  return () => {
    clearInterval(interval);
    process.stdout.write("\r" + " ".repeat(msg.length + 4) + "\r");
  };
}

async function inspect(address, network) {
  const url = NETWORKS[network];
  const stop = spinner("Fetching wallet data from blockchain...");

  try {
    const [balanceHex, txCountHex, blockHex] = await Promise.all([
      rpc(url, "eth_getBalance", [address, "latest"]),
      rpc(url, "eth_getTransactionCount", [address, "latest"]),
      rpc(url, "eth_blockNumber", []),
    ]);

    stop();

    const balance = hexToEth(balanceHex);
    const txCount = parseInt(txCountHex, 16);
    const latestBlock = parseInt(blockHex, 16);
    const isActive = txCount > 0;

    const LINE = c("dim", "─".repeat(52));
    const ETH_USD_ESTIMATE = (parseFloat(balance) * 3200).toLocaleString("en-US", { style: "currency", currency: "USD" });

    console.log(`\n${LINE}`);
    console.log(`  ${c("bold", c("cyan", "◈  WALLET INSPECTOR"))}  ${c("dim", "wallet-check by OmniBarry")}`);
    console.log(`${LINE}`);
    console.log(`  ${c("dim", "Address")}      ${c("white", formatAddress(address))}`);
    console.log(`  ${c("dim", "Full")}         ${c("dim", address)}`);
    console.log(`  ${c("dim", "Network")}      ${c("green", network.charAt(0).toUpperCase() + network.slice(1))}`);
    console.log(`${LINE}`);
    console.log(`  ${c("dim", "ETH Balance")}  ${c("bold", c("yellow", balance + " ETH"))}  ${c("dim", "≈ " + ETH_USD_ESTIMATE)}`);
    console.log(`  ${c("dim", "Transactions")} ${c("bold", txCount.toLocaleString())}`);
    console.log(`  ${c("dim", "Latest Block")} ${c("white", latestBlock.toLocaleString())}`);
    console.log(`  ${c("dim", "Status")}       ${isActive ? c("green", "● Active") : c("yellow", "○ No outbound activity")}`);
    console.log(`${LINE}`);
    console.log(`  ${c("dim", "Explorer")}     ${c("blue", `https://${network === "mainnet" ? "" : network + "."}etherscan.io/address/${address}`)}`);
    console.log(`${LINE}\n`);
  } catch (err) {
    stop();
    if (err.message.includes("Must be authenticated")) {
      console.error(c("red", "\n  ✖ Invalid or missing Alchemy API key."));
      console.log(c("dim", "  Set your key: export ALCHEMY_API_KEY=your_key_here\n"));
    } else {
      console.error(c("red", `\n  ✖ Error: ${err.message}\n`));
    }
    process.exit(1);
  }
}

const { address, network } = parseArgs();
inspect(address, network);
