# Chainfold CLI

Look up an EVM chain by its decimal ID, JSON-RPC hex ID, CAIP-2 identifier or slug. The result is one JSON record with network type, gas token, endpoint, explorer and a source link. No packages, wallet or API key.

[Network index](https://chainfold.top/) | [Field guide](https://chainfold.top/data/) | [JSON](https://chainfold.top/networks.json) | [CSV](https://chainfold.top/networks.csv)

## Embed in a website

[Live preview and HTML generator](https://chainfold.top/integrations/) · [Browser extension](https://chainfold.top/integrations/#extension)

Use [embed.mjs](./embed.mjs) in a static site build or a JavaScript application. No packages, credentials or build-time network requests. Example:

```js
import { embed } from './embed.mjs';
const html = embed({ network: 'base-sepolia', lang: 'en', theme: 'dark' });
console.log(html);
```

Paste the generated iframe into a page that permits frames from `https://chainfold.top`. It loads a hosted tool when viewed. ID comparisons run in the frame. Never paste secrets. Choose `en`, `ru`, `es` or `zh`, and `light` or `dark`. Unrecognized options for these fields and unknown slugs are rejected. The offline toolbar ZIP is a separate manual install, not an app store listing.

## Test a release in your agent

[Connect Claude Code, Cursor, Codex or ChatGPT](https://chainfold.top/from-chainfold-cli/#install) · [Scheduling tools](https://hourloom.top/from-chainfold-cli/) · [Health checks](https://github.com/NikitaPichuev/chainfold-cli/actions/workflows/services.yml)

The shared read-only MCP server checks two independent constraints. No wallet access, signing or calendar changes. Install once for both sites. Use public identifiers only.

> Call release for Base Sepolia, London and Los Angeles, 19 March 2027 UTC, 09:00-17:00 local. Try (0x2105, 90 min), (0x14a34, 90 min), (0x14a34, 60 min), then (0x2105, 60 min). Report network match, time fit and overall readiness for each.

Expected: both fail, only time fails, both pass, then only the network fails. The window stays 16:00-17:00 UTC. A 60-minute call fits exactly, but 0x2105 is Base (8453), not Base Sepolia (84532).

Run the same service checks without an AI account: `node check-services.mjs` (Node.js 22+). This contacts the two public sites with fixed test inputs.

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

For example, [Base](https://chainfold.top/base/) is 8453, 0x2105 or eip155:8453. [Base Sepolia](https://chainfold.top/base-sepolia/) is 84532, not 8453. Check the environment before reusing a network configuration.

## Local use

If you already downloaded the JSON, supply it as the second argument. This makes no network requests:

```sh
node chainfold.mjs 8453 networks.json
```

Otherwise a lookup fetches the public index once. Your search term stays local. The CLI checks ID consistency, never connects to an RPC, and never signs anything. An unknown ID is not proof that a network does not exist: the index covers 115 networks. Public endpoints are listed, not monitored.

For ID syntax see [CAIP-3](https://standards.chainagnostic.org/CAIPs/caip-3). For provenance, follow the source field on each record.
