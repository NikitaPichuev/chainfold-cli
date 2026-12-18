# Chainfold CLI

Look up an EVM chain by its decimal ID, JSON-RPC hex ID, CAIP-2 identifier or slug. The result is one JSON record with network type, gas token, endpoint, explorer and a source link. No packages, wallet or API key.

[Network index](https://chainfold-index.vercel.app/) | [Field guide](https://chainfold-index.vercel.app/data/) | [JSON](https://chainfold-index.vercel.app/networks.json) | [CSV](https://chainfold-index.vercel.app/networks.csv)

## Try it with Node.js 22+

```sh
node chainfold.mjs 0x2105
node chainfold.mjs eip155:84532
node chainfold.mjs doma
```

For example, [Base](https://chainfold-index.vercel.app/base/) is 8453, 0x2105 or eip155:8453. [Base Sepolia](https://chainfold-index.vercel.app/base-sepolia/) is 84532, not 8453. Check the environment before reusing a network configuration.

## Local use

If you already downloaded the JSON, supply it as the second argument. This makes no network requests:

```sh
node chainfold.mjs 8453 networks.json
```

Otherwise a lookup fetches the public index once. Your search term stays local. The CLI checks ID consistency, never connects to an RPC, and never signs anything. An unknown ID is not proof that a network does not exist: the index covers 16 networks. Public endpoints are listed, not monitored.

For ID syntax see [CAIP-3](https://standards.chainagnostic.org/CAIPs/caip-3). For provenance, follow the source field on each record.
