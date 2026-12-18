#!/usr/bin/env node
import {readFile} from 'node:fs/promises';

const origin = 'https://chainfold-index.vercel.app';
const [query, file, ...extra] = process.argv.slice(2);
if (!query || extra.length || query === '--help') {
  console.log('Usage: node chainfold.mjs <slug|decimal|hex|eip155:id> [networks.json]');
  process.exitCode = query === '--help' ? 0 : 2;
} else {
  try {
    const key = query.trim().toLowerCase();
    if (!/^(?:[a-z][a-z0-9-]*|0x[\da-f]+|(?:eip155:)?\d+)$/.test(key))
      throw Error('Expected a slug or chain ID, e.g. base-sepolia, 8453, 0x2105 or eip155:8453.');
    const records = file ? JSON.parse(await readFile(file,'utf8')) : await load();
    const hit = records.find(n => [n.slug, String(n.id), n.hex, n.caip2].includes(key));
    if (!hit) throw Error('Network not in this index. See '+origin+'/');
    if (hit.hex !== '0x'+hit.id.toString(16) || hit.caip2 !== 'eip155:'+hit.id)
      throw Error('The three ID formats disagree.');
    console.log(JSON.stringify({...hit, reference:origin+'/'+hit.slug+'/'},null,2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

async function load() {
  const res = await fetch(origin+'/networks.json', {
    redirect:'error', signal:AbortSignal.timeout(15000), headers:{'user-agent':'chainfold-cli/1.0'}
  });
  if (!res.ok) throw Error('Chainfold HTTP '+res.status);
  return res.json();
}
