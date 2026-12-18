<p align="center"><img src="./assets/home.svg" width="100%" alt="PF Miner · NVIDIA 显卡挖矿软件 · Linux、Windows、HiveOS、Docker"></p>

<p align="center">
  <a href="https://github.com/pearlfortune/pearl-miner/releases"><img src="./assets/download.svg" width="160" alt="下载 PF Miner"></a>&nbsp;&nbsp;
  <a href="https://xiaoliuxiao6.github.io/pf-readme-test/"><img src="./assets/generate.svg" width="160" alt="生成启动命令"></a>
</p>

<p align="center"><a href="./docs/hashrate.zh-CN.md">显卡算力</a>　 · 　<a href="https://pearlfortune.org/">矿池官网</a>　 · 　<a href="https://discord.gg/s6Hpcer4rK">Discord</a>　 · 　<a href="./README.md">English</a></p>

## 选择币种

<p align="center">
  <a href="./docs/pearlhash.zh-CN.md"><img src="./assets/prl.svg" width="32%" alt="PRL · Pearl 启动命令"></a>&nbsp;
  <a href="./docs/quantus.zh-CN.md"><img src="./assets/qtc.svg" width="32%" alt="QTC · Quantus 启动命令"></a>&nbsp;
  <a href="./docs/proxima.zh-CN.md"><img src="./assets/prox.svg" width="32%" alt="PROX · Proxima 启动命令"></a>
</p>

PF 矿池挖 PRL、QTC **软件抽水 0%**。

<details>
<summary>查看各币种费率与支持的矿池</summary>

矿池手续费另计。

| 币种 | 算法 | 支持的矿池示例 | PF 池软件抽水 | 其他池软件抽水 |
| --- | --- | --- | ---: | ---: |
| [PRL](./docs/pearlhash.zh-CN.md) | pearlhash | PF、F2Pool、Kryptex、Peryn | **0%** | 1% |
| [QTC](./docs/quantus.zh-CN.md) | quantus | PF | **0%** | 2% |
| [PROX](./docs/proxima.zh-CN.md) | proxima | innovlab | — | 1% |

</details>

## 参数参考

<details>
<summary><b>常用参数</b>　矿池、钱包与矿机名</summary>

| 参数 | 作用 |
| --- | --- |
| `-a`, `--algorithm NAME` | PRL 用 `pearlhash`，QTC 用 `quantus`，PROX 用 `proxima` |
| `--proxy POOL` | 矿池地址。备用矿池用逗号隔开，或者多写几个 `--proxy` |
| `--address ADDRESS` | 收款地址或矿池账号 |
| `--worker NAME` | 矿机名，默认用主机名 |
| `--gpu-devices LIST` | 用哪些显卡，默认 `all`；填 `nvidia-smi` 里的编号，例如 `0,2` |
| `--socks5 HOST:PORT` | 走 SOCKS5 代理。带账号：`'socks5://USER:PASS@HOST:PORT'` |
| `--tui` | 打开终端实时面板 |

省略 `-a` 时，QTC 地址自动使用 `quantus`，其他地址默认使用 `pearlhash`。

</details>

<details>
<summary><b>显卡超频</b>　功耗、频率与风扇</summary>

> **仅限 Linux，需 root 权限。** Windows 和 PROX 不支持超频。HiveOS 请在系统超频设置里调整，避免两边同时设。

| 参数 | 作用 |
| --- | --- |
| `--gpu-plimit W` | 功耗上限 |
| `--gpu-cclock MHz` | 锁核心频率 |
| `--gpu-coffset MHz` | 核心频率偏移，可以是负数 |
| `--gpu-mclock MHz` | 锁显存频率 |
| `--gpu-moffset MHz` | 显存频率偏移，可以是负数 |
| `--gpu-fan %` | 固定风扇转速，0 到 100。**`0` 会让风扇停转** |
| `--power-save 0-3` | 省电档位，只用于 PRL，详见下方「PRL 省电」 |

以下两种写法任选一种，追加到启动命令末尾。

**所有显卡使用相同设置**

```sh
--gpu-plimit 250 --gpu-cclock 2900 --gpu-coffset 600
```

**按卡设置**　用逗号分隔，`*` 表示跳过这张卡。示例跳过第 1 张卡，第 2、3 张分别锁定 2540 和 1800 MHz。

```sh
--gpu-cclock '*,2540,1800'
```

</details>

<details>
<summary><b>PRL 省电</b>　档位、实测与驱动限制</summary>

> **仅限 PRL** · Linux · 驱动 595 / 610 / 615 / 620<br>
> 可能挂卡，建议从 1 档开始。退出时恢复原值。

锁定核心频率后效果更好。RTX 50 系实测省电 2%～7%，算力基本不变。RTX 30、40 系省电不到 2%。档位越高不一定越好。

**所有显卡使用 1 档**

```sh
--power-save 1
```

**按卡设置**　跳过第 1 张，第 2、3 张分别用 1 档和 2 档。

```sh
--power-save '*,1,2'
```

<details>
<summary><b>0～3 档的区别</b></summary>

| 档位 | 作用 |
| --- | --- |
| `1` | 只写低风险的几项（不动核心电压）。建议从这一档开始。 |
| `2` | 1 档基础上再加一点核心电压偏移。省得更多，但已经超到极限的卡可能挂掉。 |
| `3` | 目前与 2 档相同。 |
| `0` | 这张卡不动。 |

</details>

<details>
<summary><b>RTX 50 系功耗与算力实测</b></summary>

2 档实测（锁核心频率 + 核心偏移，显存锁 810 MHz，每项 30 分钟）：

| 显卡 | 设置 | 功耗 | 算力 |
| --- | --- | --- | --- |
| RTX 5080 | 250 W / 锁 2900 / +600 | 240.4 → 222.5 W（−7.4%） | +0.05% |
| RTX 5070 Ti | 250 W / 锁 3050 / +500 | 240.7 → 225.4 W（−6.4%） | −0.1% |
| RTX 5060 | 125 W / 锁 3090 / +550 | 118.7 → 114.2 W（−3.8%） | −0.1% |
| RTX 5060 Ti | 150 W / 锁 3010 / +499 | −2.2%（6 张卡） | −0.1% |

</details>

<details>
<summary><b>显卡限制与崩溃后的自动处理</b></summary>

- 其他显卡按 CUDA 计算能力使用通用值，省得很少：RTX 30 / 40 系不到 2%，CMP 50HX 在 140 W 下没有变化。
- 上面的省电数字都是在锁核心频率、加核心偏移的条件下测的。不锁频时，省下的功耗会被显卡拿去自动升频，可能看不出变化。
- RTX 5060 Ti 只在驱动 615 上、且由软件自己把核心锁在 3010 MHz 以下、核心偏移不超过 +499 MHz 时才写入档位。
- 如果某张卡开省电后崩溃，30 分钟内再次启动时，软件会自动给这张卡关掉省电。

</details>

</details>

<details>
<summary><b>高级参数</b>　连接、显卡与日志</summary>

v2.4.7 的参数，完整列表运行 `--help`。`TIME` 可以写 `30`、`500ms` 或 `5m`，只写数字就是秒。

<details>
<summary><b>矿池地址写法</b></summary>

| 写法 | 连接方式 |
| --- | --- |
| `HOST:PORT` | 先试加密连接，连 PF 矿池就这样写 |
| `stratum+ssl://HOST:PORT` | 只用加密连接 |
| `stratum+tcp://HOST:PORT` | 不加密，例如 F2Pool |

`--address` 写成 `地址.矿机名`，可以同时设置矿机名。

</details>

<details>
<summary><b>重连和超时</b></summary>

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

</details>

<details>
<summary><b>显卡</b></summary>

| 参数 | 作用 |
| --- | --- |
| `--gpu-devices pci:… / uuid:…` | 按总线号或 UUID 固定到某张卡，例如 `pci:0000:81:00.0`，不怕编号变动 |
| `--gpu-hang-isolate on\|off` | 默认 `on`：卡死的显卡隔离到下次重启，其他卡继续挖 |
| `--gpu-reset-oc` | 应用你的设置前，先恢复显卡默认值 |
| `--gpu-disable-oc` | 忽略所有超频参数 |
| `--print-gpu-instances` | 列出会用来挖矿的显卡 |

</details>

<details>
<summary><b>省电手动给值（有挂卡风险）</b></summary>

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

<details>
<summary><b>面板和其他</b></summary>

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

</details>

---

[用其他挖矿软件连接 PF 矿池 →](./docs/other-miners.zh-CN.md)
