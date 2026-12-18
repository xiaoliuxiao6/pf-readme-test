# Pearl (PRL)

[English](./pearlhash.md) | [简体中文](./pearlhash.zh-CN.md)　·　[返回首页](../README.zh-CN.md)

`pearlhash`　·　v2.4.7　·　[命令生成器](https://xiaoliuxiao6.github.io/pf-readme-test/)

| 矿池 | 地址 | `--address` 填 | 软件抽水 |
| --- | --- | --- | ---: |
| [PF Pool](#pf-pool) | `global.pearlfortune.org:443` | PRL 收款地址 | **0%** |
| [F2Pool](#f2pool) | `stratum+tcp://pearl.f2pool.com:5500` | F2Pool 账号名 | 1% |
| [Kryptex](#kryptex) | `stratum+ssl://prl.kryptex.network:8048` | PRL 收款地址 | 1% |
| [Peryn](#peryn) | `stratum+ssl://pool.peryn.ai:3443` | PRL 收款地址 | 1% |

## PF Pool

软件抽水 **0%**　·　[矿池官网](https://pearlfortune.org/)　·　[手续费与结算](./pool.zh-CN.md#矿池手续费prl)

将 `YOUR_PRL_ADDRESS` 换成你的 PRL 收款地址。还没有地址？[创建 Pearl 钱包](https://github.com/pearl-research-labs/pearl#install-the-desktop-wallet)。

切换到备用矿池 Kryptex 时，软件抽水为 1%，收益在 Kryptex 查询。

<details>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --proxy jp.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details>
<summary><b>Windows</b></summary>

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --proxy global.pearlfortune.org:443 --proxy jp.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker rig01
```

</details>

<details>
<summary><b>HiveOS</b></summary>

导入飞行表，选择 PRL 钱包并应用到矿机。保留 `%WAL%` 占位符。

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

<details>
<summary><b>Docker</b></summary>

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy global.pearlfortune.org:443 \
  --proxy jp.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

## F2Pool

软件抽水 **1%**　·　[矿池官网](https://www.f2pool.com/)

将 `YOUR_F2POOL_ACCOUNT` 换成 **F2Pool 账号名**，不要填钱包地址。

<details>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

</details>

<details>
<summary><b>Windows</b></summary>

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --proxy stratum+tcp://pearl.f2pool.com:5500 --address YOUR_F2POOL_ACCOUNT --worker rig01
```

</details>

<details>
<summary><b>HiveOS</b></summary>

将 JSON 中的 `YOUR_F2POOL_ACCOUNT` 换成账号名，保留 `%WORKER_NAME%`，再导入飞行表。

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

<details>
<summary><b>Docker</b></summary>

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

</details>

## Kryptex

软件抽水 **1%**　·　[矿池官网](https://pool.kryptex.com/prl)

将 `YOUR_PRL_ADDRESS` 换成你的 PRL 收款地址。

<details>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details>
<summary><b>Windows</b></summary>

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --proxy stratum+ssl://prl.kryptex.network:8048 --address YOUR_PRL_ADDRESS --worker rig01
```

</details>

<details>
<summary><b>HiveOS</b></summary>

导入飞行表，选择 PRL 钱包并应用到矿机。保留 `%WAL%` 占位符。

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

<details>
<summary><b>Docker</b></summary>

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

## Peryn

软件抽水 **1%**　·　[矿池官网](https://peryn.ai/)

将 `YOUR_PRL_ADDRESS` 换成你的 PRL 收款地址。

<details>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details>
<summary><b>Windows</b></summary>

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --proxy stratum+ssl://pool.peryn.ai:3443 --address YOUR_PRL_ADDRESS --worker rig01
```

</details>

<details>
<summary><b>HiveOS</b></summary>

导入飞行表，选择 PRL 钱包并应用到矿机。保留 `%WAL%` 占位符。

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

<details>
<summary><b>Docker</b></summary>

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

日志中出现 `accepted=true` 表示矿池已接收份额。 [安装与排错](./start.zh-CN.md)
