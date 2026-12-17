# PF Miner 挖矿软件

[English](./README.md) | 简体中文

NVIDIA 显卡挖矿软件，支持 Linux、Windows、HiveOS 和 Docker。

**连 PF 矿池，软件抽水 0%！**

## 下载

- [Linux / HiveOS](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz)
- [Windows](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)
- [Docker](https://hub.docker.com/r/pearlfortune/pearl-miner)
- [所有版本](https://github.com/pearlfortune/pearl-miner/releases)

## 算法和抽水

- 第一列：连 PF 矿池
- 第二列：连其他矿池

```text
[0.00%]   [1.00%]   pearlhash   PRL
[0.00%]   [2.00%]   quantus     QTC
[  -  ]   [1.00%]   proxima     PROX
```

## 启动

**[打开命令生成器](https://xiaoliuxiao6.github.io/pf-readme-test/)**：选币种、系统和矿池，填地址，直接复制命令。

```sh
# PRL
"$(./pick-miner.sh)" --proxy global.pearlfortune.org:443 --address YOUR_PRL_ADDRESS

# QTC
"$(./pick-miner.sh)" --algorithm quantus --proxy quantus.pearlfortune.org:7000 --address YOUR_QTC_ADDRESS

# PROX
"$(./pick-miner.sh)" --algorithm proxima --proxy fast-hk1.innovlab.cc:19701 --address YOUR_PROX_ADDRESS
```

以上是 Linux 命令，其他系统见[安装和启动](./docs/start.zh-CN.md)。

## 支持的显卡

- RTX 50 / 40 / 30 / 20 系
- CMP
- Tesla V100 和更新的数据中心卡
- GTX 16 / 10 系，只能挖 QTC

RTX 50 系需要 575 或更高的驱动。

## 文档

- [安装和启动](./docs/start.zh-CN.md)
- [全部参数](./docs/options.zh-CN.md)
- [QTC 教程](./QUANTUS.zh-CN.md)
- [连其他矿池](./docs/other-pools.zh-CN.md)
- [PF 矿池地址和手续费](./docs/pool.zh-CN.md)
- [各显卡算力](./docs/hashrate.zh-CN.md)
- [省电设置](./docs/power-save.zh-CN.md)
- [用其他软件连 PF 矿池](./docs/other-miners.zh-CN.md)
- [没装过，电脑上却有它](./docs/not-installed.zh-CN.md)

## 支持

- [矿池网站](https://pearlfortune.org/)
- [Discord](https://discord.gg/s6Hpcer4rK)
- [GitHub Issues](https://github.com/pearlfortune/pearl-miner/issues)
