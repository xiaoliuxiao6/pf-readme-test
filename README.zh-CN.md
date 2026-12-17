# PF Miner

[English](./README.md) | [简体中文](./README.zh-CN.md)

Pearl Fortune 出品的 NVIDIA 显卡矿工，支持 **Pearl（PRL）** 和 **Quantus（QTC）**。

**连接 PF 矿池，矿工抽水 0%。** 也支持三方 Pearl 矿池，抽水 1%。

[下载](https://github.com/pearlfortune/pearl-miner/releases/latest) · [矿池网站](https://pearlfortune.org/) · [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) · [Discord](https://discord.gg/s6Hpcer4rK)

## 我该看哪一页？

| 你想做什么 | 矿工抽水 | 看这里 |
| --- | --- | --- |
| 用 PF Miner 在 **PF 矿池**挖 **PRL**（推荐） | **0%** | [快速开始](#快速开始在-pf-矿池挖-prl) |
| 在 **PF 矿池**挖 **QTC** | 用 PF Miner **0%** | [QTC 教程](./QUANTUS.zh-CN.md) |
| 用 PF Miner 连 **Kryptex、Peryn 或 F2Pool** | 1% | [三方矿池](./docs/third-party-pools.zh-CN.md) |
| 用 **SRBMiner、PeakMiner 等其他矿工**连 PF 矿池 | 由该矿工决定 | [第三方矿工](./docs/third-party-miners.zh-CN.md) |

矿工抽水和矿池手续费是两回事。PF 矿池的手续费见 [PF 矿池](./docs/pool.zh-CN.md)。

## 快速开始：在 PF 矿池挖 PRL

你需要一个 PRL 收款地址和一张 NVIDIA 显卡。把 `YOUR_PRL_ADDRESS` 换成你的地址，然后展开对应的系统。

<details name="system" open>
<summary><b>Linux</b></summary>

```sh
wget -c https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

`pick-miner.sh` 会按 NVIDIA 驱动自动选择程序。也可以自己指定：驱动 580 及以上用 `./miner-cuda13`，更低的用 `./miner-cuda12`。

- **RTX 50 系**需要驱动 575 或更高。
- **Tesla V100** 一律用 `./miner-cuda12`。

</details>

<details name="system">
<summary><b>HiveOS</b></summary>

1. 在 HiveOS 里添加 PRL 钱包。
2. 导入下面的飞行表，选择这个钱包。
3. 应用到矿机。程序会按驱动自动选择版本。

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

想连其他矿池？只需要改两个字段，见[各矿池的飞行表](./docs/third-party-pools.zh-CN.md#hiveos-飞行表)。

</details>

<details name="system">
<summary><b>Windows</b></summary>

1. 下载 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) 并解压。
2. 右键 `start-miner.bat`，选择“编辑”，填写 `WALLET`（你的 PRL 地址）和 `WORKER`（矿机名）。
3. 双击 `start-miner.bat`。

矿工退出 5 秒后会自动重启。要停止，关闭窗口或按 `Ctrl+C`。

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

**满足这三点就说明正常：**

1. 日志里列出了你要用的显卡。
2. 日志里出现被接受的份额（accepted shares）。
3. 在 [pearlfortune.org](https://pearlfortune.org/) 能查到你的地址。

日本及附近地区可以试试 `jp.pearlfortune.org:443`。

## 常用参数

| 参数 | 作用 |
| --- | --- |
| `--gpu-devices 0,2` | 只用这几张卡（编号同 `nvidia-smi`）。默认用全部 |
| `--proxy A --proxy B` | 添加备用矿池，按顺序优先 |
| `--socks5 HOST:PORT` | 走 SOCKS5 代理。带账号：`'socks5://USER:PASS@HOST:PORT'` |
| `--tui` | 在终端显示实时面板 |
| `--algorithm quantus` | 挖 QTC，见 [QTC 教程](./QUANTUS.zh-CN.md) |
| `--help` | 查看全部参数 |

**超频（仅 Linux）**

| 参数 | 作用 |
| --- | --- |
| `--gpu-cclock 2900` | 锁核心频率（MHz） |
| `--gpu-mclock 810` | 锁显存频率（MHz）。部分显卡支持 405、810 或 5001 |
| `--gpu-coffset 200` | 核心频率偏移（MHz） |
| `--gpu-moffset 1000` | 显存频率偏移（MHz） |
| `--gpu-plimit 250` | 功耗上限（W） |
| `--power-save 1` | 降低功耗，见[省电设置](./docs/power-save.zh-CN.md) |

表里的数字只是示例，不是推荐值。只写一个值时对所有显卡生效。要分别设置，用逗号隔开，`*` 表示跳过这张卡：`--gpu-cclock '*,2400,2400'`。

HiveOS 上把这些参数填在 **Extra config arguments** 里。

## 常见问题

<details>
<summary><b>挖了矿，但没收到 PRL</b></summary>

1. 看矿工日志里有没有被接受的份额。
2. 打开 [pearlfortune.org](https://pearlfortune.org/)，在“地址”页查询你的地址，再打开账户流水，可以看到已入账和已支付的金额。
3. 有余额但一直没支付，请到 [Discord](https://discord.gg/s6Hpcer4rK) 提问，并附上你的收款地址。

如果你挖的是三方矿池，收益由那家矿池支付。

</details>

<details>
<summary><b>怎么只用其中几张显卡？</b></summary>

加 `--gpu-devices 0,2`，编号与 `nvidia-smi` 显示的一致。也可以按 PCI 地址指定：`--gpu-devices pci:0000:81:00.0`。

</details>

<details>
<summary><b>矿工一启动就退出</b></summary>

- 运行 `nvidia-smi`，如果报错，先修好驱动。
- 在终端里运行同一条命令，看日志最后几行。
- Windows 上请去掉超频参数，矿工在 Windows 上不支持。

</details>

<details>
<summary><b>杀毒软件报警</b></summary>

挖矿软件经常被杀毒软件拦截。请只从[发布页](https://github.com/pearlfortune/pearl-miner/releases)或 [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) 下载，不要使用其他来源的文件。

</details>

<details>
<summary><b>电脑上出现了这个矿工，但不是我装的</b></summary>

说明可能有人进入过你的电脑。

1. 记下矿工命令行里 `--address` 后面的钱包地址。
2. 结束进程、删除文件，再检查开机启动项和计划任务（Linux 看 cron 和 systemd）。
3. 修改密码，删除不认识的 SSH 公钥，更新系统。
4. 到 [Discord](https://discord.gg/s6Hpcer4rK) 或 [issue](https://github.com/pearlfortune/pearl-miner/issues) 举报这个钱包地址。

</details>

## 更多文档

- [PF 矿池](./docs/pool.zh-CN.md)：地址、手续费、PPS 和 PPLNS
- [三方矿池](./docs/third-party-pools.zh-CN.md)：用 PF Miner 连 Kryptex、Peryn、F2Pool
- [第三方矿工](./docs/third-party-miners.zh-CN.md)：用其他矿工连 PF 矿池
- [QTC 教程](./QUANTUS.zh-CN.md)
- [省电设置](./docs/power-save.zh-CN.md)
- [算力参考](./docs/hashrate.zh-CN.md)
