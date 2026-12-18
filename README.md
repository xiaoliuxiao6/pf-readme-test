# PF Miner

English | [简体中文](./README.zh-CN.md)

Mine Pearl, Quantus and Proxima with NVIDIA GPUs on Linux, Windows, HiveOS and Docker.

**[Download latest](https://github.com/pearlfortune/pearl-miner/releases/latest)** · [Command builder (中文)](https://xiaoliuxiao6.github.io/pf-readme-test/) · [GPU hashrates](./docs/hashrate.md) · [Discord](https://discord.gg/s6Hpcer4rK)

## Supported algorithms

| Coin | Algorithm | Fee on PF Pool | Fee on other pools |
| --- | --- | ---: | ---: |
| **[PRL](./docs/pearlhash.md)** | pearlhash | **0%** | 1% |
| **[QTC](./docs/quantus.md)** | quantus | **0%** | 2% |
| **[PROX](./docs/proxima.md)** | proxima | — | 1% |

## Quick start

Mine PRL on PF Pool from Linux. Replace `YOUR_PRL_ADDRESS` with your payout address:

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS
```

For Windows, HiveOS, Docker and other pools, click a coin in the table above.

## Features

- **Power saving** reduced power draw by about 2–7% in PRL tests on RTX 50 cards with locked core clocks.
- **Per-GPU tuning** lets you set clocks, power limits and fan speeds on Linux.
- **GPU isolation** keeps the other cards mining when one hangs.
- **Pool failover** switches to a backup when the primary pool goes offline and returns when it recovers.

## Common options

- `-a` Choose `pearlhash`, `quantus` or `proxima`
- `--proxy` Pool address. Repeat to add backups
- `--address` Payout address or pool account
- `--worker` Worker name. Defaults to the hostname
- `--gpu-devices` Select GPUs, for example `0,2`. Defaults to all
- `--tui` Open the live terminal dashboard

## More guides

[Overclocking](./docs/overclock.md) · [Power saving](./docs/power-save.md) · [Advanced options](./docs/options.md) · [Setup and troubleshooting](./docs/start.md)
