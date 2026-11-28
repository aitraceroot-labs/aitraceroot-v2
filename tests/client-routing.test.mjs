import assert from 'node:assert/strict';
import test from 'node:test';

test('market and token queries retain the configured route and requested instrument', async t => {
  globalThis.AITRA_CLIENT = {routes:{derivatives:'/api/review/derivatives',chain:'/api/review/chain'}, fields:{}};
  t.after(() => { delete globalThis.AITRA_CLIENT; });
  const urls=[];
  t.mock.method(globalThis,'fetch',async input => {
    urls.push(new URL(input,'https://terminal.example'));
    return Response.json({ok:true, data:[]});
  });
  const {api}=await import('../webroot/v2/src/services/api.js');
  await api.derivativesTerminal('BTC');
  await api.chainKline('eth','0x123','1h');
  assert.equal(urls[0].pathname,'/api/review/derivatives/terminal');
  assert.equal(urls[0].searchParams.get('symbol'),'BTC');
  assert.equal(urls[1].pathname,'/api/review/chain/kline');
  assert.equal(urls[1].searchParams.get('token'),'0x123');
  assert.equal(urls[1].searchParams.get('resolution'),'1h');
});
