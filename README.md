# PF Miner

[English](./README.md) | [简体中文](./README.zh-CN.md)

An NVIDIA GPU miner for **Pearl (PRL)**, **Quantus (QTC)** and **Proxima (PROX)**.

**0% miner fee on PF Pool.**

[Download](https://github.com/pearlfortune/pearl-miner/releases/latest) · [Pool website](https://pearlfortune.org/) · [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) · [Discord](https://discord.gg/s6Hpcer4rK)

## Coins and miner fees

| Coin | Option | PF Pool | Other pools | Guide |
| --- | --- | --- | --- | --- |
| **PRL** (Pearlhash) | default | **0%** | 1% | [Quick start](#quick-start-prl-on-pf-pool) · [Other pools](./docs/other-pools.md) |
| **QTC** (Quantus) | `--algorithm quantus` | **0%** | 2% | [QTC guide](./QUANTUS.md) |
| **PROX** (Proxima) | `--algorithm proxima` | Not available | 1% | [Proxima](./docs/other-pools.md#proxima-prox) |

This is the miner fee. Each pool also charges its own fee: see [PF Pool fees](./docs/pool.md). The `DEVFEE` line at startup shows the miner fee that applies to you.

## Quick start: PRL on PF Pool

You need an NVIDIA GPU and a PRL address. If you have no address yet, install the [official Pearl wallet](https://github.com/pearl-research-labs/pearl#install-the-desktop-wallet), create a wallet and copy the address. It starts with `prl1`.

Replace `YOUR_PRL_ADDRESS` below with your address. **Click your system:**

<details name="system">
<summary><b>Linux</b></summary>

**Tesla V100:** replace the `pick-miner.sh` line with `./miner-cuda12 \`. The other build does not support this card.

```sh
wget -c https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

`pick-miner.sh` chooses the right build for your system. To choose it yourself, use `./miner-cuda13` with driver 580 or newer on Ubuntu 22.04 or newer, and `./miner-cuda12` on anything else. The RTX 50 series needs driver 575 or newer.

**Keep it running:** set `WALLET_ADDRESS` in `start.sh` and run `./start.sh`. It restarts the miner 5 seconds after it exits.

</details>

<details name="system">
<summary><b>HiveOS</b></summary>

1. Add your PRL wallet in HiveOS.
2. Import this flight sheet and select the wallet.
3. Apply it to your rig. The right build is chosen automatically. Tesla V100 needs a driver older than 580.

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

Using another pool? Only two fields change: see [flight sheets by pool](./docs/other-pools.md#hiveos-flight-sheets).

</details>

<details name="system">
<summary><b>Windows</b></summary>

1. Download [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and extract it.
2. Right-click `start-miner.bat`, choose **Edit**, and set `WALLET` (your PRL address) and `WORKER` (a name for this rig).
3. Double-click `start-miner.bat`.

For the RTX 50 series, install the latest NVIDIA driver first.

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

**Is it working?** Look for lines like this in the log. `accepted=true` means the pool accepted your work:

```text
level=INFO component=rpc event=submit.ack id=304 accepted=true outcome=accepted
```

Then look up your address on [pearlfortune.org](https://pearlfortune.org/) to see your rigs and earnings.

In Japan or nearby, you can use `jp.pearlfortune.org:443` instead.

## Common options

| Option | What it does |
| --- | --- |
| `--gpu-devices 0,2` | Use only these GPUs (`nvidia-smi` numbers). Default: all |
| `--proxy A --proxy B` | Add backup pools, in order of priority |
| `--socks5 HOST:PORT` | Connect through a SOCKS5 proxy. With a login: `'socks5://USER:PASS@HOST:PORT'` |
| `--tui` | Show a live dashboard in the terminal |
| `--algorithm quantus` | Mine QTC. See the [QTC guide](./QUANTUS.md) |
| `--help` | Show all options |

<details>
<summary><b>Overclocking (advanced, Linux only)</b></summary>

| Option | What it does |
| --- | --- |
| `--gpu-cclock 2900` | Lock the core clock (MHz) |
| `--gpu-mclock 810` | Lock the memory clock (MHz). Some GPUs support 405, 810 or 5001 |
| `--gpu-coffset 200` | Core clock offset (MHz) |
| `--gpu-moffset 1000` | Memory clock offset (MHz) |
| `--gpu-plimit 250` | Power limit (W) |
| `--power-save 1` | Lower the power draw. See [Power saving](./docs/power-save.md) |

The numbers are examples, not recommended settings. One value applies to every GPU. To set GPUs one by one, separate values with commas and use `*` to skip a GPU: `--gpu-cclock '*,2400,2400'`.

Run the miner as root to use these options. On HiveOS, put them in **Extra config arguments**.

</details>

## FAQ

<details>
<summary><b>I mined, but no PRL has arrived</b></summary>

1. Check that the miner log shows accepted shares.
2. Open [pearlfortune.org](https://pearlfortune.org/), look up your address on the **Address** tab and open **Account Ledger**. It shows what has been credited and paid.
3. If your balance is there but has not been paid, ask in [Discord](https://discord.gg/s6Hpcer4rK) and include your payout address.

If you mine on another pool, that pool handles the payout. If the log shows that the miner switched to a backup pool, check that pool too.

</details>

<details>
<summary><b>How do I mine on some GPUs only?</b></summary>

Add `--gpu-devices 0,2`. The numbers are the ones `nvidia-smi` shows. To name a card by its PCI address, use `--gpu-devices pci:0000:81:00.0`.

</details>

<details>
<summary><b>The miner exits right after it starts</b></summary>

- Run `nvidia-smi`. If it fails, fix the driver first.
- Run the same command in a terminal and read the last lines of the log.
- Make sure no other miner is running on the same GPUs.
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

- [PF Pool addresses and fees](./docs/pool.md)
- [Power saving](./docs/power-save.md)
- [Hashrate reference](./docs/hashrate.md)
- [Other miners on PF Pool](./docs/other-miners.md)
