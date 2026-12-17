# 用 PF Miner 连三方矿池

[English](./third-party-pools.md) | [简体中文](./third-party-pools.zh-CN.md) | [返回首页](../README.zh-CN.md)

PF Miner 可以连接三方 PRL 矿池，矿工抽水 **1%**。矿池另收自己的手续费，收益由矿池直接付给你。

> [!IMPORTANT]
> **矿工会自动添加备用矿池。**如果 `--address` 填的是 PRL 地址，而你设置的矿池全部连不上，矿工会依次切到 PF 矿池和 Kryptex。钱包地址不变，你的矿池恢复后会自动切回。
>
> 在备用矿池期间，收益记在备用矿池，不在你自己的矿池。

需要 PF Miner v2.4.3 或更高版本，安装方法见[快速开始](../README.zh-CN.md#快速开始在-pf-矿池挖-prl)。

## HiveOS 飞行表

不同矿池只有两个字段不一样：

| 矿池 | `url` | `template` |
| --- | --- | --- |
| PF 矿池 | `global.pearlfortune.org:443` | `%WAL%` |
| Kryptex | `stratum+ssl://prl.kryptex.network:8048` | `%WAL%.%WORKER_NAME%` |
| Peryn | `stratum+ssl://pool.peryn.ai:3443` | `%WAL%.%WORKER_NAME%` |
| F2Pool | `stratum+tcp://pearl.f2pool.com:5500` | `YOUR_F2POOL_ACCOUNT.%WORKER_NAME%` |

`%WAL%` 和 `%WORKER_NAME%` 保持原样，由 HiveOS 填写。F2Pool 请把 `YOUR_F2POOL_ACCOUNT` 换成你的账号名。

展开你的矿池，导入飞行表：

<details name="flight-sheet">
<summary><b>PF 矿池（0%）</b></summary>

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
<summary><b>Kryptex（1%）</b></summary>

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
<summary><b>Peryn（1%）</b></summary>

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
<summary><b>F2Pool（1%）</b></summary>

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

这里填 F2Pool 的挖矿账号或子账号，不是 PRL 地址。

</details>

Windows 上用 `miner.exe`，`--proxy` 和 `--address` 写法相同。用 `start-miner.bat` 的话，改 `PROXY` 和 `WALLET`。

## 自己设置备用矿池

按优先顺序写多个矿池。某个矿池断开约 1 分钟后，矿工会换到下一个：

```sh
--proxy stratum+ssl://prl.kryptex.network:8048 \
--proxy stratum+ssl://pool.peryn.ai:3443
```

这些矿池共用同一个 `--address`。F2Pool 用的是账号名，不要和需要 PRL 地址的矿池混用。
