# Quantus (QTC)

[English](./quantus.md) | [简体中文](./quantus.zh-CN.md)　·　[Home](../README.md)

`quantus`　·　v2.4.7　·　[Command builder (中文)](https://xiaoliuxiao6.github.io/pf-readme-test/)

## PF Pool

Miner fee **0%** · [Pool website](https://pearlfortune.org/)　·　[Pool fees and payouts](./pool.md#pool-fees-qtc)

Replace `YOUR_QTC_ADDRESS` with your QTC payout address. A PRL address will not work.

<details>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --algorithm quantus \
  --proxy quantus.pearlfortune.org:7000 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details>
<summary><b>Windows</b></summary>

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm quantus --proxy quantus.pearlfortune.org:7000 --address YOUR_QTC_ADDRESS --worker rig01
```

</details>

<details>
<summary><b>HiveOS</b></summary>

Import the flight sheet, select your QTC wallet and apply it to the rig. Keep `%WAL%` in the template.

```json
{
  "name": "PF_QTC",
  "isFavorite": false,
  "items": [
    {
      "coin": "QTC",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "quantus.pearlfortune.org:7000",
        "miner": "pearlfortune",
        "template": "%WAL%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": "--algorithm quantus"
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
  --algorithm quantus \
  --proxy quantus.pearlfortune.org:7000 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

</details>

Look for `accepted=true` in the log to confirm the pool accepted a share. [Setup and troubleshooting](./start.md)
