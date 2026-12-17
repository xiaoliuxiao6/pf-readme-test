# 用 PF Miner 连其他矿池

[English](./other-pools.md) | [简体中文](./other-pools.zh-CN.md) | [返回首页](../README.zh-CN.md)

连其他 PRL 矿池需要 v2.4.3 或更高版本，软件抽水 1%。矿池另收手续费，收益由矿池直接付给你。

## Linux、Windows 和 Docker

在[首页的命令](../README.zh-CN.md#开始挖矿)里，把 `--proxy` 换成下面的地址。Windows 改 `start-miner.bat` 里的 `PROXY`。

| 矿池 | `--proxy` |
| --- | --- |
| Kryptex | `stratum+ssl://prl.kryptex.network:8048` |
| Peryn | `stratum+ssl://pool.peryn.ai:3443` |
| F2Pool | `stratum+tcp://pearl.f2pool.com:5500`，`--address` 填 F2Pool 账号 |

矿池断线时，软件会[自动换到备用矿池](./pool.zh-CN.md#连不上-pf-矿池时)。

## HiveOS 飞行表

**只改这两个字段：**

| 矿池 | Pool URL（`url`） | Wallet and worker template（`template`） |
| --- | --- | --- |
| Kryptex | `stratum+ssl://prl.kryptex.network:8048` | `%WAL%.%WORKER_NAME%` |
| Peryn | `stratum+ssl://pool.peryn.ai:3443` | `%WAL%.%WORKER_NAME%` |
| F2Pool | `stratum+tcp://pearl.f2pool.com:5500` | `YOUR_F2POOL_ACCOUNT.%WORKER_NAME%` |

`%WAL%` 和 `%WORKER_NAME%` 保持原样，由 HiveOS 填写。F2Pool 请把 `YOUR_F2POOL_ACCOUNT` 换成你的账号名。

要导入完整的飞行表，点开你的矿池：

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

## Proxima（PROX）

需要 v2.4.2 或更高版本，软件抽水 1%。地址是 64 位十六进制的账户 ID：

```sh
"$(./pick-miner.sh)" --algorithm proxima \
  --proxy fast-hk1.innovlab.cc:19701 \
  --proxy fast-hk2.innovlab.cc:19701 \
  --proxy hk.innovlab.cc:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker rig01
```

挖 Proxima 时不能带超频参数，请用其他工具设置频率和功耗。
