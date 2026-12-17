# PF Miner

[English](./README.md) | [简体中文](./README.zh-CN.md)

NVIDIA 显卡挖矿软件，支持 Pearl（PRL）、Quantus（QTC）和 Proxima（PROX），可在 Linux、Windows、HiveOS 和 Docker 上运行。

- **连 PF 矿池，软件抽水 0%**
- 矿池断线，自动换备用矿池
- RTX 50 系可以[省电](./docs/power-save.zh-CN.md)

**[下载 v2.4.7](https://github.com/pearlfortune/pearl-miner/releases/latest)** · [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) · [Discord](https://discord.gg/s6Hpcer4rK)

## 支持的币和软件抽水

| 币 | 算法 | PF 矿池 | 其他矿池 |
| --- | --- | --- | --- |
| PRL | `pearlhash` | **0%** | 1% |
| QTC | `quantus` | **0%** | 2% |
| PROX | `proxima` | 不支持 | 1% |

矿池另外收手续费。日志里的 `DEVFEE` 一行是当前的软件抽水。

## 安装和启动

**需要**：NVIDIA RTX 20 到 50 系、CMP、Tesla V100 或更新的数据中心卡。RTX 50 系要用 575 或更高的驱动。

把 `YOUR_PRL_ADDRESS` 换成你的 PRL 地址，以 `prl1` 开头。没有地址，用 [Pearl 官方钱包](https://github.com/pearl-research-labs/pearl#install-the-desktop-wallet)新建一个。

**点开你的系统：**

<details name="system">
<summary><b>Linux</b></summary>

```sh
wget -c https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

保持终端开着，或放进 `screen` 里运行。Tesla V100 请把 `"$(./pick-miner.sh)"` 换成 `./miner-cuda12`。

</details>

<details name="system">
<summary><b>Windows</b></summary>

1. 下载 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) 并解压。
2. 右键 `start-miner.bat`，选择“编辑”，把 `WALLET` 改成你的 PRL 地址，`WORKER` 改成这台电脑的名字。
3. 双击 `start-miner.bat`。

</details>

<details name="system">
<summary><b>HiveOS</b></summary>

1. 用你的 PRL 地址新建一个钱包。
2. 导入下面的飞行表，选择这个钱包。
3. 应用到矿机。Tesla V100 要用低于 580 的驱动。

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

<details name="system">
<summary><b>Docker</b></summary>

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all \
  pearlfortune/pearl-miner:v2.4.7 \
  --proxy global.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

用 `docker logs -f pearl-miner` 看日志。

</details>

## 其他币和矿池

| 币 | 矿池 | `--proxy` | `--address` |
| --- | --- | --- | --- |
| PRL | PF Pool | `global.pearlfortune.org:443` | PRL 地址 |
| PRL | PF Pool（日本） | `jp.pearlfortune.org:443` | PRL 地址 |
| PRL | Kryptex | `stratum+ssl://prl.kryptex.network:8048` | PRL 地址 |
| PRL | Peryn | `stratum+ssl://pool.peryn.ai:3443` | PRL 地址 |
| PRL | F2Pool | `stratum+tcp://pearl.f2pool.com:5500` | F2Pool 账号 |

**QTC**（[各系统教程](./QUANTUS.zh-CN.md)）

```sh
"$(./pick-miner.sh)" --algorithm quantus \
  --proxy quantus.pearlfortune.org:7000 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

**PROX**

```sh
"$(./pick-miner.sh)" --algorithm proxima \
  --proxy fast-hk1.innovlab.cc:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker "$(hostname)"
```

其他矿池的 HiveOS 飞行表在[这里](./docs/other-pools.zh-CN.md)。

## 常用参数

| 参数 | 作用 |
| --- | --- |
| `--worker rig01` | 矿机名 |
| `--gpu-devices 0,2` | 只用这几张卡 |
| `--gpu-cclock 2900` | 锁核心频率（MHz） |
| `--gpu-coffset 200` | 核心频率偏移（MHz） |
| `--gpu-mclock 810` | 锁显存频率（MHz） |
| `--gpu-plimit 250` | 功耗上限（W） |
| `--power-save 1` | 省电 |

后五项只能在 Linux 上用，需要 root。数字只是示例。每张卡分别设置时，用逗号隔开：`2900,2700`。

**[全部参数](./docs/options.zh-CN.md)**

## 怎么确认在挖

```text
* POOL     global.pearlfortune.org:443
* DEVFEE   0%
event=submit.ack id=304 accepted=true outcome=accepted rtt=164ms device=7
```

出现 `accepted=true`，说明矿池已接受。连 PF 矿池时，在 [pearlfortune.org](https://pearlfortune.org/) 查你的地址，能看到算力和支付记录。

## 矿池断线时

断开约 60 秒后，软件会换到备用矿池，恢复后切回。挖 PRL 时，备用依次是 PF 矿池（抽水 0%）和 Kryptex（**抽水 1%**）。这段时间的收益在备用矿池，用同一个 PRL 地址查。想自己指定备用矿池，多写几个 `--proxy`。

## 常见问题

<details>
<summary><b>软件一启动就退出</b></summary>

- 运行 `nvidia-smi`，如果报错，先修好驱动。
- 在终端里运行同一条命令，看日志最后几行。
- 确认这些显卡上没有别的挖矿软件在跑。
- Windows 上请去掉超频参数，软件在 Windows 上不支持。

</details>

<details>
<summary><b>挖了矿，但没收到 PRL</b></summary>

1. 看软件日志里有没有被接受的份额。
2. 打开 [pearlfortune.org](https://pearlfortune.org/)，在“地址”页查询你的地址，再打开账户流水，可以看到已入账和已支付的金额。
3. 有余额但一直没支付，请到 [Discord](https://discord.gg/s6Hpcer4rK) 提问，并附上你的收款地址。

如果你挖的是其他矿池，收益由那家矿池支付。如果日志显示切到过备用矿池，也去那家矿池查一下。

</details>

<details>
<summary><b>杀毒软件报警</b></summary>

挖矿软件经常被杀毒软件拦截。请只从[发布页](https://github.com/pearlfortune/pearl-miner/releases)或 [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) 下载，不要使用其他来源的文件。

</details>

没装过 PF Miner，电脑上却有它？[看怎么处理](./docs/not-installed.zh-CN.md)。

## 更多

[各显卡算力](./docs/hashrate.zh-CN.md) · [PF 矿池手续费和支付](./docs/pool.zh-CN.md) · [用其他软件连 PF 矿池](./docs/other-miners.zh-CN.md) · [更新记录](https://github.com/pearlfortune/pearl-miner/releases)
