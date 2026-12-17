# 用 PF Miner 连其他矿池

[English](./other-pools.md) | [简体中文](./other-pools.zh-CN.md) | [返回首页](../README.zh-CN.md)

PF Miner 也能连其他 PRL 矿池，**软件抽水 1%**。矿池另收自己的手续费，收益由矿池直接付给你。需要 v2.4.3 或更高版本。

> [!IMPORTANT]
> 你的矿池连不上时，软件会临时切到备用矿池（先 PF 矿池，再 Kryptex），恢复后自动切回。这段时间的收益在备用矿池，用同一个 PRL 地址查询。用 F2Pool 账号名挖矿时不会这样切换。

## HiveOS 飞行表

**只改这两个字段：**

| 矿池 | Pool URL（`url`） | Wallet and worker template（`template`） |
| --- | --- | --- |
| PF 矿池 | `global.pearlfortune.org:443` | `%WAL%` |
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

## Linux 命令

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

这里填 F2Pool 的挖矿账号或子账号，不是 PRL 地址。

</details>

Windows 上用 `miner.exe`，`--proxy` 和 `--address` 写法相同。用 `start-miner.bat` 的话，改 `PROXY` 和 `WALLET`。

## 自己设置备用矿池

按优先顺序写多个矿池。某个矿池断开约 1 分钟后，软件会换到下一个：

```sh
--proxy stratum+ssl://prl.kryptex.network:8048 \
--proxy stratum+ssl://pool.peryn.ai:3443
```

这些矿池共用同一个 `--address`。F2Pool 用的是账号名，不要和需要 PRL 地址的矿池混用。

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
