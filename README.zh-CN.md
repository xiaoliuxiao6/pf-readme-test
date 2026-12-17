<div align="center">

# PF Miner

NVIDIA 显卡挖矿软件，支持 Pearl、Quantus 和 Proxima

**[下载 v2.4.7](https://github.com/pearlfortune/pearl-miner/releases/latest)** · [全部参数](./docs/options.zh-CN.md) · [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) · [Discord](https://discord.gg/s6Hpcer4rK) · [English](./README.md)

</div>

## 支持的币和抽水

| 币 | 算法 | 连 PF 矿池 | 连其他矿池 |
| --- | --- | :---: | :---: |
| Pearl（PRL） | `pearlhash` | **0%** | 1% |
| Quantus（QTC） | `quantus` | **0%** | 2% |
| Proxima（PROX） | `proxima` | 不支持 | 1% |

支持 RTX 20 到 50 系、CMP 和 Tesla V100 等数据中心卡。RTX 50 系需要 575 或更高的驱动。

## 开始挖矿

下面以 PF 矿池挖 PRL 为例，把 `YOUR_PRL_ADDRESS` 换成你的地址。没有地址，先装 [Pearl 钱包](https://github.com/pearl-research-labs/pearl#install-the-desktop-wallet)。

### Linux

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" --proxy global.pearlfortune.org:443 --address YOUR_PRL_ADDRESS
```

Tesla V100 请把 `"$(./pick-miner.sh)"` 换成 `./miner-cuda12`。

### Windows

1. 下载 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) 并解压
2. 编辑 `start-miner.bat`，把 `WALLET` 改成你的地址
3. 双击 `start-miner.bat`

### HiveOS

添加 PRL 钱包，导入飞行表，应用到矿机。Tesla V100 要用低于 580 的驱动。

<details>
<summary>飞行表</summary>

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

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all \
  pearlfortune/pearl-miner:v2.4.7 \
  --proxy global.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker rig01
```

## 其他币和矿池

挖 QTC 或 PROX，换成下面的启动命令：

```sh
# QTC，PF 矿池
"$(./pick-miner.sh)" --algorithm quantus \
  --proxy quantus.pearlfortune.org:7000 --address YOUR_QTC_ADDRESS

# PROX，InnovLab 矿池
"$(./pick-miner.sh)" --algorithm proxima \
  --proxy fast-hk1.innovlab.cc:19701 --address YOUR_PROX_ADDRESS
```

挖 PRL 想换矿池，只改 `--proxy`：

| 矿池 | `--proxy` |
| --- | --- |
| PF 矿池 | `global.pearlfortune.org:443` |
| PF 矿池（日本） | `jp.pearlfortune.org:443` |
| Kryptex | `stratum+ssl://prl.kryptex.network:8048` |
| Peryn | `stratum+ssl://pool.peryn.ai:3443` |
| F2Pool | `stratum+tcp://pearl.f2pool.com:5500`，地址填 F2Pool 账号 |

详细教程：[QTC](./QUANTUS.zh-CN.md) · [其他矿池的 HiveOS 飞行表](./docs/other-pools.zh-CN.md)

## 常用参数

| 参数 | 作用 |
| --- | --- |
| `--worker rig01` | 矿机名 |
| `--gpu-devices 0,2` | 只用这几张卡 |
| `--gpu-plimit 250` | 功耗上限（W） |
| `--gpu-cclock 2900` | 锁核心频率（MHz） |
| `--gpu-coffset 200` | 核心频率偏移（MHz） |
| `--gpu-mclock 810` | 锁显存频率（MHz） |
| `--power-save 1` | 省电，1 到 3 档 |

功耗、频率和省电只支持 Linux，需要 root。每张卡设不同的值，用逗号隔开。数字只是示例。

[全部参数](./docs/options.zh-CN.md)

## 确认在挖

日志里出现 `accepted=true`，就是矿池接受了你的份额。连 PF 矿池时，在 [pearlfortune.org](https://pearlfortune.org/) 查你的地址，可以看到算力和收益。

## 矿池断线时

软件会自动换到备用矿池，恢复后再切回来。挖 PRL 时，备用的是 PF 矿池（抽水 0%）和 Kryptex（抽水 1%），那段时间的收益用同一个地址在备用矿池查。

## 常见问题

**一启动就退出？** 先运行 `nvidia-smi`，报错就先修好驱动。不报错就看日志最后几行。

**没收到 PRL？** 满 1 PRL 才会支付，先在 [pearlfortune.org](https://pearlfortune.org/) 查余额。日志里换过矿池的话，也去那家查一下。

**杀毒软件报警？** 挖矿软件经常被拦截。请只从本页的链接下载。

## 更多

[各显卡算力](./docs/hashrate.zh-CN.md) · [省电设置](./docs/power-save.zh-CN.md) · [PF 矿池手续费](./docs/pool.zh-CN.md) · [用其他软件连 PF 矿池](./docs/other-miners.zh-CN.md) · [更新记录](https://github.com/pearlfortune/pearl-miner/releases)
