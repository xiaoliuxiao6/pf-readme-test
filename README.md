# PF Miner

[English](./README.md) | [简体中文](./README.zh-CN.md)

A GPU miner for NVIDIA cards. It mines Pearl (PRL), Quantus (QTC) and Proxima (PROX) on Linux, Windows, HiveOS and Docker.

- **0% miner fee on PF Pool**
- Clock, power and fan settings for each GPU (Linux)
- [Power saving](./docs/power-save.md) for RTX 50 cards
- Automatic switch to a backup pool
- A locked-up GPU is set aside and the others keep mining

**[Download v2.4.7](https://github.com/pearlfortune/pearl-miner/releases/latest)** · [Docker Hub](https://hub.docker.com/r/pearlfortune/pearl-miner) · [All options](./docs/options.md) · [Discord](https://discord.gg/s6Hpcer4rK)

## Coins and miner fees

| Coin | `--algorithm` | Fee on PF Pool | Fee on other pools |
| --- | --- | --- | --- |
| Pearl (PRL) | `pearlhash` (default) | **0%** | 1% |
| Quantus (QTC) | `quantus` | **0%** | 2% |
| Proxima (PROX) | `proxima` | Not available | 1% |

The miner takes this fee. Pools charge their own fee on top. At startup, the `DEVFEE` line in the log shows the fee in use.

## Install and start

- **GPU:** NVIDIA RTX 20 / 30 / 40 / 50, CMP, Tesla V100 and newer data center cards ([hashrates](./docs/hashrate.md)). GTX 10 / 16 cards can mine QTC.
- **Driver:** RTX 50 needs 575 or newer. If a driver is too old, the miner stops and names the version you need.
- **System:** 64-bit Linux or Windows, or HiveOS.

These examples mine PRL on PF Pool. Replace `YOUR_PRL_ADDRESS` with your own address, which starts with `prl1`. No address yet? Create one in the [official Pearl wallet](https://github.com/pearl-research-labs/pearl#install-the-desktop-wallet).

**Click your system:**

<details name="system">
<summary><b>Linux</b></summary>

```sh
wget -c https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

The miner stops when you close the terminal. To keep it running, start it inside `screen` or `tmux`. The package also has `start.sh`, which restarts the miner if it exits: set `WALLET_ADDRESS` in the file first.

On a Tesla V100, use `./miner-cuda12` instead of `"$(./pick-miner.sh)"`.

</details>

<details name="system">
<summary><b>Windows</b></summary>

1. Download [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and extract it.
2. Right-click `start-miner.bat`, choose **Edit**, and set `WALLET` to your PRL address and `WORKER` to a name for this computer.
3. Double-click `start-miner.bat`. It restarts the miner if it exits.

For an RTX 50 card, install the latest NVIDIA driver first.

</details>

<details name="system">
<summary><b>HiveOS</b></summary>

1. Add your PRL address as a wallet.
2. Import the flight sheet below and select that wallet.
3. Apply it to your rig. A Tesla V100 needs a driver older than 580 here.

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

Put extra options in **Extra config arguments**.

</details>

<details name="system">
<summary><b>Docker</b></summary>

You need the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html).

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

</details>

## Mine another coin or use another pool

Change these two options in the start command:

| Coin and pool | `--proxy` | `--address` |
| --- | --- | --- |
| PRL, PF Pool | `global.pearlfortune.org:443` | PRL address |
| PRL, Kryptex | `stratum+ssl://prl.kryptex.network:8048` | PRL address |
| PRL, Peryn | `stratum+ssl://pool.peryn.ai:3443` | PRL address |
| PRL, F2Pool | `stratum+tcp://pearl.f2pool.com:5500` | F2Pool account name |
| QTC, PF Pool | `quantus.pearlfortune.org:7000` | QTC address, starts with `qz` |
| PROX, InnovLab | `fast-hk1.innovlab.cc:19701` | `0x` and 64 hex characters |

For QTC, also add `--algorithm quantus`. For PROX, add `--algorithm proxima` and leave out the overclocking options.

In Japan and nearby, use `jp.pearlfortune.org:443` for PRL on PF Pool.

More: [HiveOS flight sheets for other pools](./docs/other-pools.md) · [QTC guide](./QUANTUS.md) · [PF Pool fees and payouts](./docs/pool.md)

## Common options

| Option | What it does |
| --- | --- |
| `--worker NAME` | Name of this rig. The default is the host name |
| `--gpu-devices 0,2` | Use only these GPUs, numbered as in `nvidia-smi`. The default is all |
| `--gpu-cclock 2900` | Lock the core clock (MHz) |
| `--gpu-coffset 200` | Core clock offset (MHz) |
| `--gpu-mclock 810` | Lock the memory clock (MHz). 405, 810 and 5001 depend on the card and driver |
| `--gpu-plimit 250` | Power limit (W) |
| `--power-save 1` | Lower the power draw, levels 1 to 3 |
| `--socks5 HOST:PORT` | Connect through a SOCKS5 proxy |
| `--tui` | Show the live dashboard |

The clock and power options need Linux and root. One value applies to every GPU. For separate values, list them in GPU order and use `*` to skip a GPU: `--gpu-cclock '*,2400,2400'`. The numbers above are examples, not recommended settings.

[All options and the config file](./docs/options.md)

## Check that it works

The log shows the coin, the pool and the fee at startup:

```text
  * ALGO     pearlhash
  * POOL     global.pearlfortune.org:443
  * DEVFEE   0%
```

A line with `accepted=true` means the pool accepted your work:

```text
event=submit.ack id=304 accepted=true outcome=accepted rtt=164ms device=7
```

On PF Pool, look up your address on [pearlfortune.org](https://pearlfortune.org/) to see rigs, hashrate and payouts.

## Backup pools

Repeat `--proxy` to add pools in order of priority. All of them use the same `--address`.

```sh
--proxy global.pearlfortune.org:443 --proxy jp.pearlfortune.org:443
```

When a pool has been down for about 60 seconds, the miner moves to the next one. It goes back when the first pool recovers.

When you mine PRL with a PRL address, the miner also adds PF Pool and then Kryptex as the last backups. Earnings from that time are in that pool, under the same address. The fee of that pool applies: 0% on PF Pool, 1% on Kryptex.

## FAQ

<details>
<summary><b>The miner exits right after it starts</b></summary>

- Run `nvidia-smi`. If it fails, fix the driver first.
- Run the same command in a terminal and read the last lines of the log.
- Make sure no other miner is running on the same GPUs.
- On Windows, remove overclock options. The miner does not support them there.

</details>
<details>
<summary><b>I mined, but no PRL has arrived</b></summary>

1. Check that the miner log shows accepted shares.
2. Open [pearlfortune.org](https://pearlfortune.org/), look up your address on the **Address** tab and open **Account Ledger**. It shows what has been credited and paid.
3. If your balance is there but has not been paid, ask in [Discord](https://discord.gg/s6Hpcer4rK) and include your payout address.

If you mine on another pool, that pool handles the payout. If the log shows that the miner switched to a backup pool, check that pool too.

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

## More

- [All options](./docs/options.md)
- [Power saving](./docs/power-save.md)
- [Hashrate of each card](./docs/hashrate.md)
- [PF Pool fees and payouts](./docs/pool.md)
- [Other miners on PF Pool](./docs/other-miners.md)
- [Release notes](https://github.com/pearlfortune/pearl-miner/releases)
