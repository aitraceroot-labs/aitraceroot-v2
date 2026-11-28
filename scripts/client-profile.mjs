import {readFile, copyFile, mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';

const requiredRoutes = ['derivatives','chain','perpInfo','perpStream','tokenPairs','pairTrades',
  'poolHistory','marketPage','marketSearch','assetSearch','assetDirectory','futuresSearch'];
const requiredFields = ['volume','riskScreen','tokenRisk','externalFlag','fundingVenue','remoteWalletOption','walletFactory'];
const networks = ['bsc','eth','base','arbitrum','polygon','solana'];
function ensure(condition, field) {
  if (!condition) throw new Error('Invalid client deployment field: ' + field);
}
function pick(map, keys, validate) {
  return Object.fromEntries(keys.map(key => {
    const value=map?.[key];
    ensure(validate(value),key);
    return [key,value];
  }));
}
const identifier = value => typeof value === 'string' && /^[a-zA-Z_][a-zA-Z0-9_]{0,79}$/.test(value);
const label = value => typeof value === 'string' && value.length > 0 && value.length < 120;
function endpoint(value) {
  if (typeof value !== 'string') return false;
  if (/^\/(?!\/)[\w/-]*$/.test(value)) return true;
  try {
    const url=new URL(value);
    return ['https:','wss:'].includes(url.protocol) && !url.username && !url.password &&
      !url.hash && [...url.searchParams.values()].every(v => v === '');
  } catch { return false; }
}

export async function writeClientProfile(output) {
  const source=process.env.AITRA_CLIENT_PROFILE;
  let profile=null;
  if (!source && process.argv.includes('--live')) throw new Error('Set AITRA_CLIENT_PROFILE for a live build.');
  if (source) {
    const data=JSON.parse(await readFile(source,'utf8'));
    const routes=pick(data.routes, requiredRoutes, endpoint);
    const fields=pick(data.fields, requiredFields, identifier);
    const explorers=pick(data.explorers, networks, endpoint);
    ensure(Array.isArray(data.venues) && data.venues.length && data.venues.every(label),'venues');
    ensure(Array.isArray(data.wallets) && data.wallets.length,'wallets');
    const wallets=data.wallets.map(({id,label: name,direct,include,exclude=[]}) => {
      ensure(identifier(id) && label(name) && (!direct || identifier(direct)) &&
        Array.isArray(include) && include.length && include.every(identifier) &&
        Array.isArray(exclude) && exclude.every(identifier),'wallet');
      return {id,label:name,direct,include,exclude};
    });
    const balanceNetworks={};
    for (const key of ['ethereum','bsc','polygon','arbitrum','base']) {
      const net=data.balanceNetworks?.[key];
      ensure(net && label(net.name) && identifier(net.symbol) && Number.isInteger(net.decimals) &&
        net.decimals >= 0 && net.decimals <= 36 && Array.isArray(net.rpc) && net.rpc.length &&
        net.rpc.every(endpoint) && endpoint(net.explorer),key);
      balanceNetworks[key]={name:net.name,symbol:net.symbol,decimals:net.decimals,rpc:net.rpc,explorer:net.explorer};
    }
    ensure(typeof data.walletProject==='string' && /^[a-f0-9]{32}$/i.test(data.walletProject),'walletProject');
    profile={routes,fields,explorers,wallets,balanceNetworks,venues:data.venues,walletProject:data.walletProject};
    const sdk=await readFile(path.join(path.dirname(source),'wallet-client.js'));
    ensure(createHash('sha256').update(sdk).digest('hex')==='84231d8ae076808c7b3bd367fcdfaf491adb92b89faf172e4cf67ab30e49b3f8','wallet client integrity');
    await writeFile(path.join(output,'libs','wallet-client.js'),sdk);
  }
  await writeFile(path.join(output,'client-settings.js'),'globalThis.AITRA_CLIENT = '+JSON.stringify(profile)+';\n');
  const licenses=path.join(output,'licenses');
  await mkdir(licenses,{recursive:true});
  await copyFile('node_modules/lightweight-charts/LICENSE',path.join(licenses,'chart-LICENSE.txt'));
  await copyFile('docs/canvas-LICENSE.txt',path.join(licenses,'canvas-LICENSE.txt'));
  await copyFile('docs/chart-NOTICE.txt',path.join(licenses,'chart-NOTICE.txt'));
  await copyFile('docs/THIRD-PARTY-NOTICES.md',path.join(licenses,'NOTICE.txt'));
}
