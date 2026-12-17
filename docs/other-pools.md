# PF Miner on other pools

[English](./other-pools.md) | [简体中文](./other-pools.zh-CN.md) | [Back to home](../README.md)

Other PRL pools need v2.4.3 or newer. The miner fee is 1%. The pool charges its own fee and pays you directly.

For Linux, Windows and Docker, see the [options for each pool](../README.md#mine-another-coin-or-use-another-pool). In `start-miner.bat` on Windows, change `PROXY` and `WALLET`. If your pool goes down, see [backup pools](../README.md#backup-pools).

## HiveOS flight sheets

**Only these two fields change:**

| Pool | Pool URL (`url`) | Wallet and worker template (`template`) |
| --- | --- | --- |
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
