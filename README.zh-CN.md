# PF Miner

[English](./README.md) | 简体中文

使用 NVIDIA 显卡挖 Pearl、Quantus 和 Proxima，支持 Linux、Windows、HiveOS 和 Docker。

**[下载最新版](https://github.com/pearlfortune/pearl-miner/releases/latest)** · [命令生成器](https://xiaoliuxiao6.github.io/pf-readme-test/) · [显卡算力](./docs/hashrate.zh-CN.md) · [Discord](https://discord.gg/s6Hpcer4rK)

## 支持的算法

> #### PF Miner + PF Pool = Miner fee 0%

| 币种     | 算法      |  Fee | 启动命令                              |
| -------- | --------- | ---: | ------------------------------------- |
| **PRL**  | pearlhash |   1% | [查看命令](./docs/pearlhash.zh-CN.md) |
| **QTC**  | quantus   |   2% | [查看命令](./docs/quantus.zh-CN.md)   |
| **PROX** | proxima   |   1% | [查看命令](./docs/proxima.zh-CN.md)   |

## 功能特点

- **省电模式**　RTX 50 系锁定核心频率后，挖 PRL 实测省电约 2%～7%。
- **显卡超频**　Linux 下可逐卡设置频率、功耗上限和风扇转速。
- **故障隔离**　单张显卡卡死时，其他显卡继续挖矿。
- **备用矿池**　主矿池断开后自动切换，恢复后切回。

## 常用参数

- `-a`　选择算法：`pearlhash`、`quantus`、`proxima`
- `--proxy`　矿池地址，重复添加即为备用矿池
- `--address`　收款地址或矿池账号
- `--worker`　矿机名，默认用主机名
- `--gpu-devices`　选择显卡，例如 `0,2`，默认全部
- `--tui`　打开终端实时面板

## 进阶使用

[显卡超频](./docs/overclock.zh-CN.md) · [省电模式](./docs/power-save.zh-CN.md) · [高级参数](./docs/options.zh-CN.md) · [安装与排错](./docs/start.zh-CN.md)

