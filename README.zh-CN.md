# PF Miner

[English](./README.md) | 简体中文

适用于 NVIDIA 显卡的挖矿软件，支持 Linux、Windows、HiveOS 和 Docker。

**[下载最新版](https://github.com/pearlfortune/pearl-miner/releases/latest)**　·　[命令生成器](https://xiaoliuxiao6.github.io/pf-readme-test/)　·　[显卡算力](./docs/hashrate.zh-CN.md)　·　[Discord](https://discord.gg/s6Hpcer4rK)

## 支持的算法

| 币种 | 算法 | 软件抽水 | PF Pool | 启动命令 |
| --- | --- | ---: | ---: | --- |
| Pearl (PRL) | `pearlhash` | 1% | **0%** | [开始挖矿 →](./docs/pearlhash.zh-CN.md) |
| Quantus (QTC) | `quantus` | 2% | **0%** | [开始挖矿 →](./docs/quantus.zh-CN.md) |
| Proxima (PROX) | `proxima` | 1% | — | [开始挖矿 →](./docs/proxima.zh-CN.md) |

连接 [PF Pool](./docs/pool.zh-CN.md) 挖 PRL 或 QTC，**软件抽水 0%**。矿池手续费另计。

## 功能特点

- **省电模式**　RTX 50 系锁定核心频率后，挖 PRL 实测省电约 2%～7%。
- **显卡超频**　Linux 下可逐卡设置频率、功耗上限和风扇转速。
- **故障隔离**　单张显卡卡死时，其他显卡继续挖矿。
- **备用矿池**　主矿池断开后自动切换，恢复后切回。

## 常用参数

| 参数 | 用途 |
| --- | --- |
| `-a` | 选择算法，支持 `pearlhash`、`quantus` 和 `proxima` |
| `--proxy` | 指定矿池地址，可重复添加备用矿池 |
| `--address` | 填写收款地址或矿池账号 |
| `--worker` | 设置矿机名，默认使用主机名 |
| `--gpu-devices` | 选择显卡，例如 `0,2`，默认使用全部显卡 |
| `--tui` | 打开终端实时面板 |

## 进阶使用

[显卡超频](./docs/overclock.zh-CN.md)　·　[省电模式](./docs/power-save.zh-CN.md)　·　[高级参数](./docs/options.zh-CN.md)　·　[安装与排错](./docs/start.zh-CN.md)
