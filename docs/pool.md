# PF Pool

[English](./pool.md) | [简体中文](./pool.zh-CN.md) | [Home](../README.md)

## Addresses

**PRL**

| Region | PF Miner | Other miners |
| --- | --- | --- |
| Global | `global.pearlfortune.org:443` | `global.pearlfortune.org:8888` |
| Japan | `jp.pearlfortune.org:443` | `jp.pearlfortune.org:8888` |

**QTC:** `quantus.pearlfortune.org:7000` for every miner. See the [QTC guide](../QUANTUS.md).

Both PRL ports support SSL, and no password is needed. Still, use the address exactly as each example shows it, because some miners fail when the prefix is changed.

## Pool fees (PRL)

| Payout mode | Pool fee | How it pays |
| --- | --- | --- |
| **PPS** (default) | **4%** | Paid at a fixed rate for the hashrate you submit. Income is steady |
| **PPLNS** | **2%** | A share of the blocks the pool finds. Income varies with luck |

The minimum payout is **1 PRL**. Current fees are shown on the [pool website](https://pearlfortune.org/pearl/).

To switch modes, contact an admin in [Discord](https://discord.gg/s6Hpcer4rK).

## Pool fees (QTC)

| Payout mode | Pool fee |
| --- | ---: |
| FPPS (default) | 5% |
| PPLNS | 2% |

Payouts run hourly with a **0.1 QTC** minimum. Check the [pool website](https://pearlfortune.org/) for current fees. To change payout modes, contact an admin on [Discord](https://discord.gg/s6Hpcer4rK).

## If PF Pool cannot be reached

For PRL, the miner tries other PF Pool endpoints (0% miner fee) and then Kryptex (1% miner fee). Check Kryptex for earnings while connected there. The miner switches back when the primary pool recovers. See [backup pools](./start.md#if-the-pool-goes-down).

## Track your earnings

Look up your payout address on [pearlfortune.org](https://pearlfortune.org/). You can see your workers, shares, credits and payouts.

## Other mining software

[Connect other miners to PF Pool](./other-miners.md)
