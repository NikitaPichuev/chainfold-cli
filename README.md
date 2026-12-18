# Chainfold CLI

Look up an EVM chain by its decimal ID, JSON-RPC hex ID, CAIP-2 identifier or slug. The result is one JSON record with network type, gas token, endpoint, explorer and a source link. No packages, wallet or API key.

[Network index](https://chainfold-index.vercel.app/) | [Field guide](https://chainfold-index.vercel.app/data/) | [JSON](https://chainfold-index.vercel.app/networks.json) | [CSV](https://chainfold-index.vercel.app/networks.csv)

## Use with an AI assistant

[Check a chain ID with your assistant](https://promptbrowse.com/p/zwCw4VCg) (no install). Enter the intended network and a public chain ID, then copy the prompt or choose **Open in ChatGPT**. Do not paste credentials or an RPC URL.

[Review the Chainfold network check skill](skills/chainfold-network-check/SKILL.md).
The instructions are plain text. They work with a downloaded network list or the public table and require neither a wallet nor a live RPC call.

> I expected Base Sepolia. The JSON-RPC response is `{"id":84532,"result":"0x2105"}`. Which field identifies the chain? Compare it with the intended environment and cite the source.

The answer should flag Base mainnet. The response's `id` identifies the request, not the network.

Optional installation for compatible agents:

```sh
npx skills add NikitaPichuev/chainfold-cli --skill chainfold-network-check
```

Only the linked SKILL.md is licensed under MIT. This does not license the CLI, website or data.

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
