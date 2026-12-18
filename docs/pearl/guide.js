'use strict';
const $ = id => document.getElementById(id);
const icons = {
  arrow:'<path d="M6 18 18 6M7 6h11v11"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M3 12h18"/>',
  moon:'<path d="M21 13A9.3 9.3 0 1 1 11 3a7.1 7.1 0 0 0 10 10Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  book:'<path d="M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
  hive:'<path fill="#f7a719" stroke="none" d="M12 0 22.4 6v12L12 24 1.6 18V6Z"/><path d="M8 7v10m8-10v10M8 12h8" stroke="white" stroke-width="2.6"/>',
  linux:'<rect x="2" y="4" width="20" height="16" rx="3" fill="#273946" stroke="#596c78"/><path d="m6 9 3 3-3 3m6 0h5" stroke="#fff"/>',
  windows:'<path fill="#1588e2" stroke="none" d="m1 4 9-1.3V11H1Zm10.5-1.5L23 1v10H11.5ZM1 12.5h9v8.4L1 19.6Zm10.5 0H23V23l-11.5-1.8Z"/>',
  docker:'<path fill="#168ee7" stroke="none" d="M1 12h16q2 0 2-1-1-1-1-4 2 1 3 3 2-.3 3 .5-1 2.5-4 2.5-2 7-10 7-8 0-9-8M3 8h3v3H3Zm4 0h3v3H7Zm4 0h3v3h-3ZM7 4h3v3H7Zm4 0h3v3h-3Zm4 4h3v3h-3Z"/>',
  chev:'<path d="m6 9 6 6 6-6"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M15 5V4q0-2-2-2H4Q2 2 2 4v9q0 2 2 2h1"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
  code:'<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 4l-4 16"/>',
  list:'<rect x="5" y="4" width="15" height="18" rx="2"/><rect x="9" y="2" width="7" height="4" rx="1" fill="var(--soft)"/><path d="M9 11h7m-7 5h5"/>',
  check:'<circle cx="12" cy="12" r="9.5"/><path d="m7 12 3.3 3.4L17 9"/>',
  x:'<path d="M5 5l14 14M19 5 5 19"/>'
};
function icon(key) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[key]+'</svg>';
}
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const pref = (key,value) => {
  try {
    if(value === undefined) return localStorage.getItem('pf-demo-'+key);
    localStorage.setItem('pf-demo-'+key,value);
  } catch { /* Browser storage is optional. */ }
};
let en = pref('lang')==='en';
let dark = pref('theme')==='dark';
const tr=(zh,english)=>en?english:zh;
const docs=(name)=>'https://github.com/xiaoliuxiao6/pf-readme-test/blob/main/docs/'+name+tr('.zh-CN.md','.md');
const pool='https://pearlfortune.org/pearl/';
const hive='https://the.hiveos.farm/';
const toolkit='https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html';
const support='https://discord.gg/mHy9jQkk4J';
function external(url,label){
  const a=document.createElement('a');
  a.href=url; a.textContent=label+' ↗'; a.target='_blank'; a.rel='noopener noreferrer';return a;
}
function theme(){
  document.documentElement.classList.toggle('dark',dark);
  $('theme').firstElementChild.innerHTML=icon(dark?'sun':'moon');
  $('theme').title=dark?tr('切换浅色模式','Light mode'):tr('切换深色模式','Dark mode');
  $('theme').setAttribute('aria-label',$('theme').title);
}
function translate(){
  document.documentElement.lang=tr('zh-CN','en');
  document.title=tr('Pearl 矿池接入指南','Pearl Pool Setup')+' · Pearl Fortune';
  $('lang').querySelector('span').textContent=tr('EN','中文');
  document.querySelectorAll('[data-en]').forEach(el=>{
    el.dataset.zh ??= el.textContent;
    el.textContent=tr(el.dataset.zh,el.dataset.en);
  });
  $('copyHost').title=tr('复制矿池地址','Copy pool endpoint');
  $('copyHost').setAttribute('aria-label',$('copyHost').title);
  theme();
  const faq=[
    [tr('HiveOS 里如何填写钱包和矿机名？','How do I set a wallet and worker name in HiveOS?'),
     tr('在矿场的钱包中添加 PRL 收款地址，在飞行表里选择该钱包。保留 JSON 中的 %WAL% 和 %WORKER_NAME%（如果有），HiveOS 会自动替换。不要填写助记词或私钥。','Add a public PRL payout address in Wallets and select it in the flight sheet. Keep %WAL% and %WORKER_NAME% where present. HiveOS fills them automatically. Never enter a seed phrase or a private key.'),hive,tr('打开 HiveOS','Open HiveOS')],
    [tr('连接哪个节点？需要改端口或 SSL 吗？','Which endpoint, port and SSL settings should I use?'),
     tr('默认使用全球节点 global.pearlfortune.org:443，也可切换到日本节点 jp.pearlfortune.org:443。所有 PRL 矿工均使用 443。切换后请重新下载飞行表或复制命令，保留示例里的协议前缀和 SSL 设置。','Use global.pearlfortune.org:443 or jp.pearlfortune.org:443. All PRL miners use port 443. After changing region, download the new sheet or copy the updated command. Keep its protocol prefix and SSL settings.')],
    [tr('软件抽水和矿池手续费有什么区别？','How do miner fees differ from pool fees?'),
     tr('PF Miner 连接 PF Pool 挖 PRL 时软件抽水为 0%。第三方软件的抽水由各项目决定。矿池另收手续费，请按实际结算方式查看。','PF Miner has a 0% miner fee on PF Pool for PRL. Third-party developers set their own miner fees. Pool fees are separate and depend on the payout method.'),pool+'#pplns',tr('查看结算','View settlement')],
    [tr('矿机启动后，为什么还看不到算力？','Why is my worker missing after startup?'),
     tr('先查看日志有没有已接受的份额，核对收款地址和所选矿池。若 PF Miner 切到了备用矿池 Kryptex，请到该矿池查对应时段的收益，切换期间软件抽水为 1%。','Check the log for accepted shares, then verify the payout address and active pool. If PF Miner switched to Kryptex, look up those earnings there. The miner fee is 1% during that time.'),pool+'#miner',tr('地址查询','Check address')],
    [tr('第三方矿工都能导入飞行表吗？','Which third-party miners have flight sheets?'),
     tr('本页提供 SRBMiner-MULTI、OneZeroMiner、PeakMiner、ForgeMiner 和 BzMiner 的飞行表。其他矿工请使用对应系统的命令。KRig 与本池的兼容性尚未确认。','This page offers flight sheets for SRBMiner-MULTI, OneZeroMiner, PeakMiner, ForgeMiner and BzMiner. For other miners, use the commands for your OS. KRig compatibility is unconfirmed.'),docs('other-miners'),tr('第三方接入指南','Third-party guide')],
    [tr('如何查询 NOCK 历史收益？','What happened to historical NOCK earnings?'),
     tr('使用原来的 PRL 地址查看历史余额、份额和账目。根据矿池公告，未达支付门槛的 NOCK 余额将按比例折算为 PRL 支付。后续 NOCK 收益用于补贴 PRL PPS，不再单独分发。如有疑问请联系管理员。','Use your original PRL address to check historical balances, shares and ledger entries. The pool converts unpaid NOCK balances below the threshold to PRL proportionally. Future NOCK rewards subsidize PRL PPS rather than separate payouts. Contact an admin for conversion questions.'),support,tr('联系管理员','Contact support')]
  ];
  const opened=[...$('answers').children].map(d=>d.open);
  $('answers').replaceChildren(...faq.map(([q,a,url,label],idx)=>{
    const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');
    s.textContent=q;const arrow=document.createElement('i');arrow.dataset.icon='chev';arrow.innerHTML=icon('chev');s.append(arrow);
    p.textContent=a;if(url)p.append(' ',external(url,label));d.append(s,p);d.open=!!opened[idx];return d;
  }));
}
function instructions(title,items){
  $('how').textContent=title;
  $('steps').replaceChildren(...items.map(([heading,body,url,caption])=>{
    const li=document.createElement('li'),b=document.createElement('b'),p=document.createElement('p');
    b.textContent=heading;p.textContent=body;if(url)p.append(' ', external(url,caption));
    li.append(b,p);return li;
  }));
}
let miners=[],os='hiveos',official=true,active,downloadURL;
const sheetData=new Map();
const osLinks=[...document.querySelectorAll('[data-os]')];
const modes=[...document.querySelectorAll('[data-mode]')];
function readRoute(){
  const [section,platform]=location.hash.slice(1).split('/');
  official=section!=='third-party'&&section!=='faq-miners';
  const key=official?section:platform;
  os=osLinks.some(a=>a.dataset.os===key)?key:'hiveos';
}
function linkFor(key){
  return (official?'#':'#third-party/')+key;
}
function changeRoute(){
  history.replaceState(null,'',linkFor(os));
  render();
}
function clearDownload(){
  if(downloadURL)URL.revokeObjectURL(downloadURL);
  downloadURL=null;
  $('download').removeAttribute('href');
  $('copySheet').disabled=true;
  $('json').textContent='';
}
function prepareSheet(){
  const file=sheetData.get(active.id);
  const isJP=$('region').value==='jp';
  const json=regionText(file);
  const name=active.id+'-prl-'+$('region').value+'.json';
  downloadURL=isJP?URL.createObjectURL(new Blob([json],{type:'application/json'})):null;
  $('download').href=downloadURL||'hiveos/'+active.id+'.json';
  $('download').download=name;
  $('copySheet').disabled=false;
  $('filename').textContent=name;
  // Keep exactly the same text for display, copying and download.
  const pre=$('json');
  const tokens=json.split(/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b)/g);
  pre.replaceChildren(...tokens.map((value,i)=>{
    if(i%2===0)return document.createTextNode(value);
    const node=document.createElement('span');
    node.className=tokens[i+1].trimStart().startsWith(':')?'key':value.startsWith('"')?'str':'bool';
    node.textContent=value;
    return node;
  }));
  const install=JSON.parse(json).items[0].miner_config.install_url;
  $('copyPackage').title=install;
  $('copyPackage').onclick=()=>copy(install,$('copyPackage'));
}
function regionText(text){
  return text.replaceAll('global.pearlfortune.org:443',$('host').textContent);
}
function updateCommand(){
  if(!active||os==='hiveos')return;
  const value=$('address').value.trim();
  const bad=value&&!/^prl1[0-9a-z]{36,100}$/.test(value);
  $('hint').classList.toggle('bad',!!bad);
  $('hint').textContent=bad?tr('请检查以 prl1 开头的 PRL 收款地址。','Check the PRL payout address starting with prl1.'):
    value?tr('仅检查格式。请自行核对完整的收款地址。','Format check only. Verify the full payout address.'):
    tr('留空时，请在运行前替换 YOUR_PRL_ADDRESS。','If left blank, replace YOUR_PRL_ADDRESS before running.');
  $('address').setAttribute('aria-invalid',String(!!bad));
  $('copyCmd').disabled=!!bad;
  const code=regionText(active[os]);
  $('cmd').textContent=value&&!bad?code.replaceAll('YOUR_PRL_ADDRESS',value):code;
}
function render(){
  if(!miners.length)return;
  active=official?miners[0]:miners.find(m=>m.id===$('miner').value);
  if(!official&&os==='docker')os='linux';
  const isHive=os==='hiveos', available=sheetData.has(active.id);
  $('third').hidden=official;
  $('guide').href=docs(official?'pearlhash':'other-miners');
  modes.forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.mode==='official')===official)));
  osLinks.forEach(a=>{
    a.hidden=a.dataset.os==='docker'&&!official;
    a.href=linkFor(a.dataset.os);
    if(a.dataset.os===os)a.setAttribute('aria-current','true');
    else a.removeAttribute('aria-current');
  });
  $('host').textContent=$('region').value+'.pearlfortune.org:443';
  const version=active.version?' v'+active.version:'';
  const fee=official?tr('软件抽水 0%','0% miner fee'):tr('抽水以项目说明为准','See release for fees');
  $('meta').textContent=active.name+version+'　·　'+active.gpu+'　·　'+fee;
  $('wallet').hidden=isHive;
  $('sheetCode').hidden=$('sheet').hidden=!isHive||!available;
  $('manual').hidden=isHive||active.id==='rgminer';
  $('command').hidden=isHive;
  $('notes').hidden=true;
  clearDownload();
  const note=message=>{$('notes').textContent=message;$('notes').hidden=false;};
  if(isHive){
    if(available){
      prepareSheet();
      instructions(tr('如何导入飞行表','Import a flight sheet'),[
        [tr('添加 PRL 钱包','Add a PRL wallet'),tr('打开 HiveOS，在矿场的钱包中添加 PRL 收款地址。','Open Wallets in your HiveOS farm and add a PRL payout address.')],
        [tr('导入飞行表','Import the JSON file'),tr('在「飞行表」中导入下载的 JSON，选择刚添加的钱包。','Import the downloaded JSON under Flight Sheets and choose that wallet.')],
        [tr('应用到矿机','Apply to your rig'),tr('选中矿机，点击飞行表旁的火箭图标启动挖矿。','Select your worker and click the rocket beside its flight sheet.')]
      ]);
    }else{
      note(active.hiveos?tr('飞行表加载失败，请刷新重试。','Could not load the flight sheet. Reload to try again.'):tr('此矿工暂无可用的 HiveOS 飞行表，请改选 Linux、Windows 或其他矿工。','No HiveOS sheet available for this miner. Choose Linux, Windows or another miner.'));
      instructions(tr('可用的飞行表','Available flight sheets'),[
        ['PF Miner',tr('选择上方的 PF Miner 标签，下载官方飞行表。','Select the PF Miner tab to download its flight sheet.')],
        [tr('第三方矿工','Third-party miners'),miners.slice(1).filter(m=>sheetData.has(m.id)).map(m=>m.name).join(', ')]
      ]);
    }
    return;
  }
  $('release').href=os==='docker'?'https://hub.docker.com/r/pearlfortune/pearl-miner':active.url;
  $('release').querySelector('span').textContent=os==='docker'?tr('查看 Docker 镜像','View Docker image'):
    tr('下载 ','Download ')+active.name+version;
  const win=os==='windows',docker=os==='docker';
  const bundled=active.linux.startsWith('wget ');
  const platform=win?'Windows':docker?'Docker':'Linux';
  $('cmdtype').textContent=platform+' · '+(win?'CMD':docker?'Docker CLI':'Shell');
  if(active.id==='rgminer'){
    note(tr('原 RGMiner 发布页已无法访问。仅供已安装用户参考，请核对程序文件名。','The original RGMiner release is unavailable. Use only with an existing installation. Check the executable name.'));
  }else if(active.id==='bzminer'){
    note(tr('请按硬件调整 NVIDIA、AMD 和 Intel 开关。','Adjust the NVIDIA, AMD and Intel switches to match your hardware.'));
  }else if(active.id==='onezerominer'){
    note(tr('RTX 30、40、50 系使用延迟超频时，请添加 --kernel 2。','Use --kernel 2 with delayed overclocking on RTX 30, 40 and 50 cards.'));
  }
  const ready=docker?['NVIDIA Container Toolkit',tr('先安装 Docker 和 NVIDIA 容器工具。','Install Docker and the NVIDIA runtime.'),toolkit,tr('安装指南','Installation')]:
    active.id==='rgminer'?[tr('打开安装目录','Open the miner directory'),tr('在已有的 RGMiner 目录中打开终端。','Open a terminal where RGMiner is installed.')]:
    win?[tr('下载并解压','Download and extract'),tr('下载 Windows 压缩包，在解压目录打开命令提示符。','Download the Windows ZIP and open Command Prompt in the extracted directory.')]:
    bundled?[tr('准备 Linux 终端','Open a Linux terminal'),tr('下面的命令已包含下载步骤，选择可写目录运行。','The command includes the download. Run it in a writable directory.')]:
    [tr('下载并解压','Download and extract'),tr('在解压后的 Linux 矿工目录打开终端。','Open a terminal in the extracted Linux miner folder.')];
  instructions(tr('如何在 '+platform+' 上启动','Start on '+platform),[
    ready,
    [tr('填写收款地址','Enter a payout address'),tr('输入公开的 PRL 地址，或复制后自行替换占位符。','Enter a public PRL address or replace the placeholder after copying.')+(win?tr('将 rig01 改为矿机名。',' Replace rig01 with your rig name.'):'')],
    [tr('运行命令','Run the command'),docker?tr('启动后用 docker logs -f pearl-miner 查看日志。','Use docker logs -f pearl-miner to view the log.'):tr('复制下方命令到终端运行，保持终端开启。','Run the command below. Keep the terminal open.')]
  ]);
  updateCommand();
}
let timer;
function notify(message){
  $('toast').textContent=message;
  clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2100);
}
async function copy(text,button){
  try{
    await navigator.clipboard.writeText(text);
  }catch{
    const box=document.createElement('textarea');
    box.value=text;box.style.position='fixed';box.style.left='-1000px';
    button.parentNode.append(box);box.select();
    let ok=false;
    try{ok=document.execCommand('copy');}finally{box.remove();button.focus();}
    if(!ok){window.prompt(tr('请手动复制','Copy manually'),text);return;}
  }
  notify(tr('已复制到剪贴板','Copied to clipboard'));
}
$('theme').onclick=()=>{dark=!dark;pref('theme',dark?'dark':'light');theme();};
$('lang').onclick=()=>{en=!en;pref('lang',en?'en':'zh');translate();render();};
$('address').oninput=updateCommand;
$('region').onchange=render;
$('miner').onchange=render;
$('copyHost').onclick=()=>copy($('host').textContent,$('copyHost'));
$('copySheet').onclick=()=>copy($('json').textContent,$('copySheet'));
$('copyJson').onclick=()=>copy($('json').textContent,$('copyJson'));
$('toggleJson').onclick=()=>$('toggleJson').setAttribute('aria-expanded',$('sheetCode').classList.toggle('open'));
$('copyCmd').onclick=()=>copy($('cmd').textContent,$('copyCmd'));
modes.forEach(b=>b.onclick=()=>{
  official=b.dataset.mode==='official';
  if(!official&&os==='docker')os='linux';
  changeRoute();
});
osLinks.forEach(a=>a.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();os=a.dataset.os;changeRoute();
});
function route(){
  readRoute();render();
  if(location.hash==='#faq-merge'){
    const item=$('answers').lastElementChild;
    item.open=true; item.scrollIntoView();
  }else if(location.hash==='#faq')window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
async function load(){
  translate();readRoute();
  const res=await fetch('miners.json');
  if(!res.ok)throw Error(res.status);
  const list=await res.json();
  const files=await Promise.allSettled(list.filter(m=>m.hiveos).map(async m=>{
    const response=await fetch('hiveos/'+m.id+'.json');
    if(!response.ok)throw Error(m.name);
    const data=await response.text();
    const item=JSON.parse(data).items[0];
    if(item.coin!=='PRL'||item.miner_config.url!=='global.pearlfortune.org:443'||!item.miner_config.install_url.startsWith('https://github.com/'))throw Error(m.name);
    sheetData.set(m.id,data);
  }));
  for(const f of files)if(f.status==='rejected')console.warn('Sheet unavailable',f.reason);
  miners=list;
  for(const m of miners.slice(1))$('miner').add(new Option(m.name,m.id));
  route();
}
load().catch(err=>{
  console.error(err);
  $('notes').textContent=tr('加载失败，请刷新或打开使用文档。','Could not load settings. Reload or open the guide.');
  $('notes').hidden=false;
  $('sheet').hidden=true;
});
