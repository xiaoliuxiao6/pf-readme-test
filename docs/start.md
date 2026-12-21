# Setup and troubleshooting

[English](./start.md) | [简体中文](./start.zh-CN.md)　·　[Home](../README.md)

[PRL commands](./pearlhash.md) · [QTC commands](./quantus.md) · [PROX commands](./proxima.md)

## Install and start

**You need** an NVIDIA RTX 20 to 50, CMP or Tesla V100 card, or a newer data center card. RTX 50 needs driver 575 or newer.

Replace `YOUR_PRL_ADDRESS` with your PRL address, which starts with `prl1`. Create one in the official [web wallet](https://compute.pearlresearch.ai/) or [desktop wallet](https://github.com/pearl-research-labs/pearl/releases?q=pearl-wallet&expanded=true#release-pearl-wallet-v3.0.0), or use a PRL deposit address from an exchange.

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

Keep the terminal open, or run it in `screen`. On a Tesla V100, replace `"$(./pick-miner.sh)"` with `./miner-cuda12`.

</details>

<details name="system">
<summary><b>Windows</b></summary>

1. Download [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and extract it.
2. Right-click `start-miner.bat`, choose **Edit**, and set `WALLET` to your PRL address and `WORKER` to a name for this computer.
3. Double-click `start-miner.bat`.

</details>

<details name="system">
<summary><b>HiveOS</b></summary>

1. Add your PRL address as a wallet.
2. Import this flight sheet and select the wallet.
3. Apply it to your rig. A Tesla V100 needs a driver older than 580.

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

</details>

<details name="system">
<summary><b>Docker</b></summary>

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all \
  pearlfortune/pearl-miner:v2.4.7 \
  --proxy global.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

See the log with `docker logs -f pearl-miner`.

</details>

## Other coins and pools

| Coin | Pool | `--proxy` | `--address` |
| --- | --- | --- | --- |
| PRL | PF Pool | `global.pearlfortune.org:443` | PRL address |
| PRL | PF Pool, Japan | `jp.pearlfortune.org:443` | PRL address |
| PRL | Kryptex | `stratum+ssl://prl.kryptex.network:8048` | PRL address |
| PRL | Peryn | `stratum+ssl://pool.peryn.ai:3443` | PRL address |
| PRL | F2Pool | `stratum+tcp://pearl.f2pool.com:5500` | F2Pool account |

**QTC** ([guide for every system](./quantus.md)):

```sh
"$(./pick-miner.sh)" --algorithm quantus \
  --proxy quantus.pearlfortune.org:7000 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

**PROX**:

```sh
"$(./pick-miner.sh)" --algorithm proxima \
  --proxy fast-hk1.innovlab.cc:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker "$(hostname)"
```

Commands and flight sheets for other PRL pools are in the [PRL guide](./pearlhash.md).

## Is it working?

```text
* POOL     global.pearlfortune.org:443
* DEVFEE   0%
event=submit.ack id=304 accepted=true outcome=accepted rtt=164ms device=7
```

`accepted=true` means the pool accepted your work. On PF Pool, look up your address on [pearlfortune.org](https://pearlfortune.org/) to see your hashrate and payouts.

## If the pool goes down

After about 60 seconds the miner moves to a backup pool, and it goes back when your pool recovers. For PRL, the backups are PF Pool (0% fee) and then Kryptex (**1% fee**). Earnings from that time are in the backup pool, under the same PRL address. To set your own backups, add more `--proxy` options.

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

Found PF Miner on a computer where you did not install it? [What to do](./not-installed.md).
