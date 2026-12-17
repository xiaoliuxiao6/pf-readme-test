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
| **PPS**（默认） | **4%** | 每个被接受的份额按固定金额结算，收入稳定 |
| **PPLNS** | **2%** | 按份额分配矿池实际挖到的区块，收入随运气波动 |

最低支付 **1 PRL**。最新费率以[矿池网站](https://pearlfortune.org/pearl/)为准。

要切换结算方式，请到 [Discord](https://discord.gg/s6Hpcer4rK) 联系管理员。

## 连不上 PF 矿池时

PF Miner 会用同一个 PRL 地址切到 Kryptex，PF 矿池恢复后自动切回。这段时间的收益记在 Kryptex，软件抽水为 1%。

## 查看收益

在 [pearlfortune.org](https://pearlfortune.org/) 查询你的收款地址，可以看到矿机、份额、入账和支付记录。
