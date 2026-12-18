# Pearl (PRL)

[English](./pearlhash.md) | [简体中文](./pearlhash.zh-CN.md)　·　[Command builder](https://xiaoliuxiao6.github.io/pf-readme-test/miner2/)

Replace `YOUR_PRL_ADDRESS` in the commands with your PRL payout address (starts with `prl1`). No address yet? Create one in the official [web wallet](https://compute.pearlresearch.ai/) or [desktop wallet](https://github.com/pearl-research-labs/pearl/releases?q=pearl-wallet&expanded=true#release-pearl-wallet-v3.0.0), or use a PRL deposit address from an exchange.

| Pool | Miner fee | `--address` | Links |
| --- | ---: | --- | --- |
| [PF Pool](#pf-pool) | **0%** | PRL payout address | [Website](https://pearlfortune.org/) · [Pool fees and payouts](./pool.md#pool-fees-prl) |
| [F2Pool](#f2pool) | 1% | F2Pool account name | [Website](https://www.f2pool.com/) |
| [Kryptex](#kryptex) | 1% | PRL payout address | [Website](https://pool.kryptex.com/prl) |
| [Peryn](#peryn) | 1% | PRL payout address | [Website](https://peryn.ai/) |

## PF Pool

<details>
<summary>Start commands</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --proxy jp.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy global.pearlfortune.org:443 --proxy jp.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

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

**Docker**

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

<details>
<summary>Start commands</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

**Windows**

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy stratum+tcp://pearl.f2pool.com:5500 --address YOUR_F2POOL_ACCOUNT --worker rig01
```

**HiveOS**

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

**Docker**

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

</details>

## Kryptex

<details>
<summary>Start commands</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy stratum+ssl://prl.kryptex.network:8048 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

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

**Docker**

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

## Peryn

<details>
<summary>Start commands</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy stratum+ssl://pool.peryn.ai:3443 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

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

**Docker**

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>
