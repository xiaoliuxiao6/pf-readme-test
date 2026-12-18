# 安装和启动

[English](./start.md) | [简体中文](./start.zh-CN.md)　·　[返回首页](../README.zh-CN.md)

支持 NVIDIA RTX 20 至 50 系、CMP、Tesla V100 和更新的数据中心显卡。RTX 50 系需要 575 或更新的驱动。

下面以 PF 矿池挖 PRL 为例。把 `YOUR_PRL_ADDRESS` 换成你的 PRL 地址。还没有地址？可以用官方[网页钱包](https://compute.pearlresearch.ai/)或[电脑钱包](https://github.com/pearl-research-labs/pearl/releases?q=pearl-wallet&expanded=true#release-pearl-wallet-v3.0.0)创建，也可以用交易所的 PRL 充值地址。

## Linux

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" --proxy global.pearlfortune.org:443 --address YOUR_PRL_ADDRESS
```

Tesla V100 请把 `"$(./pick-miner.sh)"` 换成 `./miner-cuda12`。关掉终端就会停，要一直跑请放进 `screen`。

## Windows

下载 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) 并解压，在 `start-miner.bat` 里把 `WALLET` 改成你的地址、`WORKER` 改成电脑名，然后双击运行。

## HiveOS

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

## Docker

先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all \
  pearlfortune/pearl-miner:v2.4.7 \
  --proxy global.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker "$(hostname)"
```

## 跑起来是这样

<img src="./images/running.svg" alt="六张 RTX 5060 Ti，每张 110T，合计 660T，下面一行是 accepted=true" width="100%">

<sub>按 6 张 RTX 5060 Ti 的真实运行日志绘制，只保留主要几列。</sub>

出现 `accepted=true`，就是矿池收下了你的份额。到 [pearlfortune.org](https://pearlfortune.org/) 查你的地址，能看到算力和收益。

日志里的 `DEVFEE` 显示当前软件抽水。Docker 用户可以运行 `docker logs -f pearl-miner` 查看日志。

## 挖其他币、换矿池

[PRL 启动命令](./pearlhash.zh-CN.md) · [QTC 启动命令](./quantus.zh-CN.md) · [PROX 启动命令](./proxima.zh-CN.md) · [其他矿池飞行表](./other-pools.zh-CN.md)

## 矿池断开时

默认断开约 60 秒后切换到备用矿池，主矿池恢复后切回。可重复指定 `--proxy` 设置备用矿池。挖 PRL 时，软件会尝试 PF Pool 的其他线路和 Kryptex。切到 Kryptex 后软件抽水为 1%，这段收益在 Kryptex 查询。

## 遇到问题

- **一启动就退出**　运行 `nvidia-smi` 检查驱动，查看终端最后几行日志，确认显卡没有被其他程序占用。Windows 请移除超频参数。
- **没收到 PRL**　确认日志里有 `accepted=true`，再到实际接收份额的矿池查询。[PF Pool 收益与支付](./pool.zh-CN.md)
- **杀毒软件报警**　请核对下载来源，只从 [GitHub Releases](https://github.com/pearlfortune/pearl-miner/releases) 或 [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) 获取软件。

如果你没有安装过 PF Miner，请查看[处理步骤](./not-installed.zh-CN.md)。

还没解决，可以到 [Discord](https://discord.gg/s6Hpcer4rK) 或 [GitHub Issues](https://github.com/pearlfortune/pearl-miner/issues) 提问。
