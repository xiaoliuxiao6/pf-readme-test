<p align="center">
  <img src="./docs/images/banner.svg" alt="PF Miner：NVIDIA 显卡挖矿软件，连 PF 矿池抽水 0%" width="100%">
</p>

<p align="center">
  <b><a href="https://github.com/pearlfortune/pearl-miner/releases/latest">下载 v2.4.7</a></b> ·
  <a href="./docs/hashrate.zh-CN.md">显卡算力</a> ·
  <a href="./docs/options.zh-CN.md">全部参数</a> ·
  <a href="https://discord.gg/s6Hpcer4rK">Discord</a> ·
  <a href="./README.md">English</a>
</p>

<div align="center">

| 币 | 算法 | 连 PF 矿池抽水 | 连其他矿池抽水 | 怎么挖 |
| --- | --- | :---: | :---: | --- |
| **PRL** | `pearlhash` | **0%** | 1% | [看下面](#开始挖矿) |
| **QTC** | `quantus` | **0%** | 2% | [QTC 教程](./QUANTUS.zh-CN.md) |
| **PROX** | `proxima` | 不支持 | 1% | [PROX 命令](./docs/other-pools.zh-CN.md#proximaprox) |

</div>

抽水是软件收的，矿池[另收手续费](./docs/pool.zh-CN.md#矿池手续费prl)。支持 RTX 20 到 50 系、CMP 和 Tesla V100 等数据中心卡，RTX 50 系要 575 或更高的驱动。

## 开始挖矿

把 `YOUR_PRL_ADDRESS` 换成你的 PRL 地址。没有地址，先装 [Pearl 钱包](https://github.com/pearl-research-labs/pearl#install-the-desktop-wallet)。

### Linux

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" --proxy global.pearlfortune.org:443 --address YOUR_PRL_ADDRESS
```

Tesla V100 请把 `"$(./pick-miner.sh)"` 换成 `./miner-cuda12`。关掉终端就会停，要一直跑请放进 `screen`。

### Windows

下载 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) 并解压，在 `start-miner.bat` 里把 `WALLET` 改成你的地址、`WORKER` 改成电脑名，然后双击运行。

### HiveOS

添加 PRL 钱包，导入下面的飞行表，应用到矿机。Tesla V100 要用低于 580 的驱动。

<details>
<summary>展开飞行表</summary>

```json
{
  "name": "PF_Pearl",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "global.pearlfortune.org:443",
        "miner": "pearlfortune",
        "template": "%WAL%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": ""
      },
      "pool_geo": []
    }
  ]
}
```

</details>

### Docker

先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all \
  pearlfortune/pearl-miner:v2.4.7 \
  --proxy global.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker "$(hostname)"
```

## 跑起来是这样

<img src="./docs/images/running.svg" alt="六张 RTX 5060 Ti，每张 110T，合计 660T，下面一行是 accepted=true" width="100%">

<sub>按 6 张 RTX 5060 Ti 的真实运行日志绘制，只保留主要几列。</sub>

出现 `accepted=true`，就是矿池收下了你的份额。到 [pearlfortune.org](https://pearlfortune.org/) 查你的地址，能看到算力和收益。

## 接着看

| 我想 | 看这里 |
| --- | --- |
| 换别的矿池 | [连其他矿池](./docs/other-pools.zh-CN.md) |
| 限功耗、超频 | [超频参数](./docs/options.zh-CN.md#超频linux需要-root) · [省电设置](./docs/power-save.zh-CN.md) |
| 知道断线时会怎样 | [自动换备用矿池](./docs/pool.zh-CN.md#连不上-pf-矿池时) |
| 用别的软件连 PF 矿池 | [其他软件教程](./docs/other-miners.zh-CN.md) |
| 查没装过却在跑的 PF Miner | [清理步骤](./docs/not-installed.zh-CN.md) |

## 遇到问题

- **一启动就退出**：运行 `nvidia-smi`，报错就先修好驱动；不报错就看日志最后几行。
- **没收到 PRL**：满 1 PRL 才支付，先在 [pearlfortune.org](https://pearlfortune.org/) 查余额。
- **杀毒软件报警**：挖矿软件经常被拦截，请只从本页的链接下载。

还没解决，到 [Discord](https://discord.gg/s6Hpcer4rK) 或 [issue](https://github.com/pearlfortune/pearl-miner/issues) 问。
