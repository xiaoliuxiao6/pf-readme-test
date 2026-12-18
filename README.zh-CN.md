# PF Miner 挖矿软件

[English](./README.md) | 简体中文

**[下载](https://github.com/pearlfortune/pearl-miner/releases)** · **[命令生成器](https://xiaoliuxiao6.github.io/pf-readme-test/)** · **[显卡算力](./docs/hashrate.zh-CN.md)** · **[矿池网站](https://pearlfortune.org/)** · **[Discord](https://discord.gg/s6Hpcer4rK)**

NVIDIA 显卡挖矿软件，挖 Pearl（PRL）、Quantus（QTC）和 Proxima（PROX），支持 Linux、Windows、HiveOS 和 Docker。

**连 PF 矿池，软件抽水 0%！**

## 算法和抽水

| 算法 | 币种 | 连 PF 矿池 | 连其他矿池 | 启动命令 |
| --- | --- | --- | --- | --- |
| pearlhash | PRL | **0%** | 1% | [PF 矿池、F2Pool、Kryptex、Peryn](./docs/pearlhash.zh-CN.md) |
| quantus | QTC | **0%** | 2% | [PF 矿池](./docs/quantus.zh-CN.md) |
| proxima | PROX | — | 1% | [innovlab](./docs/proxima.zh-CN.md) |

## 参数

### 常用

| 参数 | 作用 |
| --- | --- |
| `-a`, `--algorithm NAME` | `pearlhash`、`quantus` 或 `proxima`。不写时，QTC 地址自动用 `quantus`，其他用 `pearlhash` |
| `--proxy POOL` | 矿池地址。备用矿池用逗号隔开，或者多写几个 `--proxy` |
| `--address ADDRESS` | 收款地址或矿池账号 |
| `--worker NAME` | 矿机名，默认用主机名 |
| `--gpu-devices LIST` | 用哪些显卡，默认 `all`；填 `nvidia-smi` 里的编号，例如 `0,2` |
| `--socks5 HOST:PORT` | 走 SOCKS5 代理。带账号：`'socks5://USER:PASS@HOST:PORT'` |
| `--tui` | 打开终端实时面板 |

### 超频

| 参数 | 作用 |
| --- | --- |
| `--gpu-plimit W` | 功耗上限 |
| `--gpu-cclock MHz` | 锁核心频率 |
| `--gpu-coffset MHz` | 核心频率偏移，可以是负数 |
| `--gpu-mclock MHz` | 锁显存频率 |
| `--gpu-moffset MHz` | 显存频率偏移，可以是负数 |
| `--gpu-fan %` | 固定风扇转速，0 到 100。`0` 会让风扇停转 |
| `--power-save 0-3` | 省电档位，只用于 PRL，见下面[省电](#省电) |

接在启动命令后面：

```sh
# 写一个值，所有显卡都用它：功耗 250 W，锁核心 2900 MHz，偏移 +600
--gpu-plimit 250 --gpu-cclock 2900 --gpu-coffset 600

# 每张卡不同：按显卡顺序用逗号隔开，* 表示这张卡不动
# 第 1 张不动，第 2、3 张分别锁 2540、1800 MHz
--gpu-cclock '*,2540,1800'

# 只能在 Linux 上用，要 root；Windows 和挖 PROX 时不能用
# HiveOS 上请在 HiveOS 的超频设置里调，不要两边同时设
```

### 省电

```sh
--power-save 1
# 也可以按卡写，* 表示这张卡不动
--power-save '*,1,2'
```

- 在你的超频设置上再省一点电，锁了核心频率效果更好。**只用于挖 PRL。**
- 值得试：RTX 50 系，实测省 2%～7%，算力基本不变。30、40 系省得少，不到 2%。
- 档位越高不一定越好，先从 1 档开始。
- 和其他超频一样，可能挂卡。
- 只在 Linux、驱动 595 / 610 / 615 / 620 上生效，退出时恢复原值。

<details>
<summary><b>各档位</b></summary>

| 档位 | 作用 |
| --- | --- |
| `1` | 只写低风险的几项（不动核心电压）。建议从这一档开始。 |
| `2` | 1 档基础上再加一点核心电压偏移。省得更多，但已经超到极限的卡可能挂掉。 |
| `3` | 目前与 2 档相同。 |
| `0` | 这张卡不动。 |

</details>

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

### 高级参数

<details>
<summary>点开查看</summary>

v2.4.7 的参数，完整列表运行 `--help`。`TIME` 可以写 `30`、`500ms` 或 `5m`，只写数字就是秒。

**矿池地址写法**

| 写法 | 连接方式 |
| --- | --- |
| `HOST:PORT` | 先试加密连接，连 PF 矿池就这样写 |
| `stratum+ssl://HOST:PORT` | 只用加密连接 |
| `stratum+tcp://HOST:PORT` | 不加密，例如 F2Pool |

`--address` 写成 `地址.矿机名`，可以同时设置矿机名。

**重连和超时**

| 参数 | 作用 |
| --- | --- |
| `--failover-after-secs N` | 矿池断开多少秒后换下一个，默认 60 |
| `--reconnect-delay TIME` | 第一次重连前等多久，最长 30s |
| `--initial-connect-splay-secs N` | 首次连接前随机等几秒，默认 3 |
| `--keepalive-interval TIME` | 多久没数据就发一次心跳，默认 15s |
| `--keepalive-timeout TIME` | 等心跳回复多久，默认 45s |
| `--handshake-timeout TIME` | 等矿池登录多久，默认 30s |
| `--initial-job-timeout TIME` | 等第一个任务多久，默认 30s |
| `--submit-ack-timeout TIME` | 等份额回复多久，默认 120s |

**显卡**

| 参数 | 作用 |
| --- | --- |
| `--gpu-devices pci:… / uuid:…` | 按总线号或 UUID 固定到某张卡，例如 `pci:0000:81:00.0`，不怕编号变动 |
| `--gpu-hang-isolate on\|off` | 默认 `on`：卡死的显卡隔离到下次重启，其他卡继续挖 |
| `--gpu-reset-oc` | 应用你的设置前，先恢复显卡默认值 |
| `--gpu-disable-oc` | 忽略所有超频参数 |
| `--print-gpu-instances` | 列出会用来挖矿的显卡 |

**省电手动给值（有挂卡风险）**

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

**面板和其他**

| 参数 | 作用 |
| --- | --- |
| `--tui-interval TIME` | 面板刷新间隔，默认 2s |
| `--tui-log-file PATH` | 开着面板时把日志写到这个文件，要写完整路径 |
| `--tui-charset auto\|unicode\|ascii` | 边框乱码时用 `ascii` |
| `--print-effective-config` | 打印最终生效的设置（密钥会打码） |
| `--no-telemetry` | 关闭使用统计。仍会发送匿名心跳，内容是版本、运行时间和抽水计数 |
| `--version` | 显示版本 |
| `--help` | 显示全部参数 |

</details>

## 文档

- [用其他软件连 PF 矿池](./docs/other-miners.zh-CN.md)
