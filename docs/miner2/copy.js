// 教程页:给每个代码块加复制按钮
const L = { zh: ['复制', '已复制', '已选中，请复制'], ru: ['Копировать', 'Скопировано', 'Выделено — скопируйте'], en: ['Copy', 'Copied', 'Selected — copy now'] };
const T = L[document.documentElement.lang.slice(0, 2)] || L.en;
const label = T[0];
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
    btn.textContent = ok ? T[1] : T[2];
    setTimeout(() => { btn.textContent = label; }, 2000);
  };
  pre.replaceWith(box);
  box.append(pre, btn);
}
