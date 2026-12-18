# PF Miner 挖矿软件

[English](./README.md) | 简体中文

**[矿池网站](https://pearlfortune.org/)** · **[Discord](https://discord.gg/s6Hpcer4rK)** · **[报告问题](https://github.com/pearlfortune/pearl-miner/issues)**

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

点进去选矿池，Linux、HiveOS、Windows、Docker 的命令都有，直接复制。PF 矿池的地址和手续费也在里面。

## 超频参数

| 参数 | 作用 |
| --- | --- |
| `--gpu-plimit W` | 功耗上限 |
| `--gpu-cclock MHz` | 锁核心频率 |
| `--gpu-coffset MHz` | 核心频率偏移，可以是负数 |
| `--gpu-mclock MHz` | 锁显存频率 |
| `--gpu-moffset MHz` | 显存频率偏移，可以是负数 |
| `--gpu-fan %` | 固定风扇转速，0 到 100 |
| `--power-save 0-3` | 省电档位，见下面[省电](#省电) |

- 写一个值，所有显卡都用它。
- 每张卡不同：按显卡顺序用逗号隔开，`*` 表示这张卡不动。
- 只能在 Linux 上用，要 root。Windows 和挖 PROX 时不能用。
- HiveOS 上请在 HiveOS 的超频设置里调，不要两边同时设。

```sh
# 所有卡：功耗 250 W，锁核心 2900 MHz，偏移 +600
--gpu-plimit 250 --gpu-cclock 2900 --gpu-coffset 600

# 每张卡不同：第 1 张不动，第 2、3 张分别锁 2540、1800 MHz
--gpu-cclock '*,2540,1800'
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

### 省电

显卡有 5 项隐藏的驱动设置，调低后挖矿更省电，主要对 RTX 50 系有效。软件启动时写入，退出时恢复。只在 Linux x86_64、驱动 595 / 610 / 615 / 620 上生效。

```sh
--power-save 1
```

| 档位 | 作用 |
| --- | --- |
| `1` | 只写低风险的几项（不动核心电压）。建议从这一档开始。 |
| `2` | 1 档基础上再加一点核心电压偏移。省得更多，但已经超到极限的卡可能挂掉。 |
| `3` | 目前与 2 档相同。 |
| `0` | 这张卡不动。 |

实测 RTX 50 系省电约 2% 到 7%，算力基本不变。

<details>
<summary><b>实测数据</b></summary>

2 档实测（锁核心频率 + 核心偏移，显存锁 810 MHz，每项 30 分钟）：

| 显卡 | 设置 | 功耗 | 算力 |
| --- | --- | --- | --- |
| RTX 5080 | 250 W / 锁 2900 / +600 | 240.4 → 222.5 W（−7.4%） | +0.05% |
| RTX 5070 Ti | 250 W / 锁 3050 / +500 | 240.7 → 225.4 W（−6.4%） | −0.1% |
| RTX 5060 | 125 W / 锁 3090 / +550 | 118.7 → 114.2 W（−3.8%） | −0.1% |
| RTX 5060 Ti | 150 W / 锁 3010 / +499 | −2.2%（6 张卡） | −0.1% |

</details>

<details>
<summary><b>注意事项</b></summary>

- 其他显卡按 CUDA 计算能力使用通用值，省得很少：RTX 30 / 40 系不到 2%，CMP 50HX 在 140 W 下没有变化。
- 上面的省电数字都是在锁核心频率、加核心偏移的条件下测的。不锁频时，省下的功耗会被显卡拿去自动升频，可能看不出变化。
- RTX 5060 Ti 只在驱动 615 上、且由软件自己把核心锁在 3010 MHz 以下、核心偏移不超过 +499 MHz 时才写入档位。
- 如果某张卡开省电后崩溃，30 分钟内再次启动时，软件会自动给这张卡关掉省电。

</details>

<details>
<summary><b>手动给值（进阶，有挂卡风险）</b></summary>

| 参数 | 设置 | 范围 | 默认 |
| --- | --- | --- | --- |
| `--xbar-ratio` | XBAR 比例 | 0.05 – 1.00 | 0.90（RTX 5080 / 5070 Ti） |
| `--msvdd-vmin-mv` | MSVDD 最低电压（mV） | −500 – 0 | 0 |
| `--xbar-clock-offset-mhz` | XBAR 时钟偏移（MHz） | −1500 – 0 | 0 |
| `--vcore-offset-mv` | 核心电压偏移（mV） | −200 – 0 | 0 |
| `--domain-volt-offset-mv` | 核心以外各时钟域的电压偏移（mV） | −250 – 0 | 0 |

用法和其他超频参数一样：给一个值对所有卡生效，或者按显卡顺序用逗号分隔；`*` 表示这张卡不动。同一张卡上，`--power-save` 不能和表里前四个参数一起用。

```sh
# RTX 5080：锁 2900 MHz +600，手动写入 2 档的值
--gpu-plimit 250 --gpu-cclock 2900 --gpu-coffset 600 \
--xbar-ratio 0.306 --msvdd-vmin-mv -150 --vcore-offset-mv -10
```

- 核心电压偏移风险最大：多压几 mV 就会挂卡（RTX 5080 锁 2900 时 −20 mV 挂过）。每次往下调 5 mV，每一档至少跑 30 分钟。
- 超出测试范围的值照样写入，日志里会有一条 `hidden_power_untested` 警告。
- HiveOS 上把这些参数填在飞行表的 **Extra config arguments** 里。

</details>

## 文档

- [命令生成器](https://xiaoliuxiao6.github.io/pf-readme-test/)：选好币种和矿池，生成命令
- [全部参数](./docs/options.zh-CN.md)
- [各显卡算力](./docs/hashrate.zh-CN.md)
- [用其他软件连 PF 矿池](./docs/other-miners.zh-CN.md)
- [没装过，电脑上却有它](./docs/not-installed.zh-CN.md)
