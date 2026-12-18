// 教程页:给每个代码块加复制按钮
const zh = document.documentElement.lang.startsWith('zh');
const label = zh ? '复制' : 'Copy';
for (const pre of document.querySelectorAll('.doc pre')) {
  const box = document.createElement('div');
  const btn = document.createElement('button');
  box.className = 'codeBox';
  btn.type = 'button';
  btn.className = 'copyCode';
  btn.textContent = label;
  btn.onclick = async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(pre.innerText); ok = true; }
    catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
    }
    btn.textContent = ok ? (zh ? '已复制' : 'Copied') : (zh ? '已选中，请复制' : 'Selected — copy now');
    setTimeout(() => { btn.textContent = label; }, 2000);
  };
  pre.replaceWith(box);
  box.append(pre, btn);
}
