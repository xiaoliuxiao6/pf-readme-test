# PF Miner

[English](./README.md) | [简体中文](./README.zh-CN.md)

NVIDIA 显卡挖矿软件，可以挖 Pearl（PRL）、Quantus（QTC）和 Proxima（PROX），支持 Linux、Windows、HiveOS 和 Docker。

- **连 PF 矿池，软件抽水 0%**
- 每张卡单独设置频率、功耗和风扇（Linux）
- RTX 50 系可以[省电](./docs/power-save.zh-CN.md)
- 矿池断线，自动换备用矿池
- 一张卡卡死，其他卡继续挖

**[下载 v2.4.7](https://github.com/pearlfortune/pearl-miner/releases/latest)** · [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) · [全部参数](./docs/options.zh-CN.md) · [Discord](https://discord.gg/s6Hpcer4rK)

## 支持的币和软件抽水

| 币 | `--algorithm` | 连 PF 矿池 | 连其他矿池 |
| --- | --- | --- | --- |
| Pearl（PRL） | `pearlhash`（默认） | **0%** | 1% |
| Quantus（QTC） | `quantus` | **0%** | 2% |
| Proxima（PROX） | `proxima` | 不支持 | 1% |

这是软件抽水，矿池另外收手续费。启动日志里的 `DEVFEE` 一行是当前实际的抽水。

## 安装和启动

- **显卡**：NVIDIA RTX 20 / 30 / 40 / 50 系、CMP、Tesla V100 和更新的数据中心卡（[各显卡算力](./docs/hashrate.zh-CN.md)）。GTX 10 / 16 系可以挖 QTC。
- **驱动**：RTX 50 系需要 575 或更高。驱动太旧时，软件会停止并写明需要的版本。
- **系统**：64 位 Linux 或 Windows，或 HiveOS。

下面以在 PF 矿池挖 PRL 为例。把 `YOUR_PRL_ADDRESS` 换成你自己的地址，以 `prl1` 开头。还没有地址，可以用 [Pearl 官方钱包](https://github.com/pearl-research-labs/pearl#install-the-desktop-wallet)新建一个。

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

关掉终端，软件就会停。想一直运行，请放进 `screen` 或 `tmux`。安装包里还有 `start.sh`，软件退出后会自动重启，用之前先在文件里填好 `WALLET_ADDRESS`。

Tesla V100 请把 `"$(./pick-miner.sh)"` 换成 `./miner-cuda12`。

</details>

<details name="system">
<summary><b>Windows</b></summary>

1. 下载 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) 并解压。
2. 右键 `start-miner.bat`，选择“编辑”，把 `WALLET` 改成你的 PRL 地址，`WORKER` 改成这台电脑的名字。
3. 双击 `start-miner.bat`。软件退出后会自动重启。

RTX 50 系请先安装最新的 NVIDIA 驱动。

</details>

<details name="system">
<summary><b>HiveOS</b></summary>

1. 用你的 PRL 地址新建一个钱包。
2. 导入下面的飞行表，选择这个钱包。
3. 应用到矿机。Tesla V100 在这里要用低于 580 的驱动。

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

其他参数填在 **Extra config arguments** 里。

</details>

<details name="system">
<summary><b>Docker</b></summary>

需要先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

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

</details>

## 换币或换矿池

改启动命令里的这两个参数：

| 币和矿池 | `--proxy` | `--address` |
| --- | --- | --- |
| PRL，PF 矿池 | `global.pearlfortune.org:443` | PRL 地址 |
| PRL，Kryptex | `stratum+ssl://prl.kryptex.network:8048` | PRL 地址 |
| PRL，Peryn | `stratum+ssl://pool.peryn.ai:3443` | PRL 地址 |
| PRL，F2Pool | `stratum+tcp://pearl.f2pool.com:5500` | F2Pool 账号名 |
| QTC，PF 矿池 | `quantus.pearlfortune.org:7000` | QTC 地址，以 `qz` 开头 |
| PROX，InnovLab | `fast-hk1.innovlab.cc:19701` | `0x` 加 64 位十六进制 |

挖 QTC 要加 `--algorithm quantus`。挖 PROX 要加 `--algorithm proxima`，并去掉超频参数。

日本及附近地区在 PF 矿池挖 PRL，可以用 `jp.pearlfortune.org:443`。

更多：[其他矿池的 HiveOS 飞行表](./docs/other-pools.zh-CN.md) · [QTC 教程](./QUANTUS.zh-CN.md) · [PF 矿池手续费和支付](./docs/pool.zh-CN.md)

## 常用参数

| 参数 | 作用 |
| --- | --- |
| `--worker NAME` | 矿机名，默认用主机名 |
| `--gpu-devices 0,2` | 只用这几张卡，编号同 `nvidia-smi`。默认全部 |
| `--gpu-cclock 2900` | 锁核心频率（MHz） |
| `--gpu-coffset 200` | 核心频率偏移（MHz） |
| `--gpu-mclock 810` | 锁显存频率（MHz）。405、810、5001 是否可用，看显卡和驱动 |
| `--gpu-plimit 250` | 功耗上限（W） |
| `--power-save 1` | 降低功耗，1 到 3 档 |
| `--socks5 HOST:PORT` | 走 SOCKS5 代理 |
| `--tui` | 显示实时面板 |

频率和功耗参数只在 Linux 上有效，需要 root 权限。只写一个值，对所有显卡生效。要分别设置，按显卡顺序用逗号隔开，`*` 表示跳过：`--gpu-cclock '*,2400,2400'`。表里的数字是示例，不是推荐值。

[全部参数和配置文件](./docs/options.zh-CN.md)

## 确认在正常挖

启动日志会写出算法、矿池和抽水：

```text
  * ALGO     pearlhash
  * POOL     global.pearlfortune.org:443
  * DEVFEE   0%
```

出现 `accepted=true`，表示矿池接受了你的份额：

```text
event=submit.ack id=304 accepted=true outcome=accepted rtt=164ms device=7
```

连 PF 矿池时，在 [pearlfortune.org](https://pearlfortune.org/) 查询你的地址，可以看到矿机、算力和支付记录。

## 备用矿池

多写几个 `--proxy`，按先后顺序使用，都用同一个 `--address`。

```sh
--proxy global.pearlfortune.org:443 --proxy jp.pearlfortune.org:443
```

矿池断开约 60 秒后，软件会换到下一个。第一个矿池恢复后会切回。

用 PRL 地址挖 PRL 时，软件还会自动把 PF 矿池和 Kryptex 依次加在最后备用。这段时间的收益在那个矿池，用同一个地址查询。抽水也按那个矿池算：PF 矿池 0%，Kryptex 1%。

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

连其他矿池时，收益由那家矿池支付。如果日志显示切到过备用矿池，也去那家矿池查一下。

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

- [全部参数](./docs/options.zh-CN.md)
- [省电设置](./docs/power-save.zh-CN.md)
- [各显卡算力](./docs/hashrate.zh-CN.md)
- [PF 矿池手续费和支付](./docs/pool.zh-CN.md)
- [用其他挖矿软件连 PF 矿池](./docs/other-miners.zh-CN.md)
- [更新记录](https://github.com/pearlfortune/pearl-miner/releases)
