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

| 算法 | 币种 | 连 PF 矿池 | 连其他矿池 | 启动命令 |
| --- | --- | --- | --- | --- |
| pearlhash | PRL | **0%** | 1% | [现成命令](./docs/pearlhash.zh-CN.md) |
| quantus | QTC | **0%** | 2% | [现成命令](./docs/quantus.zh-CN.md) |
| proxima | PROX | — | 1% | [现成命令](./docs/proxima.zh-CN.md) |

点进去选矿池，Linux、HiveOS、Windows、Docker 的命令都有，直接复制。

## 超频参数

| 参数 | 作用 |
| --- | --- |
| `--gpu-plimit W` | 功耗上限 |
| `--gpu-cclock MHz` | 锁核心频率 |
| `--gpu-coffset MHz` | 核心频率偏移，可以是负数 |
| `--gpu-mclock MHz` | 锁显存频率 |
| `--gpu-moffset MHz` | 显存频率偏移，可以是负数 |
| `--gpu-fan %` | 固定风扇转速，0 到 100 |
| `--power-save 1-3` | 省电模式，见[省电设置](./docs/power-save.zh-CN.md) |

- 写一个值，所有显卡都用它。
- 每张卡不同：按显卡顺序用逗号隔开，`*` 表示这张卡不动。
- 只能在 Linux 上用，要 root。Windows 和挖 PROX 时不能用。
- HiveOS 上请在 HiveOS 的超频设置里调，不要两边同时设。

```sh
# 所有卡：功耗 250 W，锁核心 2900 MHz，偏移 +600
--gpu-plimit 250 --gpu-cclock 2900 --gpu-coffset 600

# 每张卡不同：第 1 张不动，第 2、3 张分别锁 2540、1800 MHz
--gpu-cclock '*,2540,1800'

# 省电 2 档
--power-save 2
```

接在启动命令后面即可。

<details>
<summary>写进配置文件</summary>

```toml
[overclock]
power_limit_w = [250]
core_clock_mhz = [2900]
core_offset_mhz = [600]
```

完整写法见[全部参数](./docs/options.zh-CN.md#配置文件)。

</details>

## 支持的显卡

- RTX 50 / 40 / 30 / 20 系
- CMP
- Tesla V100 和更新的数据中心卡
- GTX 16 / 10 系，只能挖 QTC

RTX 50 系需要 575 或更高的驱动。

## 文档

- [命令生成器](https://xiaoliuxiao6.github.io/pf-readme-test/)：选好币种和矿池，生成命令
- [全部参数](./docs/options.zh-CN.md)
- [PF 矿池地址和手续费](./docs/pool.zh-CN.md)
- [各显卡算力](./docs/hashrate.zh-CN.md)
- [省电设置](./docs/power-save.zh-CN.md)
- [用其他软件连 PF 矿池](./docs/other-miners.zh-CN.md)
- [没装过，电脑上却有它](./docs/not-installed.zh-CN.md)

## 支持

- [矿池网站](https://pearlfortune.org/)
- [Discord](https://discord.gg/s6Hpcer4rK)
- [GitHub Issues](https://github.com/pearlfortune/pearl-miner/issues)
