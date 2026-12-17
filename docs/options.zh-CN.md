# PF Miner 全部参数

[English](./options.md) | [简体中文](./options.zh-CN.md) | [返回首页](../README.zh-CN.md)

这里是 v2.4.7 的参数，你的版本以 `--help` 为准。`TIME` 可以写 `30`、`500ms` 或 `5m`，只写数字就是秒。

## 挖矿

| 参数 | 作用 |
| --- | --- |
| `-a`, `--algorithm NAME` | `pearlhash`、`quantus` 或 `proxima`。不写时，QTC 地址会自动用 `quantus`，其他都用 `pearlhash` |
| `--proxy POOL` | 矿池地址。写多个就是备用矿池 |
| `--address ADDRESS` | 收款地址或矿池账号。写成 `地址.矿机名` 可以同时设置矿机名 |
| `--worker NAME` | 矿机名，默认用主机名 |
| `--gpu-devices LIST` | 使用哪些显卡，默认 `all` |
| `--gpu-hang-isolate on\|off` | 默认 `on`：卡死的显卡会隔离到下次重启，其他卡继续挖 |

`--gpu-devices` 填 `nvidia-smi` 里的编号，例如 `0,2`。怕编号变动，可以写 `pci:0000:81:00.0` 或 `uuid:GPU-…` 固定到某张卡。

## 矿池连接

| 参数 | 作用 |
| --- | --- |
| `--socks5 HOST:PORT` | 走 SOCKS5 代理。带账号：`'socks5://USER:PASS@HOST:PORT'` |
| `--failover-after-secs N` | 矿池断开多少秒后换下一个，默认 60 |
| `--reconnect-delay TIME` | 第一次重连前等多久，最长 30s |
| `--initial-connect-splay-secs N` | 首次连接前随机等几秒，默认 3 |
| `--keepalive-interval TIME` | 多久没数据就发一次心跳，默认 15s |
| `--keepalive-timeout TIME` | 等心跳回复多久，默认 45s |
| `--handshake-timeout TIME` | 等矿池登录多久，默认 30s |
| `--initial-job-timeout TIME` | 等第一个任务多久，默认 30s |
| `--submit-ack-timeout TIME` | 等份额回复多久，默认 120s |

矿池地址的写法：

| 写法 | 连接方式 |
| --- | --- |
| `HOST:PORT` | 先试加密连接，连 PF 矿池就这样写 |
| `stratum+ssl://HOST:PORT` | 只用加密连接 |
| `stratum+tcp://HOST:PORT` | 不加密，例如 F2Pool |

## 超频（Linux，需要 root）

| 参数 | 作用 |
| --- | --- |
| `--gpu-cclock MHz` | 锁核心频率 |
| `--gpu-mclock MHz` | 锁显存频率 |
| `--gpu-coffset MHz` | 核心频率偏移，可以是负数 |
| `--gpu-moffset MHz` | 显存频率偏移，可以是负数 |
| `--gpu-plimit W` | 功耗上限 |
| `--gpu-fan %` | 固定风扇转速，0 到 100。`0` 会让风扇停转 |
| `--gpu-reset-oc` | 应用你的设置前，先恢复显卡默认值 |
| `--gpu-disable-oc` | 忽略所有超频参数 |
| `--power-save 1-3` | 降低功耗，见[省电设置](./power-save.zh-CN.md) |

只写一个值，对所有显卡生效。要分别设置，按使用的显卡顺序用逗号隔开，`*` 表示这张卡不动：`--gpu-cclock '*,2540,1800'`。

挖 Proxima 时和在 Windows 上不能用这些参数。

## 显示和其他

| 参数 | 作用 |
| --- | --- |
| `--tui` | 终端实时面板 |
| `--tui-interval TIME` | 面板刷新间隔，默认 2s |
| `--tui-log-file PATH` | 开着面板时把日志写到这个文件，要写完整路径 |
| `--tui-charset auto\|unicode\|ascii` | 边框乱码时用 `ascii` |
| `--no-telemetry` | 关闭使用统计。仍会发送匿名心跳，内容是版本、运行时间和抽水计数 |
| `--version` | 显示版本 |
| `--help` | 显示帮助 |

## 配置文件

也可以把设置写进文件，例如 `config.toml`：

```toml
schema_version = 2

[identity]
worker = "rig01"

[mining]
address = "YOUR_PRL_ADDRESS"
proxies = ["global.pearlfortune.org:443", "jp.pearlfortune.org:443"]
gpu_devices = "all"

[overclock]
core_clock_mhz = [2900]
power_limit_w = [250]
```

先检查格式，再用它启动。检查不会发现填错的地址，请自己核对：

```sh
"$(./pick-miner.sh)" --config config.toml --check-config
"$(./pick-miner.sh)" --config config.toml
```

用 `--config` 时，不能再写 `--proxy`、`--address`、`--worker`、`--gpu-devices`、`--tui` 和连接超时这些参数，要写进文件。想看全部设置项的名字，在平时的启动命令后面加 `--print-effective-config=toml`。

## 自动重启（Linux）

安装包里的 `start.sh` 会在软件退出 5 秒后自动重启。先填好文件开头的 `WALLET_ADDRESS`，再运行 `./start.sh`。Windows 的 `start-miner.bat` 也会自动重启。
