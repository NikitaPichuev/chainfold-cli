// Node 22+, no credentials. Check both endpoints even when one fails.
import assert from 'node:assert/strict';

const hosts=['chainfold-index.vercel.app','hourloom-planner.vercel.app'];
const expected=['cities','identify','meeting','network','networks','plan','release'];
const release={target:'base-sepolia',observed:'0x2105',cities:'london,los-angeles',date:'2027-03-19',minutes:90};
async function check(host){
  const origin='https://'+host;
  const headers={'User-Agent':'ChainfoldHourloomMonitor/1.0'};
  async function get(path,params={}){
    const r=await fetch(origin+path,{headers,redirect:'error',signal:AbortSignal.timeout(15000),...params});
    assert.ok(r.ok,path+' HTTP '+r.status);
    return r;
  }
  const page=await get('/tools/');
  assert.match(await page.text(),/id="mcp-tool"/);
  assert.match(await (await get('/tools/console.js')).text(),/tools\/call/);
  const api=await (await get('/api/v1/?tool=network&target=base&observed=0x2105')).json();
  assert.equal(api.status,'pass');
  headers.Accept='application/json, text/event-stream';
  headers['Content-Type']='application/json';
  async function rpc(method,params,id){
    const r=await get('/api/mcp/',{method:'POST',body:JSON.stringify({jsonrpc:'2.0',method,params,id})});
    if(id===undefined) return assert.equal(r.status,202);
    const msg=await r.json();
    assert.equal(msg.id,id);
    assert.ok(msg.result&&!msg.result.isError,method+' failed');
    return msg.result;
  }
  const protocolVersion='2025-11-25';
  const init=await rpc('initialize',{protocolVersion,capabilities:{},clientInfo:{name:'ServiceMonitor',version:'1.0'}},1);
  assert.equal(init.protocolVersion,protocolVersion);
  headers['MCP-Protocol-Version']=protocolVersion;
  await rpc('notifications/initialized',{});
  const {tools}=await rpc('tools/list',{},2);
  assert.deepEqual(tools.map(t=>t.name).sort(),expected);
  assert.ok(tools.every(t=>t.annotations?.readOnlyHint===true));
  const {structuredContent:x}=await rpc('tools/call',{name:'release',arguments:release},3);
  assert.deepEqual([x.status,x.network.status,x.network.observed.slug,x.meeting.status,x.meeting.longest],
    ['fail','fail','base','fail',60]);
  console.log(host,'OK: UI, API, 7 read-only tools, both release blockers');
}
for(const host of hosts){
  try{await check(host)}
  catch(error){console.error(host,String(error.message).slice(0,240));process.exitCode=1}
}
