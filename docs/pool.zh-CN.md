# PF 矿池

[English](./pool.md) | [简体中文](./pool.zh-CN.md) | [返回首页](../README.zh-CN.md)

## 连接地址

**PRL**

| 地区 | PF Miner | 其他挖矿软件 |
| --- | --- | --- |
| 全球 | `global.pearlfortune.org:443` | `global.pearlfortune.org:8888` |
| 日本 | `jp.pearlfortune.org:443` | `jp.pearlfortune.org:8888` |

**QTC**：所有软件都用 `quantus.pearlfortune.org:7000`，见 [QTC 教程](../QUANTUS.zh-CN.md)。

PRL 的两个端口都支持 SSL，不需要密码。不过请按各示例的写法填地址，有些软件改了前缀会连不上。

## 矿池手续费（PRL）

| 结算方式 | 手续费 | 怎么算 |
| --- | --- | --- |
| **PPS**（默认） | **4%** | 按提交的算力固定单价结算，收入稳定 |
| **PPLNS** | **2%** | 按份额分配矿池实际挖到的区块，收入随运气波动 |

最低支付 **1 PRL**。最新费率以[矿池网站](https://pearlfortune.org/pearl/)为准。

要切换结算方式，请到 [Discord](https://discord.gg/s6Hpcer4rK) 联系管理员。

## 矿池手续费（QTC）

| 结算方式 | 手续费 |
| --- | ---: |
| FPPS（默认） | 5% |
| PPLNS | 2% |

每小时支付一次，最低支付 **0.1 QTC**。最新费率以[矿池官网](https://pearlfortune.org/)为准。切换结算方式请联系 [Discord](https://discord.gg/s6Hpcer4rK) 管理员。

## 连不上 PF 矿池时

软件会自动换到备用矿池，恢复后再切回来。挖 PRL 时，依次试 PF 矿池的其他线路（抽水 0%）和 Kryptex（抽水 1%）。换到 Kryptex 的那段时间，收益用同一个地址在 Kryptex 查。

## 查看收益

在 [pearlfortune.org](https://pearlfortune.org/) 查询你的收款地址，可以看到矿机、份额、入账和支付记录。

## 使用其他挖矿软件

[查看其他软件连接 PF Pool 的方法](./other-miners.zh-CN.md)
