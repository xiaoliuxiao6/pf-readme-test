# PF Miner

English | [简体中文](./README.zh-CN.md)

Mine Pearl, Quantus and Proxima with NVIDIA GPUs on Linux, Windows, HiveOS and Docker.

**[Download latest](https://github.com/pearlfortune/pearl-miner/releases/latest)** · [Command builder (中文)](https://xiaoliuxiao6.github.io/pf-readme-test/) · [GPU hashrates](./docs/hashrate.md) · [Discord](https://discord.gg/s6Hpcer4rK)

## Supported algorithms

| Coin | Algorithm | Fee | Guide |
| --- | --- | ---: | --- |
| **PRL** | `pearlhash` | 1% | [Start →](./docs/pearlhash.md) |
| **QTC** | `quantus` | 2% | [Start →](./docs/quantus.md) |
| **PROX** | `proxima` | 1% | [Start →](./docs/proxima.md) |

On [PF Pool](./docs/pool.md), the **miner fee is 0%** for PRL and QTC. Pool fees are separate.

## Features

- **Power saving** reduced power draw by about 2–7% in PRL tests on RTX 50 cards with locked core clocks.
- **Per-GPU tuning** lets you set clocks, power limits and fan speeds on Linux.
- **GPU isolation** keeps the other cards mining when one hangs.
- **Pool failover** switches to a backup when the primary pool goes offline and returns when it recovers.

## Common options

| Option | Purpose |
| --- | --- |
| `-a` | Choose `pearlhash`, `quantus` or `proxima` |
| `--proxy` | Set the pool address. Repeat to add backups |
| `--address` | Set the payout address or pool account |
| `--worker` | Name the worker. Defaults to the hostname |
| `--gpu-devices` | Select GPUs, for example `0,2`. Defaults to all GPUs |
| `--tui` | Open the live terminal dashboard |

## More guides

[Overclocking](./docs/overclock.md) · [Power saving](./docs/power-save.md) · [Advanced options](./docs/options.md) · [Setup and troubleshooting](./docs/start.md)
