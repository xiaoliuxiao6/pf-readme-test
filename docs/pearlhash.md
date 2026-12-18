# Pearl (PRL)

[English](./pearlhash.md) | [简体中文](./pearlhash.zh-CN.md)　·　[Home](../README.md)

`pearlhash`　·　v2.4.7　·　[Command builder (中文)](https://xiaoliuxiao6.github.io/pf-readme-test/)

| Pool | Address | `--address` | Miner fee |
| --- | --- | --- | ---: |
| [PF Pool](#pf-pool) | `global.pearlfortune.org:443` | PRL payout address | **0%** |
| [F2Pool](#f2pool) | `stratum+tcp://pearl.f2pool.com:5500` | F2Pool account name | 1% |
| [Kryptex](#kryptex) | `stratum+ssl://prl.kryptex.network:8048` | PRL payout address | 1% |
| [Peryn](#peryn) | `stratum+ssl://pool.peryn.ai:3443` | PRL payout address | 1% |

## PF Pool

Miner fee **0%** · [Pool website](https://pearlfortune.org/)　·　[Pool fees and payouts](./pool.md#pool-fees-prl)

Replace `YOUR_PRL_ADDRESS` with your PRL payout address. [Create a Pearl wallet](https://github.com/pearl-research-labs/pearl#install-the-desktop-wallet) if you need an address.

If the miner falls back to Kryptex, the miner fee is 1%. Check Kryptex for those earnings.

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy global.pearlfortune.org:443 --proxy jp.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker rig01
```

</details>

<details>
<summary><b>HiveOS</b></summary>

Import the flight sheet, select your PRL wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy global.pearlfortune.org:443 \
  --proxy jp.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

## F2Pool

Miner fee **1%** · [Pool website](https://www.f2pool.com/)

Replace `YOUR_F2POOL_ACCOUNT` with your **F2Pool account name**. A wallet address will not work.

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy stratum+tcp://pearl.f2pool.com:5500 --address YOUR_F2POOL_ACCOUNT --worker rig01
```

</details>

<details>
<summary><b>HiveOS</b></summary>

Replace `YOUR_F2POOL_ACCOUNT` in the JSON with your account name. Keep `%WORKER_NAME%` and import the flight sheet.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

</details>

## Kryptex

Miner fee **1%** · [Pool website](https://pool.kryptex.com/prl)

Replace `YOUR_PRL_ADDRESS` with your PRL payout address.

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy stratum+ssl://prl.kryptex.network:8048 --address YOUR_PRL_ADDRESS --worker rig01
```

</details>

<details>
<summary><b>HiveOS</b></summary>

Import the flight sheet, select your PRL wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

## Peryn

Miner fee **1%** · [Pool website](https://peryn.ai/)

Replace `YOUR_PRL_ADDRESS` with your PRL payout address.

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy stratum+ssl://pool.peryn.ai:3443 --address YOUR_PRL_ADDRESS --worker rig01
```

</details>

<details>
<summary><b>HiveOS</b></summary>

Import the flight sheet, select your PRL wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

Look for `accepted=true` in the log to confirm the pool accepted a share. [Setup and troubleshooting](./start.md)
