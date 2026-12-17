# PF Miner on third-party pools

[English](./third-party-pools.md) | [简体中文](./third-party-pools.zh-CN.md) | [Home](../README.md)

PF Miner works with third-party PRL pools. The miner fee is **1%**. The pool charges its own fee on top and pays you directly.

> [!IMPORTANT]
> **Backup pools are added automatically.** If your `--address` is a PRL address and none of your pools can be reached, the miner switches to PF Pool, then to Kryptex. It keeps the same address and goes back when your pool recovers.
>
> While it runs on a backup pool, your earnings are credited there, not on your own pool.

You need PF Miner v2.4.3 or newer. To install it, see the [quick start](../README.md#quick-start-prl-on-pf-pool).

## HiveOS flight sheets

Only two fields differ between pools:

| Pool | `url` | `template` |
| --- | --- | --- |
| PF Pool | `global.pearlfortune.org:443` | `%WAL%` |
| Kryptex | `stratum+ssl://prl.kryptex.network:8048` | `%WAL%.%WORKER_NAME%` |
| Peryn | `stratum+ssl://pool.peryn.ai:3443` | `%WAL%.%WORKER_NAME%` |
| F2Pool | `stratum+tcp://pearl.f2pool.com:5500` | `YOUR_F2POOL_ACCOUNT.%WORKER_NAME%` |

Keep `%WAL%` and `%WORKER_NAME%` as they are. HiveOS fills them in. For F2Pool, replace `YOUR_F2POOL_ACCOUNT` with your account name.

Open your pool and import the flight sheet:

<details name="flight-sheet">
<summary><b>PF Pool (0%)</b></summary>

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

<details name="flight-sheet" open>
<summary><b>Kryptex (1%)</b></summary>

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
<summary><b>Peryn (1%)</b></summary>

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
<summary><b>F2Pool (1%)</b></summary>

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

<details name="command" open>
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
