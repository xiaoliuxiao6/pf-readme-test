# PF Miner

[English](./README.md) | [简体中文](./README.zh-CN.md)

NVIDIA GPU miner for **Pearl (PRL)** and **Quantus (QTC)**, made by Pearl Fortune.

**0% miner fee on PF Pool.** Third-party Pearl pools are supported with a 1% miner fee.

[Download](https://github.com/pearlfortune/pearl-miner/releases/latest) · [Pool website](https://pearlfortune.org/) · [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) · [Discord](https://discord.gg/s6Hpcer4rK)

## Which guide do I need?

| You want to | Miner fee | Guide |
| --- | --- | --- |
| Mine **PRL** on **PF Pool** with PF Miner (recommended) | **0%** | [Quick start](#quick-start-prl-on-pf-pool) |
| Mine **QTC** on **PF Pool** | **0%** with PF Miner | [QTC guide](./QUANTUS.md) |
| Use PF Miner on **Kryptex, Peryn or F2Pool** | 1% | [Third-party pools](./docs/third-party-pools.md) |
| Use **SRBMiner, PeakMiner or another miner** on PF Pool | Set by that miner | [Third-party miners](./docs/third-party-miners.md) |

The miner fee is separate from the pool fee. For PF Pool fees, see [PF Pool](./docs/pool.md).

## Quick start: PRL on PF Pool

You need a PRL payout address and an NVIDIA GPU. Replace `YOUR_PRL_ADDRESS` with your address, then open your system below.

<details name="system" open>
<summary><b>Linux</b></summary>

```sh
wget -c https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

`pick-miner.sh` chooses the right build for your NVIDIA driver. To choose it yourself, run `./miner-cuda13` (driver 580 or newer) or `./miner-cuda12` (older drivers).

- **RTX 50 series** needs driver 575 or newer.
- **Tesla V100** always needs `./miner-cuda12`.

</details>

<details name="system">
<summary><b>HiveOS</b></summary>

1. Add your PRL wallet in HiveOS.
2. Import this flight sheet and select the wallet.
3. Apply it to your rig. The right build for your driver is chosen automatically.

```json
{
  "name": "PF_Pearl",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "global.pearlfortune.org:443",
        "miner": "pearlfortune",
        "template": "%WAL%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": ""
      },
      "pool_geo": []
    }
  ]
}
```

Using another pool? Only two fields change: see [flight sheets by pool](./docs/third-party-pools.md#hiveos-flight-sheets).

</details>

<details name="system">
<summary><b>Windows</b></summary>

1. Download [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and extract it.
2. Right-click `start-miner.bat`, choose **Edit**, and set `WALLET` (your PRL address) and `WORKER` (a name for this rig).
3. Double-click `start-miner.bat`.

The miner restarts 5 seconds after it exits. To stop, close the window or press `Ctrl+C`.

Run it by hand:

```bat
miner.exe --proxy global.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker rig01
```

</details>

<details name="system">
<summary><b>Docker</b></summary>

```sh
docker run -d \
  --name pearl-miner \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.7 \
  --proxy global.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"

docker logs -f pearl-miner
```

Images are on [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner).

</details>

**It works when:**

1. The log lists the GPUs you want to use.
2. The log shows accepted shares.
3. Your address shows up on [pearlfortune.org](https://pearlfortune.org/).

In Japan or nearby, try `jp.pearlfortune.org:443`.

## Common options

| Option | What it does |
| --- | --- |
| `--gpu-devices 0,2` | Use only these GPUs (`nvidia-smi` numbers). Default: all |
| `--proxy A --proxy B` | Add backup pools, in order of priority |
| `--socks5 HOST:PORT` | Connect through a SOCKS5 proxy. With a login: `'socks5://USER:PASS@HOST:PORT'` |
| `--tui` | Show a live dashboard in the terminal |
| `--algorithm quantus` | Mine QTC. See the [QTC guide](./QUANTUS.md) |
| `--help` | Show all options |

**Overclocking (Linux only)**

| Option | What it does |
| --- | --- |
| `--gpu-cclock 2900` | Lock the core clock (MHz) |
| `--gpu-mclock 810` | Lock the memory clock (MHz). Some GPUs support 405, 810 or 5001 |
| `--gpu-coffset 200` | Core clock offset (MHz) |
| `--gpu-moffset 1000` | Memory clock offset (MHz) |
| `--gpu-plimit 250` | Power limit (W) |
| `--power-save 1` | Lower the power draw. See [Power saving](./docs/power-save.md) |

The numbers are examples, not recommended settings. One value applies to every GPU. To set GPUs one by one, separate values with commas and use `*` to skip a GPU: `--gpu-cclock '*,2400,2400'`.

On HiveOS, put these options in **Extra config arguments**.

## FAQ

<details>
<summary><b>I mined, but no PRL has arrived</b></summary>

1. Check that the miner log shows accepted shares.
2. Open [pearlfortune.org](https://pearlfortune.org/), look up your address on the **Address** tab and open **Account Ledger**. It shows what has been credited and paid.
3. If your balance is there but has not been paid, ask in [Discord](https://discord.gg/s6Hpcer4rK) and include your payout address.

If you mine on a third-party pool, that pool handles the payout.

</details>

<details>
<summary><b>How do I mine on some GPUs only?</b></summary>

Add `--gpu-devices 0,2`. The numbers are the ones `nvidia-smi` shows. To name a card by its PCI address, use `--gpu-devices pci:0000:81:00.0`.

</details>

<details>
<summary><b>The miner exits right after it starts</b></summary>

- Run `nvidia-smi`. If it fails, fix the driver first.
- Run the same command in a terminal and read the last lines of the log.
- On Windows, remove overclock options. The miner does not support them there.

</details>

<details>
<summary><b>My antivirus flags the miner</b></summary>

Antivirus tools often flag mining software. Download it only from the [Releases page](https://github.com/pearlfortune/pearl-miner/releases) or [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner), and do not use copies from anywhere else.

</details>

<details>
<summary><b>I found this miner on my computer but never installed it</b></summary>

Someone may have access to your computer.

1. Note the wallet address after `--address` in the miner's command line.
2. Stop the process, delete its files, and check startup items, scheduled tasks and cron jobs.
3. Change your passwords, remove unknown SSH keys and install system updates.
4. Report the wallet address in [Discord](https://discord.gg/s6Hpcer4rK) or in an [issue](https://github.com/pearlfortune/pearl-miner/issues).

</details>

## More guides

- [PF Pool](./docs/pool.md): addresses, fees, PPS and PPLNS
- [Third-party pools](./docs/third-party-pools.md): PF Miner on Kryptex, Peryn and F2Pool
- [Third-party miners](./docs/third-party-miners.md): other miners on PF Pool
- [QTC guide](./QUANTUS.md)
- [Power saving](./docs/power-save.md)
- [Hashrate reference](./docs/hashrate.md)
