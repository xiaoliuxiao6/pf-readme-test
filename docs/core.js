// 三种样式共用的逻辑:按选择生成命令、检查地址、记住上次的选择
const V = '2.4.7', REL = `https://github.com/pearlfortune/pearl-miner/releases/download/v${V}/`;
const TGZ = `pearlfortune-v${V}.tar.gz`, ZIP = `miner-windows-v${V}.zip`;
const COINS = {
  prl: { n: 'PRL', alg: '', ph: 'YOUR_PRL_ADDRESS', ex: 'prl1 开头', old: 'Tesla V100', bat: 'start-miner.bat', pools: {
    pf: { n: 'PF 矿池', fee: 0, url: ['global.pearlfortune.org:443'], site: 1 },
    pfjp: { n: 'PF 矿池（日本）', fee: 0, url: ['jp.pearlfortune.org:443'], site: 1 },
    kx: { n: 'Kryptex', fee: 1, url: ['stratum+ssl://prl.kryptex.network:8048'] },
    py: { n: 'Peryn', fee: 1, url: ['stratum+ssl://pool.peryn.ai:3443'] },
    f2: { n: 'F2Pool', fee: 1, url: ['stratum+tcp://pearl.f2pool.com:5500'], acct: 1 } } },
  qtc: { n: 'QTC', alg: 'quantus', ph: 'YOUR_QTC_ADDRESS', ex: 'qz 开头', old: 'RTX 20、GTX 16 / 10、CMP、V100、H100', bat: 'start-qtc.bat', pools: {
    pf: { n: 'PF 矿池', fee: 0, url: ['quantus.pearlfortune.org:7000'], site: 1 } } },
  prox: { n: 'PROX', alg: 'proxima', ph: 'YOUR_PROX_ADDRESS', ex: '0x 开头', old: 'Tesla V100', noOC: 1, only: ['linux', 'docker'], pools: {
    il: { n: 'InnovLab', fee: 1, url: ['fast-hk1.innovlab.cc:19701', 'fast-hk2.innovlab.cc:19701', 'hk.innovlab.cc:19701'] } } } };
const OSES = { linux: 'Linux', windows: 'Windows', hive: 'HiveOS', docker: 'Docker' };
const OC = { pl: ['功耗上限', 'W', 'plimit'], cc: ['核心频率', 'MHz', 'cclock'], co: ['核心偏移', 'MHz', 'coffset'], mc: ['显存频率', 'MHz', 'mclock'] };

let st = { coin: 'prl', os: 'linux', pool: 'pf', addr: {}, worker: '', old: false, pl: '', cc: '', co: '', mc: '' };
try { const s = JSON.parse(localStorage.getItem('pfcmd') || '{}'); if (COINS[s.coin] && OSES[s.os]) st = { ...st, ...s, addr: { ...s.addr } }; } catch (e) {}
const save = () => { try { localStorage.setItem('pfcmd', JSON.stringify(st)); } catch (e) {} };

// PRL 地址自带校验位(bech32m),错一个字就能发现
function bech(a) {
  a = a.toLowerCase(); let c = 1;
  const A = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l', G = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
  const p = v => { const t = c >>> 25; c = ((c & 0x1ffffff) << 5) ^ v; G.forEach((g, i) => { if (t >> i & 1) c ^= g; }); };
  for (const h of 'prl') p(h.charCodeAt(0) >> 5);
  p(0);
  for (const h of 'prl') p(h.charCodeAt(0) & 31);
  for (const h of a.slice(4)) { const i = A.indexOf(h); if (i < 0) return false; p(i); }
  return (c >>> 0) === 0x2bc830a3;
}
function addrError(coin, acct, a) {
  if (acct) return /^[A-Za-z0-9_-]{2,40}$/.test(a) ? '' : '账号只能有字母、数字、横线和下划线';
  if (coin === 'prl') return !/^prl1/i.test(a) ? 'PRL 地址以 prl1 开头' : a.length < 40 || !bech(a) ? '地址不对，检查有没有抄错或漏字' : '';
  if (coin === 'qtc') return /^qz[1-9A-HJ-NP-Za-km-z]{40,60}$/.test(a) ? '' : 'QTC 地址以 qz 开头，检查有没有抄错或漏字';
  return /^(0x)?[0-9a-fA-F]{64}$/.test(a) ? '' : 'PROX 地址是 64 位十六进制，可以带 0x';
}
const addrKey = () => st.coin === 'prl' && st.pool === 'f2' ? 'f2' : st.coin;

// 结果里的 code 是一串片段:字符串原样输出,{k,v} 是用户填的部分
function build() {
  const c = COINS[st.coin];
  if (c.only && !c.only.includes(st.os)) st.os = 'linux';
  if (!c.pools[st.pool]) st.pool = Object.keys(c.pools)[0];
  const p = c.pools[st.pool], os = st.os, raw = (st.addr[addrKey()] || '').trim(), err = raw ? addrError(st.coin, p.acct, raw) : '';
  const ph = p.acct ? 'YOUR_F2POOL_ACCOUNT' : c.ph, addr = { k: 'addr', v: raw && !err ? raw : ph };
  const wErr = /^[A-Za-z0-9_.-]*$/.test(st.worker) ? '' : '只能用英文字母、数字、点、横线和下划线';
  const worker = { k: 'worker', v: st.worker && !wErr ? st.worker : os === 'windows' ? 'rig01' : '"$(hostname)"' };
  const NL = ' \\\n  ', r = { c, p, os, raw, err, wErr, ph, label: p.acct ? 'F2Pool 账号' : `${c.n} 收款地址`, needAddr: os !== 'hive' || !!p.acct,
    needWorker: os !== 'hive', canOld: os === 'linux', canOC: os === 'linux' && !c.noOC, before: null, after: '', lang: '终端' };
  const args = [...(c.alg ? [NL, `--algorithm ${c.alg}`] : []), ...p.url.flatMap(u => [NL, `--proxy ${u}`]), NL, '--address ', addr, NL, '--worker ', worker];
  if (os === 'linux') {
    if (r.canOC) for (const k in OC) if (/^-?\d{1,5}$/.test(st[k])) args.push(NL, `--gpu-${OC[k][2]} `, { k, v: st[k] });
    r.code = [`wget ${REL}${TGZ}\ntar xzf ${TGZ} && cd pearlfortune\n`, st.old ? './miner-cuda12' : '"$(./pick-miner.sh)"', ...args];
    r.after = '关掉终端就会停。要一直跑，放进 screen。';
  } else if (os === 'docker') {
    r.before = ['先装 ', 'NVIDIA Container Toolkit', 'https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html'];
    r.code = ['docker run -d', NL, `--name pearl-miner${st.coin === 'prl' ? '' : '-' + st.coin}`, NL, '--restart unless-stopped', NL, '--gpus all', NL, `pearlfortune/pearl-miner:v${V}`, ...args];
  } else if (os === 'windows') {
    r.before = ['先下载并解压 ', ZIP, REL + ZIP]; r.lang = c.bat;
    r.code = ['set "WALLET=', addr, '"\nset "WORKER=', worker, `"\nset "PROXY=${p.url[0]}"`];
    r.after = `右键编辑 ${c.bat}，换掉开头这三行，保存后双击它。`;
  } else {
    r.before = [`先在 HiveOS 添加 ${c.n} 钱包`]; r.lang = '飞行表';
    const t = p.acct ? '@@.%WORKER_NAME%' : p.site ? '%WAL%' : '%WAL%.%WORKER_NAME%';
    const j = JSON.stringify({ name: `${p.site ? 'PF' : p.n}_${c.n}`, isFavorite: false, items: [{ coin: c.n, pool_ssl: false, dpool_ssl: false, miner: 'custom', miner_alt: 'pearlfortune',
      miner_config: { url: p.url[0], miner: 'pearlfortune', template: t, install_url: REL + TGZ, user_config: c.alg ? `--algorithm ${c.alg}` : '' }, pool_geo: [] }] }, null, 2).split('@@');
    r.code = j.length > 1 ? [j[0], addr, j[1]] : j;
    r.after = '导入飞行表，应用到矿机。' + (st.coin === 'prl' ? 'Tesla V100 要用低于 580 的驱动。' : '');
  }
  r.text = r.code.map(x => x.v ?? x).join('');
  r.ready = !r.needAddr || (!!raw && !err);
  save();
  return r;
}

const $ = i => document.getElementById(i);
const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const x in a) x in e ? e[x] = a[x] : e.setAttribute(x, a[x]); e.append(...k); return e; };
const before = b => !b ? [] : b.length < 3 ? [b[0] + '。'] : [b[0], el('a', { href: b[2], target: '_blank', rel: 'noopener' }, b[1]), '。'];
const success = p => ['看到 ', el('code', {}, 'accepted=true'), ' 就是挖上了', ...(p.site ? ['，到 ', el('a', { href: 'https://pearlfortune.org/', target: '_blank', rel: 'noopener' }, 'pearlfortune.org'), ' 查收益。'] : [`，收益在 ${p.n} 查。`])];
async function copy(btn, text, pre) {
  const old = btn.dataset.t || (btn.dataset.t = btn.textContent);
  try { await navigator.clipboard.writeText(text); btn.textContent = '已复制'; }
  catch (e) { getSelection().selectAllChildren(pre); btn.textContent = '已选中，请按复制键'; }
  clearTimeout(btn.tm); btn.tm = setTimeout(() => { btn.textContent = old; delete btn.dataset.t; }, 1600);
}
