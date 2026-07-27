# starknet-example

> **⚠️ Data source discontinued.** The SQD Network gateway and Portal dataset for
> Starknet have been retired — `https://v2.archive.subsquid.io/network/starknet-mainnet`
> and `https://portal.sqd.dev/datasets/starknet-mainnet` both return 404. As a result
> **this template can no longer sync from SQD infrastructure.** It is kept for
> reference and still builds, but it will not ingest data without an alternative
> source. See the deprecation announcement:
> https://docs.sqd.dev/announcements/gateway-deprecations-may-2026

This project shows how one can index USDC transfers on Starknet using Subsquid SDK.

## About SDK

Subsquid SDK is a TypeScript ETL toolkit for blockchain data, that currently supports

* Ethereum and everything Ethereum-like
* [Substrate](https://substrate.io)-based chains
* Solana
* Tron
* Fuel
* Starknet

Subsquid SDK stands apart from the competition by

* Being a toolkit (rather than an indexing app like TheGraph or Ponder)
* Fast binary data codecs and type-safe access to decoded data  
* Native support for sourcing the data from Subsquid Network.

The latter is a key point, as Subsquid Network is a decentralized data lake and query engine, 
that allows to granularly select and stream subset of block data to lightweight clients 
while providing game changing performance over traditional RPC API.

## Getting started

### Prerequisites

* Node.js (version 20.x and above)
* Docker

### Run indexer

```bash
# Install dependencies
npm i

# Compile the project
npx tsc

# Launch Postgres database to store the data
docker compose up -d

# Apply database migrations to create the target schema
npx squid-typeorm-migration apply

# Run indexer
node -r dotenv/config lib/main.js

# Checkout indexed transfers
docker exec "$(basename "$(pwd)")-db-1" psql -U postgres \
  -c 'SELECT id, block, "from", "to", value FROM transfer ORDER BY id LIMIT 10'
```

For further details, please consult heavily commented [main.ts](./src/main.ts). 

For even more details, see [Starknet Indexing Docs](https://docs.sqd.dev/en/sdk/squid-sdk/starknet/quickstart).