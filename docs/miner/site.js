// PF Miner 介绍页:语言切换、算力估算、功能开关、启动命令生成。数据与 docs/core.js 一致。
(() => {
const V = '2.4.7', REL = `https://github.com/pearlfortune/pearl-miner/releases/download/v${V}/`;
const TGZ = `pearlfortune-v${V}.tar.gz`, ZIP = `miner-windows-v${V}.zip`;
const DOCS = 'https://github.com/xiaoliuxiao6/pf-readme-test/blob/main/docs/';

// 文案:[中文, English]
const T = {
  'nav.rate': ['算力', 'Hashrate'], 'nav.cmd': ['命令', 'Command'], 'nav.faq': ['问答', 'FAQ'],
  'hero.a': ['挖', 'Mine'], 'hero.b': ['抽水 0%', 'at 0%'], 'hero.pearl': ['一颗珍珠', 'A pearl'],
  'hero.btn': ['生成启动命令', 'Get the start command'],
  'hero.note': ['NVIDIA 显卡挖矿软件，支持 Pearl、Quantus 和 Proxima。连 PF 矿池挖 PRL 或 QTC，软件不抽水。',
    'NVIDIA GPU miner for Pearl, Quantus and Proxima. No miner fee for PRL or QTC on PF Pool.'],
  'rate.q': ['你有几张显卡？', 'How many GPUs?'], 'rate.model': ['显卡型号', 'GPU model'], 'rate.count': ['张数', 'Cards'],
  'rate.alt': ['一台开放式机架矿机，几张显卡并排插着，接满供电线', 'An open-frame mining rig with several graphics cards side by side'],
  'feats.label': ['功能', 'Features'],
  'f.failover': ['主矿池断了，自动换备用', 'Pool down? The backup takes over'],
  'f.failover.c': ['断开 60 秒后切到日本节点，主矿池恢复后切回。', 'After 60 s offline it moves to the Japan node, then returns when the main pool is back.'],
  'f.failover.k': ['备用矿池', 'Backup pool'],
  'f.isolate': ['一张卡卡死，其他卡照常挖', 'One card hangs, the rest keep mining'],
  'f.isolate.c': ['卡死的卡隔离到下次重启，不拖垮整台矿机。默认开启。', 'The hung card is set aside until reboot so the rig keeps going. On by default.'],
  'f.isolate.k': ['故障隔离', 'GPU isolation'],
  'f.save': ['RTX 50 系省电 2%～7%', 'Cut RTX 50 power by 2–7%'],
  'f.save.c': ['写入驱动的隐藏省电设置，算力基本不变。仅 PRL 和 Linux，驱动 595 起。', 'Writes hidden driver power settings with almost no hashrate loss. PRL on Linux only, driver 595 or newer.'],
  'f.save.k': ['省电模式', 'Power saving'],
  'f.tui': ['终端里看每张卡的实时算力', 'Live per-card stats in the terminal'],
  'f.tui.c': ['每 2 秒刷新算力、温度和份额。仅 Linux。', 'Hashrate, temperature and shares, refreshed every 2 s. Linux only.'],
  'f.tui.k': ['实时面板', 'Live dashboard'],
  'feats.note': ['打开的功能会写进下面的启动命令。', 'Switches that are on go into the start command below.'],
  'wide.alt': ['铝合金机架上两层显卡，旁边是电源和网线', 'Two tiers of graphics cards on an aluminium rack, with power supply and cables'],
  'cmd.h': ['生成启动命令', 'Build the start command'], 'cmd.coin': ['币种', 'Coin'], 'cmd.pool': ['矿池', 'Pool'],
  'cmd.os': ['系统', 'System'], 'cmd.worker': ['矿机名', 'Worker'], 'cmd.copy': ['复制', 'Copy'],
  'faq.h': ['常见问题', 'Questions'],
  'faq.alt': ['养殖场里，工人用工具打开珍珠贝取珍珠', 'A worker opens a pearl oyster at a pearl farm'],
  'q1': ['软件抽水多少？', 'What is the miner fee?'],
  'a1': ['连 PF 矿池挖 PRL、QTC 不抽水。连其他矿池，PRL 抽 1%，QTC 抽 2%，PROX 抽 1%。矿池手续费另计。',
    'None for PRL or QTC on PF Pool. On other pools it is 1% for PRL, 2% for QTC and 1% for PROX. Pool fees are separate.'],
  'q2': ['支持哪些显卡？', 'Which GPUs are supported?'],
  'a2': ['NVIDIA RTX 20 至 50 系、CMP、Tesla V100 和更新的数据中心显卡。RTX 50 系需要 575 或更新的驱动。',
    'NVIDIA RTX 20 to 50 series, CMP, Tesla V100 and newer data-centre cards. RTX 50 cards need driver 575 or newer.'],
  'q3': ['还没有收款地址怎么办？', 'I don’t have a payout address yet'],
  'a3': ['PRL 地址以 prl1 开头，可以在官方钱包里创建，也可以用交易所的 PRL 充值地址。',
    'PRL addresses start with prl1. Create one in an official wallet, or use a PRL deposit address from an exchange.'],
  'a3.web': ['网页钱包', 'Web wallet'], 'a3.pc': ['电脑钱包', 'Desktop wallet'],
  'q4': ['怎么知道已经在挖了？', 'How do I know it is mining?'],
  'a4': ['日志里出现 accepted=true，就是矿池收下了份额。连 PF 矿池的，到 pearlfortune.org 输入地址查算力和收益。',
    'accepted=true in the log means the pool took your share. On PF Pool, look up your address at pearlfortune.org for hashrate and earnings.'],
  'q5': ['能超频吗？', 'Can I overclock?'],
  'a5': ['Linux 下可以逐卡设置功耗上限、核心和显存频率、风扇转速，需要 root 权限。Windows 和 PROX 不支持；HiveOS 请用系统自带的超频。',
    'On Linux you can set power limit, core and memory clocks and fan speed per card, as root. Not on Windows or for PROX; on HiveOS use its own overclocking.'],
  'a5.l': ['超频说明', 'Overclocking'],
  'q6': ['一启动就退出怎么办？', 'It exits right after starting'],
  'a6': ['先运行 nvidia-smi 检查驱动，再看终端最后几行日志，确认显卡没有被其他程序占用。Windows 请去掉超频参数。',
    'Run nvidia-smi to check the driver, read the last lines of the log, and make sure no other program holds the GPU. On Windows, remove overclock options.'],
  'a6.l': ['安装与排错', 'Setup and troubleshooting'],
  'foot.ver': ['当前版本 v2.4.7', 'Version 2.4.7'], 'foot.os': ['Linux、Windows、HiveOS、Docker', 'Linux, Windows, HiveOS, Docker'],
  'foot.up': ['回到顶部', 'Back to top'], 'foot.dc': ['加入 Discord', 'Join Discord'],
  'foot.dl': ['下载', 'Download'], 'foot.docs': ['文档', 'Docs'], 'foot.rate': ['算力参考', 'Hashrates'], 'foot.pics': ['图片：', 'Pictures: '],
};
let lang = localStorage.getItem('pfsite-lang') || (/^zh/i.test(navigator.language) ? 'zh' : 'en');
const L = (zh, en) => lang === 'zh' ? zh : en;
const t = k => T[k][lang === 'zh' ? 0 : 1];

// 算力:v2.2.6 实测,来自 docs/hashrate.md
const GPUS = [['RTX 5090', 436.78], ['RTX 5080', 246.76], ['RTX 5070 Ti', 205.83], ['RTX 5060 Ti', 111.51], ['RTX 4090', 348.36], ['RTX 3090', 141.09]];

const COINS = {
  prl: { n: 'PRL', alg: '', ph: 'YOUR_PRL_ADDRESS', bat: 'start-miner.bat', pools: {
    pf: { n: ['PF 矿池', 'PF Pool'], fee: 0, url: ['global.pearlfortune.org:443'], backup: 'jp.pearlfortune.org:443', site: 1 },
    kx: { n: 'Kryptex', fee: 1, url: ['stratum+ssl://prl.kryptex.network:8048'] },
    py: { n: 'Peryn', fee: 1, url: ['stratum+ssl://pool.peryn.ai:3443'] },
    f2: { n: 'F2Pool', fee: 1, url: ['stratum+tcp://pearl.f2pool.com:5500'], acct: 1 } } },
  qtc: { n: 'QTC', alg: 'quantus', ph: 'YOUR_QTC_ADDRESS', bat: 'start-qtc.bat', pools: {
    pf: { n: ['PF 矿池', 'PF Pool'], fee: 0, url: ['quantus.pearlfortune.org:7000'], site: 1 } } },
  prox: { n: 'PROX', alg: 'proxima', ph: 'YOUR_PROX_ADDRESS', noOC: 1, only: ['linux', 'docker'], pools: {
    il: { n: 'InnovLab', fee: 1, url: ['fast-hk1.innovlab.cc:19701', 'fast-hk2.innovlab.cc:19701', 'hk.innovlab.cc:19701'] } } } };
const OSES = { linux: 'Linux', windows: 'Windows', hive: 'HiveOS', docker: 'Docker' };
const pname = p => Array.isArray(p.n) ? L(...p.n) : p.n;

let st = { gpu: 3, n: 6, coin: 'prl', pool: 'pf', os: 'linux', addr: {}, worker: '', f: { failover: true, isolate: true, save: false, tui: false } };
try { const s = JSON.parse(localStorage.getItem('pfsite') || '{}'); if (COINS[s.coin] && OSES[s.os]) st = { ...st, ...s, addr: { ...s.addr }, f: { ...st.f, ...s.f } }; } catch (e) {}
const save = () => { try { localStorage.setItem('pfsite', JSON.stringify(st)); } catch (e) {} };

// PRL 地址带 bech32m 校验位
function bech(a) {
  a = a.toLowerCase(); let c = 1;
  const A = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l', G = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
  const p = v => { const x = c >>> 25; c = ((c & 0x1ffffff) << 5) ^ v; G.forEach((g, i) => { if (x >> i & 1) c ^= g; }); };
  for (const h of 'prl') p(h.charCodeAt(0) >> 5);
  p(0);
  for (const h of 'prl') p(h.charCodeAt(0) & 31);
  for (const h of a.slice(4)) { const i = A.indexOf(h); if (i < 0) return false; p(i); }
  return (c >>> 0) === 0x2bc830a3;
}
function addrError(coin, acct, a) {
  if (acct) return /^[A-Za-z0-9_-]{2,40}$/.test(a) ? '' : L('账号只能有字母、数字、横线和下划线', 'Account names use letters, digits, - and _ only');
  if (coin === 'prl') return !/^prl1/i.test(a) ? L('PRL 地址以 prl1 开头', 'PRL addresses start with prl1')
    : a.length < 40 || !bech(a) ? L('地址不对，检查有没有抄错或漏字', 'This address does not check out. Look for a typo or a missing character') : '';
  if (coin === 'qtc') return /^qz[1-9A-HJ-NP-Za-km-z]{40,60}$/.test(a) ? '' : L('QTC 地址以 qz 开头，检查有没有抄错或漏字', 'QTC addresses start with qz. Look for a typo');
  return /^(0x)?[0-9a-fA-F]{64}$/.test(a) ? '' : L('PROX 地址是 64 位十六进制，可以带 0x', 'A PROX address is 64 hex characters, with or without 0x');
}
const addrKey = () => st.coin === 'prl' && st.pool === 'f2' ? 'f2' : st.coin;

// 每个开关在当前选择下能不能用;不能用时返回原因
function canUse(k) {
  const c = st.coin, o = st.os, p = COINS[c].pools[st.pool];
  if (k === 'failover') return c === 'prox' ? L('PROX 已自带三个节点，不用另开。', 'PROX already lists three nodes.')
    : !p.backup ? L('这个矿池没有备用节点。', 'This pool has no backup node.') : o === 'windows' || o === 'hive' ? L('Windows 和 HiveOS 的命令里不加这一项。', 'Not added for Windows or HiveOS.') : '';
  if (k === 'isolate') return o === 'windows' ? L('Windows 版默认开启，命令里不用写。', 'Always on in the Windows build.') : '';
  if (k === 'save') return c !== 'prl' ? L('只用于 PRL。', 'PRL only.') : o !== 'linux' && o !== 'hive' ? L('只用于 Linux 和 HiveOS。', 'Linux and HiveOS only.') : '';
  if (k === 'tui') return o !== 'linux' ? L('只用于 Linux 终端。', 'Linux terminal only.') : '';
}

function build() {
  const c = COINS[st.coin];
  if (c.only && !c.only.includes(st.os)) st.os = 'linux';
  if (!c.pools[st.pool]) st.pool = Object.keys(c.pools)[0];
  const p = c.pools[st.pool], os = st.os, raw = (st.addr[addrKey()] || '').trim(), err = raw ? addrError(st.coin, p.acct, raw) : '';
  const ph = p.acct ? 'YOUR_F2POOL_ACCOUNT' : c.ph, addr = { v: raw && !err ? raw : ph };
  const wOk = /^[A-Za-z0-9_.-]*$/.test(st.worker);
  const worker = { v: st.worker && wOk ? st.worker : os === 'windows' ? 'rig01' : '"$(hostname)"' };
  const on = k => st.f[k] && !canUse(k);
  const NL = ' \\\n  ', r = { err: err || (wOk ? '' : L('矿机名只能用英文字母、数字、点、横线和下划线', 'Worker names use letters, digits, ., - and _ only')), before: null, after: '', lang: L('终端', 'Terminal') };
  const urls = [...p.url, ...(on('failover') ? [p.backup] : [])];
  const extra = [...(on('isolate') ? [] : st.f.isolate || canUse('isolate') ? [] : ['--gpu-hang-isolate off']), ...(on('save') ? ['--power-save 1'] : []), ...(on('tui') ? ['--tui'] : [])];
  const args = [...(c.alg ? [NL, `--algorithm ${c.alg}`] : []), ...urls.flatMap(u => [NL, `--proxy ${u}`]), NL, '--address ', addr, NL, '--worker ', worker, ...extra.flatMap(x => [NL, x])];
  if (os === 'linux') {
    r.code = [`wget ${REL}${TGZ}\ntar xzf ${TGZ} && cd pearlfortune\n\n"$(./pick-miner.sh)"`, ...args];
    r.after = L('关掉终端就会停。要一直跑，放进 screen。Tesla V100 把第一段换成 ./miner-cuda12。', 'Closing the terminal stops it; run it inside screen to keep it going. On Tesla V100 use ./miner-cuda12 instead.');
  } else if (os === 'docker') {
    r.before = [L('先装 ', 'Install '), 'NVIDIA Container Toolkit', 'https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html', L('。', ' first.')];
    r.code = ['docker run -d', NL, `--name pearl-miner${st.coin === 'prl' ? '' : '-' + st.coin}`, NL, '--restart unless-stopped', NL, '--gpus all', NL, `pearlfortune/pearl-miner:v${V}`, ...args];
  } else if (os === 'windows') {
    r.before = [L('先下载并解压 ', 'Download and extract '), ZIP, REL + ZIP, L('。', ' first.')]; r.lang = c.bat;
    r.code = ['set "WALLET=', addr, '"\nset "WORKER=', worker, `"\nset "PROXY=${p.url[0]}"`];
    r.after = L(`右键编辑 ${c.bat}，换掉开头这三行，保存后双击它。`, `Edit ${c.bat}, replace its first three lines with these, save, then double-click it.`);
  } else {
    r.before = [L(`先在 HiveOS 添加 ${c.n} 钱包。`, `Add a ${c.n} wallet in HiveOS first.`)]; r.lang = L('飞行表', 'Flight sheet');
    const tpl = p.acct ? '@@.%WORKER_NAME%' : p.site ? '%WAL%' : '%WAL%.%WORKER_NAME%';
    const uc = [...(c.alg ? [`--algorithm ${c.alg}`] : []), ...extra].join(' ');
    const j = JSON.stringify({ name: `${p.site ? 'PF' : pname(p)}_${c.n}`, isFavorite: false, items: [{ coin: c.n, pool_ssl: false, dpool_ssl: false, miner: 'custom', miner_alt: 'pearlfortune',
      miner_config: { url: p.url[0], miner: 'pearlfortune', template: tpl, install_url: REL + TGZ, user_config: uc }, pool_geo: [] }] }, null, 2).split('@@');
    r.code = j.length > 1 ? [j[0], addr, j[1]] : j;
    r.after = L('导入飞行表，应用到矿机。', 'Import the flight sheet and apply it to your rigs.');
  }
  r.text = r.code.map(x => x.v ?? x).join('');
  save();
  return r;
}

const $ = id => document.getElementById(id);
const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const k in attrs) k in e ? e[k] = attrs[k] : e.setAttribute(k, attrs[k]); e.append(...kids); return e; };

function radios(box, items, cur, pick) {
  box.replaceChildren(...items.map(([k, label, small]) => el('button', { type: 'button', className: box.id === 'models' ? 'chip' : 'opt', role: 'radio',
    'aria-checked': String(k === cur), onclick: () => pick(k) }, label, ...(small ? [el('small', {}, small)] : []))));
}

function renderRate() {
  const [name, v] = GPUS[st.gpu];
  radios($('models'), GPUS.map((g, i) => [i, g[0]]), st.gpu, i => { st.gpu = i; renderRate(); });
  $('n').value = st.n; $('nOut').textContent = st.n;
  const fig = $('fig'); fig.textContent = (v * st.n).toFixed(1);
  fig.classList.remove('fig-tick'); void fig.offsetWidth; fig.classList.add('fig-tick');
  $('how').replaceChildren(L(`按 v2.2.6 实测：${name} 每张 ${v} TH/s × ${st.n} 张。新版通常更快，实际以矿池显示为准。`,
    `Measured on v2.2.6: ${name} at ${v} TH/s per card × ${st.n}. Newer versions are usually faster; your pool shows the real figure.`), ' ',
    el('a', { href: DOCS + L('hashrate.zh-CN.md', 'hashrate.md') }, L('全部型号', 'All models')));
  save();
}

function renderBands() {
  document.querySelectorAll('.band').forEach(b => {
    const k = b.dataset.f, sw = b.querySelector('.sw'), why = canUse(k);
    b.classList.toggle('on', st.f[k]); sw.setAttribute('aria-checked', String(st.f[k]));
    b.classList.toggle('na', !!why); b.dataset.na = why ? L('当前选择用不上：', 'Not used with this choice: ') + why : '';
  });
}

function renderCmd() {
  const r = build(), c = COINS[st.coin], p = c.pools[st.pool];
  radios($('coins'), Object.entries(COINS).map(([k, x]) => [k, x.n]), st.coin, k => { st.coin = k; renderCmd(); });
  radios($('pools'), Object.entries(c.pools).map(([k, x]) => [k, pname(x), L('抽水 ', 'fee ') + x.fee + '%']), st.pool, k => { st.pool = k; renderCmd(); });
  radios($('oses'), Object.entries(OSES).filter(([k]) => !c.only || c.only.includes(k)).map(([k, n]) => [k, n]), st.os, k => { st.os = k; renderCmd(); });
  const a = $('addr');
  a.placeholder = p.acct ? L('粘贴 F2Pool 账号名', 'Paste your F2Pool account name') : L(`粘贴 ${c.n} 收款地址`, `Paste your ${c.n} payout address`);
  a.setAttribute('aria-label', a.placeholder);
  if (document.activeElement !== a) a.value = st.addr[addrKey()] || '';
  $('addrMsg').textContent = r.err;
  $('worker').placeholder = L('默认用主机名', 'Defaults to the hostname');
  if (document.activeElement !== $('worker')) $('worker').value = st.worker;
  $('worker').closest('.row').hidden = false;
  const b = r.before;
  $('before').replaceChildren(...(!b ? [] : b.length < 3 ? [b[0]] : [b[0], el('a', { href: b[2] }, b[1]), b[3]]));
  $('outLang').textContent = r.lang;
  $('code').replaceChildren(...r.code.map(x => x.v !== undefined ? el('b', {}, x.v) : x));
  $('after').textContent = r.after;
  $('copy').onclick = () => copy($('copy'), r.text, $('code'));
  renderBands();
}

async function copy(btn, text, pre) {
  const old = t('cmd.copy');
  try { await navigator.clipboard.writeText(text); btn.textContent = L('已复制', 'Copied'); }
  catch (e) { getSelection().selectAllChildren(pre); btn.textContent = L('已选中，按复制键', 'Selected, press copy'); }
  clearTimeout(btn.tm); btn.tm = setTimeout(() => { btn.textContent = old; }, 1600);
}

function applyLang() {
  document.documentElement.lang = L('zh-CN', 'en');
  document.title = L('PF Miner · NVIDIA 显卡挖 Pearl', 'PF Miner · Mine Pearl on NVIDIA GPUs');
  document.querySelectorAll('[data-i]').forEach(e => { if (T[e.dataset.i]) e.textContent = t(e.dataset.i); });
  document.querySelectorAll('[data-i-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.iLabel)));
  document.querySelectorAll('[data-i-alt]').forEach(e => { e.alt = t(e.dataset.iAlt); });
  const lb = $('lang'); lb.textContent = L('EN', '中文'); lb.setAttribute('aria-label', L('Switch to English', '切换到中文'));
  document.querySelectorAll('a[href*="pf-readme-test/blob/main/"]').forEach(a => {
    a.href = lang === 'zh' ? a.href.replace(/(\/[\w-]+)\.md$/, (m, s) => s.endsWith('.zh-CN') ? m : `${s}.zh-CN.md`).replace('README.md', 'README.zh-CN.md')
      : a.href.replace('.zh-CN.md', '.md');
  });
  renderRate(); renderCmd();
}

// 事件
$('n').addEventListener('input', e => { st.n = +e.target.value; renderRate(); });
$('addr').addEventListener('input', e => { st.addr[addrKey()] = e.target.value.trim(); renderCmd(); });
$('worker').addEventListener('input', e => { st.worker = e.target.value.trim(); renderCmd(); });
document.querySelectorAll('.band .sw').forEach(sw => sw.addEventListener('click', () => {
  const k = sw.closest('.band').dataset.f; st.f[k] = !st.f[k]; renderCmd();
}));
$('lang').addEventListener('click', () => { lang = lang === 'zh' ? 'en' : 'zh'; localStorage.setItem('pfsite-lang', lang); applyLang(); });
applyLang();

// 动效:先藏后现;脚本没跑到这里时内容照常显示
const root = document.documentElement;
root.classList.add('motion');
document.querySelectorAll('section, .feats, .faq').forEach(sec => sec.querySelectorAll('.rise').forEach((e, i) => e.style.setProperty('--d', Math.min(i, 6) * 75 + 'ms')));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.rise').forEach(e => io.observe(e));
requestAnimationFrame(() => requestAnimationFrame(() => { document.querySelector('.hero').classList.add('in'); document.querySelector('.strip').classList.add('open'); }));
const wide = document.querySelector('.wide img');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const drift = () => {
  if (still.matches) return;
  const r = wide.parentElement.getBoundingClientRect(), h = innerHeight;
  const p = Math.min(1, Math.max(0, (h - r.top) / (h + r.height)));
  wide.style.transform = `scale(${(1.14 - p * .1).toFixed(4)}) translateY(${((p - .5) * -4).toFixed(2)}%)`;
};
addEventListener('scroll', drift, { passive: true }); drift();
})();
