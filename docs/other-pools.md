# PF Miner on other pools

[English](./other-pools.md) | [简体中文](./other-pools.zh-CN.md) | [Home](../README.md)

PF Miner also works on other PRL pools, with a **1% miner fee**. The pool charges its own fee on top and pays you directly. You need v2.4.3 or newer.

> [!IMPORTANT]
> If your pool cannot be reached, the miner switches to a backup pool (PF Pool, then Kryptex) and goes back when your pool recovers. Earnings from that time are on the backup pool, under the same PRL address. This does not apply to F2Pool account names.

## HiveOS flight sheets

**Only these two fields change:**

| Pool | Pool URL (`url`) | Wallet and worker template (`template`) |
| --- | --- | --- |
| PF Pool | `global.pearlfortune.org:443` | `%WAL%` |
| Kryptex | `stratum+ssl://prl.kryptex.network:8048` | `%WAL%.%WORKER_NAME%` |
| Peryn | `stratum+ssl://pool.peryn.ai:3443` | `%WAL%.%WORKER_NAME%` |
| F2Pool | `stratum+tcp://pearl.f2pool.com:5500` | `YOUR_F2POOL_ACCOUNT.%WORKER_NAME%` |

Keep `%WAL%` and `%WORKER_NAME%` as they are. HiveOS fills them in. For F2Pool, replace `YOUR_F2POOL_ACCOUNT` with your account name.

To import a complete flight sheet, click your pool:

<details name="flight-sheet">
<summary><b>Kryptex</b></summary>

```json
{
  "name": "Kryptex_Pearl",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+ssl://prl.kryptex.network:8048",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": ""
      },
      "pool_geo": []
    }
  ]
}
```

</details>

<details name="flight-sheet">
<summary><b>Peryn</b></summary>

```json
{
  "name": "Peryn_Pearl",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+ssl://pool.peryn.ai:3443",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": ""
      },
      "pool_geo": []
    }
  ]
}
```

</details>

<details name="flight-sheet">
<summary><b>F2Pool</b></summary>

```json
{
  "name": "F2Pool_Pearl",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tcp://pearl.f2pool.com:5500",
        "miner": "pearlfortune",
        "template": "YOUR_F2POOL_ACCOUNT.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": ""
      },
      "pool_geo": []
    }
  ]
}
```

</details>

## Linux command

<details name="command">
<summary><b>Kryptex</b></summary>

```sh
"$(./pick-miner.sh)" \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details name="command">
<summary><b>Peryn</b></summary>

```sh
"$(./pick-miner.sh)" \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details name="command">
<summary><b>F2Pool</b></summary>

```sh
"$(./pick-miner.sh)" \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

Use your F2Pool mining account or sub-account, not a PRL address.

</details>

On Windows, use `miner.exe` with the same `--proxy` and `--address`. With `start-miner.bat`, change `PROXY` and `WALLET`.

## Set your own backup pools

List pools in order of priority. The miner moves to the next one when a pool stays down for about a minute:

```sh
--proxy stratum+ssl://prl.kryptex.network:8048 \
--proxy stratum+ssl://pool.peryn.ai:3443
```

All of them use the same `--address`. F2Pool uses an account name, so do not mix it with pools that need a PRL address.

## Proxima (PROX)

You need v2.4.2 or newer. The miner fee is 1%. The address is an account ID of 64 hex characters:

```sh
"$(./pick-miner.sh)" --algorithm proxima \
  --proxy fast-hk1.innovlab.cc:19701 \
  --proxy fast-hk2.innovlab.cc:19701 \
  --proxy hk.innovlab.cc:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker rig01
```

Overclocking options do not work with Proxima. Set clocks and power with another tool.
