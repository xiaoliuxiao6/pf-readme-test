# PF Miner

[English](./README.md) | [简体中文](./README.zh-CN.md)

NVIDIA 显卡挖矿软件，支持 **Pearl（PRL）**、**Quantus（QTC）** 和 **Proxima（PROX）**。

**连 PF 矿池，软件抽水 0%。**

[下载](https://github.com/pearlfortune/pearl-miner/releases/latest) · [矿池网站](https://pearlfortune.org/) · [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) · [Discord](https://discord.gg/s6Hpcer4rK)

## 支持的币和软件抽水

| 币（算法） | 参数 | 连 PF 矿池 | 连其他矿池 | 教程 |
| --- | --- | --- | --- | --- |
| **PRL**（Pearlhash） | 默认 | **0%** | 1% | [快速开始](#快速开始在-pf-矿池挖-prl) · [连其他矿池](./docs/other-pools.zh-CN.md) |
| **QTC**（Quantus） | `--algorithm quantus` | **0%** | 2% | [QTC 教程](./QUANTUS.zh-CN.md) |
| **PROX**（Proxima） | `--algorithm proxima` | 不支持 | 1% | [Proxima](./docs/other-pools.zh-CN.md#proximaprox) |

这里是软件抽水，矿池另外收手续费，见 [PF 矿池手续费](./docs/pool.zh-CN.md)。实际抽水以启动时日志里的 `DEVFEE` 一行为准。

## 快速开始：在 PF 矿池挖 PRL

你需要一张 NVIDIA 显卡和一个 PRL 地址。还没有地址，就安装 [Pearl 官方钱包](https://github.com/pearl-research-labs/pearl#install-the-desktop-wallet)，新建钱包后复制地址，以 `prl1` 开头。

把下面的 `YOUR_PRL_ADDRESS` 换成你的地址。**点开你的系统：**

<details name="system">
<summary><b>Linux</b></summary>

**Tesla V100**：把 `pick-miner.sh` 那一行换成 `./miner-cuda12 \`，另一个程序不支持这张卡。

```sh
wget -c https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

`pick-miner.sh` 会按你的系统自动选择程序。自己指定时，驱动 580 及以上、并且系统是 Ubuntu 22.04 或更新，用 `./miner-cuda13`，其他情况用 `./miner-cuda12`。RTX 50 系需要驱动 575 或更高。

**想要退出后自动重启**：在 `start.sh` 里填好 `WALLET_ADDRESS`，运行 `./start.sh`，软件退出 5 秒后会自动重启。

</details>

<details name="system">
<summary><b>HiveOS</b></summary>

1. 在 HiveOS 里添加 PRL 钱包。
2. 导入下面的飞行表，选择这个钱包。
3. 应用到矿机，程序会自动选择。Tesla V100 请用 580 以下的驱动。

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

想连其他矿池？只需要改两个字段，见[各矿池的飞行表](./docs/other-pools.zh-CN.md#hiveos-飞行表)。

</details>

<details name="system">
<summary><b>Windows</b></summary>

1. 下载 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) 并解压。
2. 右键 `start-miner.bat`，选择“编辑”，填写 `WALLET`（你的 PRL 地址）和 `WORKER`（矿机名）。
3. 双击 `start-miner.bat`。

RTX 50 系请先安装最新的 NVIDIA 驱动。

软件退出 5 秒后会自动重启。要停止，关闭窗口或按 `Ctrl+C`。

手动运行：

```bat
miner.exe --proxy global.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker rig01
```

</details>

<details name="system">
<summary><b>Docker</b></summary>

```sh
docker run -d \
  --name pearl-miner \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.7 \
  --proxy global.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"

docker logs -f pearl-miner
```

镜像在 [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner)。

</details>

**怎么确认在挖？** 日志里会出现这样的行，`accepted=true` 表示矿池接受了你的份额：

```text
level=INFO component=rpc event=submit.ack id=304 accepted=true outcome=accepted
```

再到 [pearlfortune.org](https://pearlfortune.org/) 查询你的地址，可以看到矿机和收益。

日本及附近地区可以改用 `jp.pearlfortune.org:443`。

## 常用参数

| 参数 | 作用 |
| --- | --- |
| `--gpu-devices 0,2` | 只用这几张卡（编号同 `nvidia-smi`）。默认用全部 |
| `--proxy A --proxy B` | 添加备用矿池，按顺序优先 |
| `--socks5 HOST:PORT` | 走 SOCKS5 代理。带账号：`'socks5://USER:PASS@HOST:PORT'` |
| `--tui` | 在终端显示实时面板 |
| `--algorithm quantus` | 挖 QTC，见 [QTC 教程](./QUANTUS.zh-CN.md) |
| `--help` | 查看全部参数 |

<details>
<summary><b>超频（进阶，仅 Linux）</b></summary>

| 参数 | 作用 |
| --- | --- |
| `--gpu-cclock 2900` | 锁核心频率（MHz） |
| `--gpu-mclock 810` | 锁显存频率（MHz）。部分显卡支持 405、810 或 5001 |
| `--gpu-coffset 200` | 核心频率偏移（MHz） |
| `--gpu-moffset 1000` | 显存频率偏移（MHz） |
| `--gpu-plimit 250` | 功耗上限（W） |
| `--power-save 1` | 降低功耗，见[省电设置](./docs/power-save.zh-CN.md) |

表里的数字只是示例，不是推荐值。只写一个值时对所有显卡生效。要分别设置，用逗号隔开，`*` 表示跳过这张卡：`--gpu-cclock '*,2400,2400'`。

使用这些参数需要 root 权限。HiveOS 上填在 **Extra config arguments** 里。

</details>

## 常见问题

<details>
<summary><b>挖了矿，但没收到 PRL</b></summary>

1. 看软件日志里有没有被接受的份额。
2. 打开 [pearlfortune.org](https://pearlfortune.org/)，在“地址”页查询你的地址，再打开账户流水，可以看到已入账和已支付的金额。
3. 有余额但一直没支付，请到 [Discord](https://discord.gg/s6Hpcer4rK) 提问，并附上你的收款地址。

如果你挖的是其他矿池，收益由那家矿池支付。如果日志显示切到过备用矿池，也去那家矿池查一下。

</details>

<details>
<summary><b>怎么只用其中几张显卡？</b></summary>

加 `--gpu-devices 0,2`，编号与 `nvidia-smi` 显示的一致。也可以按 PCI 地址指定：`--gpu-devices pci:0000:81:00.0`。

</details>

<details>
<summary><b>软件一启动就退出</b></summary>

- 运行 `nvidia-smi`，如果报错，先修好驱动。
- 在终端里运行同一条命令，看日志最后几行。
- 确认这些显卡上没有别的挖矿软件在跑。
- Windows 上请去掉超频参数，软件在 Windows 上不支持。

</details>

<details>
<summary><b>杀毒软件报警</b></summary>

挖矿软件经常被杀毒软件拦截。请只从[发布页](https://github.com/pearlfortune/pearl-miner/releases)或 [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) 下载，不要使用其他来源的文件。

</details>

<details>
<summary><b>电脑上出现了这个软件，但不是我装的</b></summary>

说明可能有人进入过你的电脑。

1. 记下软件命令行里 `--address` 后面的钱包地址。
2. 结束进程、删除文件，再检查开机启动项和计划任务（Linux 看 cron 和 systemd）。
3. 修改密码，删除不认识的 SSH 公钥，更新系统。
4. 到 [Discord](https://discord.gg/s6Hpcer4rK) 或 [issue](https://github.com/pearlfortune/pearl-miner/issues) 举报这个钱包地址。

</details>

## 更多文档

- [PF 矿池地址和手续费](./docs/pool.zh-CN.md)
- [省电设置](./docs/power-save.zh-CN.md)
- [算力参考](./docs/hashrate.zh-CN.md)
- [用其他挖矿软件连 PF 矿池](./docs/other-miners.zh-CN.md)
