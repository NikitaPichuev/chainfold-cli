// Generates markup, without making a network request. No third-party dependencies.
const choices=new Set(`abstract acala-network aioz-network amoy arb-sepolia arbitrum arbitrum-nova
aurora avalanche avalanche-fuji-testnet b2 base base-sepolia berachain
bittorrent-chain blast blast-sepolia-testnet boba-network bsc bsc-testnet
camino-c-chain celo celo-sepolia-testnet coinex-smart-chain core-blockchain
cronos cronos-zkevm darwinia-network doma elastos-smart-chain energy-web-chain
ethereum ethereum-classic ethereum-hoodi evmos fantom-opera filecoin flare
flow-evm fncy fraxtal fuse gatechain gnosis gochain gravity-alpha hedera
hskchain immutable-zkevm ink kaia karura-network kava kcc lens linea lisk
manta-pacific mantle metal-l2 meter metis-andromeda mint mode monad
monad-testnet moonbase-alpha moonbeam moonriver oasys op-sepolia opbnb
optimism orderly polygon prom pulsechain redbelly-network redstone rollux
rootstock scroll scroll-sepolia-testnet sei-network sepolia shape shibarium
shiden shimmerevm soneium songbird-canary-network sonic swan-chain swellchain
sx-network syscoin tac taiko taraxa telos-evm theta thundercore u2u-solaris
unichain unichain-sepolia-testnet uptick velas-evm wemix3-0 world-chain
x-layer xdc-network zetachain zkfair zksync zora`.split(/\s+/));

export function embed({network='base',lang='en',theme='light'}={}){
  if(!['en','ru','es','zh'].includes(lang)||!['light','dark'].includes(theme))
    throw new RangeError('Unsupported language or theme');
  if(!choices.has(network)) throw new RangeError('Unknown network slug');
  const params=new URLSearchParams({lang,network,theme});
  const src='https://chainfold.top/widget.html?'+params.toString().replaceAll('&','&amp;');
  return '<iframe title="Chainfold" referrerpolicy="no-referrer" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" src="'+src+'" loading="lazy" style="width:100%;max-width:520px;height:420px;border:0;border-radius:16px"></iframe>';
}
