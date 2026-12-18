# Proxima (PROX)

[English](./proxima.md) | [简体中文](./proxima.zh-CN.md)　·　[Home](../README.md)

`proxima`　·　v2.4.7　·　[Command builder (中文)](https://xiaoliuxiao6.github.io/pf-readme-test/)

## innovlab

Miner fee **1%** · [Pool website](https://innovlab.cc/)

Replace `0xYOUR_ACCOUNT_ID` with your account ID (`0x` followed by 64 hexadecimal digits). Remove overclocking options for PROX.

<details>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --algorithm proxima \
  --proxy fast-hk1.innovlab.cc:19701 \
  --proxy fast-hk2.innovlab.cc:19701 \
  --proxy hk.innovlab.cc:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker "$(hostname)"
```

</details>

<details>
<summary><b>Windows</b></summary>

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm proxima --proxy fast-hk1.innovlab.cc:19701 --proxy fast-hk2.innovlab.cc:19701 --proxy hk.innovlab.cc:19701 --address 0xYOUR_ACCOUNT_ID --worker rig01
```

</details>

<details>
<summary><b>HiveOS</b></summary>

Import the flight sheet, select your PROX wallet and apply it to the rig. Keep `%WAL%` in the template.

```json
{
  "name": "innovlab_PROX",
  "isFavorite": false,
  "items": [
    {
      "coin": "PROX",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "fast-hk1.innovlab.cc:19701",
        "miner": "pearlfortune",
        "template": "%WAL%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": "--algorithm proxima"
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
  --algorithm proxima \
  --proxy fast-hk1.innovlab.cc:19701 \
  --proxy fast-hk2.innovlab.cc:19701 \
  --proxy hk.innovlab.cc:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker "$(hostname)"
```

</details>

Look for `accepted=true` in the log to confirm the pool accepted a share. [Setup and troubleshooting](./start.md)
