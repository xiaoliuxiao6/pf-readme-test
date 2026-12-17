# 用其他挖矿软件连 PF 矿池

[English](./other-miners.md) | [简体中文](./other-miners.zh-CN.md) | [返回首页](../README.zh-CN.md)

这些挖矿软件由独立项目开发。支持的显卡、抽水和参数由各项目自己决定。

**全球**：`global.pearlfortune.org:8888`\
**日本**：`jp.pearlfortune.org:8888`

- 把 `YOUR_PRL_ADDRESS` 换成你的 PRL 地址。HiveOS 里的 `%WAL%` 和 `%WORKER_NAME%` 保持原样。
- `stratum+tcp://` 前缀和 HiveOS 的 SSL 设置请照抄，改动后可能连不上。
- 使用日本地址时，把命令或飞行表里的 `global.pearlfortune.org` 全部换成 `jp.pearlfortune.org`，端口仍是 `8888`。
- 示例按标出的版本测试过，新版本的参数可能不同。
- Windows 请先到该软件的发布页下载 Windows 包。
- 挖 QTC 见 [QTC 教程](../QUANTUS.zh-CN.md)。

跳转：[SRBMiner](#srbminer) · [PeakMiner](#peakminer) · [ForgeMiner](#forgeminer) · [BzMiner](#bzminer) · [OneZeroMiner](#onezerominer)

### SRBMiner

[SRBMiner 发布页](https://github.com/doktor83/SRBMiner-Multi/releases)

<details name="tp-srbminer" open>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/doktor83/SRBMiner-Multi/releases/download/3.7.3/SRBMiner-Multi-3-7-3-Linux.tar.gz
tar xzf SRBMiner-Multi-3-7-3-Linux.tar.gz && cd SRBMiner-Multi-3-7-3
./SRBMiner-MULTI --disable-cpu --algorithm pearlhash --pool global.pearlfortune.org:8888 --wallet YOUR_PRL_ADDRESS
```

</details>

<details name="tp-srbminer">
<summary><b>Windows</b></summary>

```bat
SRBMiner-MULTI.exe --disable-cpu --algorithm pearlhash --pool global.pearlfortune.org:8888 --wallet YOUR_PRL_ADDRESS
```

</details>

<details name="tp-srbminer">
<summary><b>HiveOS</b></summary>

```json
{
  "name": "PF_Pearl_SRB",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "pool_urls": [
        "global.pearlfortune.org:8888"
      ],
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "srbminer_custom",
      "miner_config": {
        "url": "global.pearlfortune.org:8888",
        "algo": "pearlhash",
        "pass": "x",
        "miner": "srbminer_custom",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/doktor83/SRBMiner-Multi/releases/download/3.7.3/srbminer_custom-3.7.3.tar.gz",
        "user_config": "--algorithm-gpu pearlhash --wallet %WAL%.%WORKER_NAME% --pool global.pearlfortune.org:8888"
      },
      "pool_geo": []
    }
  ]
}
```

</details>

### PeakMiner

[PeakMiner 发布页](https://github.com/peakminer/peakminer/releases)

<details name="tp-peakminer" open>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/peakminer/peakminer/releases/download/v2.18.0/peakminer-2.18.0.tar.gz
tar xzf peakminer-2.18.0.tar.gz && cd peakminer
./peakminer --coin pearl -o stratum+tcp://global.pearlfortune.org:8888 -u YOUR_PRL_ADDRESS
```

</details>

<details name="tp-peakminer">
<summary><b>Windows</b></summary>

```bat
peakminer.exe --coin pearl -o stratum+tcp://global.pearlfortune.org:8888 -u YOUR_PRL_ADDRESS
```

</details>

<details name="tp-peakminer">
<summary><b>HiveOS</b></summary>

```json
{
  "name": "PF_Pearl_Peak",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "pool_urls": [
        "global.pearlfortune.org:8888"
      ],
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "PeakMiner",
      "miner_config": {
        "url": "global.pearlfortune.org:8888",
        "algo": "pearlhash",
        "pass": "x",
        "miner": "peakminer",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/peakminer/peakminer/releases/download/v2.18.0/peakminer-2.18.0.tar.gz",
        "user_config": "--coin pearl"
      },
      "pool_geo": []
    }
  ]
}
```

</details>

### ForgeMiner

[ForgeMiner 发布页](https://github.com/0xHashRaptor/ForgeMiner/releases)

<details name="tp-forgeminer" open>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/0xHashRaptor/ForgeMiner/releases/download/v1.8.5/ForgeMiner-1.8.5-linux.tar.gz
tar xzf ForgeMiner-1.8.5-linux.tar.gz
./forge --algorithm pearlhash --pool global.pearlfortune.org:8888 --wallet YOUR_PRL_ADDRESS
```

</details>

<details name="tp-forgeminer">
<summary><b>Windows</b></summary>

```bat
forge.exe --algorithm pearlhash --pool global.pearlfortune.org:8888 --wallet YOUR_PRL_ADDRESS
```

</details>

<details name="tp-forgeminer">
<summary><b>HiveOS</b></summary>

```json
{
  "name": "PF_Pearl_Forge",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "pool_urls": [
        "global.pearlfortune.org:8888"
      ],
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "ForgeMiner",
      "miner_config": {
        "url": "global.pearlfortune.org:8888",
        "algo": "pearlhash",
        "pass": "x",
        "miner": "ForgeMiner",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/0xHashRaptor/ForgeMiner/releases/download/v1.8.5/ForgeMiner-1.8.5.tar.gz",
        "user_config": "--algorithm pearlhash"
      },
      "pool_geo": []
    }
  ]
}
```

</details>

### BzMiner

[BzMiner 发布页](https://github.com/bzminer/bzminer/releases)

请根据实际硬件调整 `--nvidia`、`--amd` 和 `--intel` 开关。

<details name="tp-bzminer" open>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/bzminer/bzminer/releases/download/v100.45/bzminer_v100.45_linux.tar.gz
tar xzf bzminer_v100.45_linux.tar.gz && cd bzminer_v100.45_linux
./bzminer -a pearl -p stratum+tcp://global.pearlfortune.org:8888 -w YOUR_PRL_ADDRESS --nvidia 1 --amd 1 --intel 1 --igpu 0 --cpu 0 --cpu_threads 0 --nc 1
```

</details>

<details name="tp-bzminer">
<summary><b>Windows</b></summary>

```bat
bzminer.exe -a pearl -p stratum+tcp://global.pearlfortune.org:8888 -w YOUR_PRL_ADDRESS --nvidia 1 --amd 1 --intel 1 --igpu 0 --cpu 0 --cpu_threads 0 --nc 1
```

</details>

<details name="tp-bzminer">
<summary><b>HiveOS</b></summary>

```json
{
  "name": "PF_Pearl_Bz",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "pool_urls": [
        "global.pearlfortune.org:8888"
      ],
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "bzminer_custom",
      "miner_config": {
        "url": "global.pearlfortune.org:8888",
        "algo": "pearl",
        "pass": "x",
        "miner": "bzminer_custom",
        "template": "%WAL%",
        "install_url": "https://github.com/bzminer/bzminer/releases/download/v100.45/bzminer_custom-v100.45.tar.gz",
        "user_config": "--nvidia 1 --amd 1 --intel 1 --igpu 0 --cpu 0 --cpu_threads 0 --nc 1"
      },
      "pool_geo": []
    }
  ]
}
```

</details>

### OneZeroMiner

[OneZeroMiner 发布页](https://github.com/OneZeroMiner/onezerominer/releases)

> - RTX 30 / 40 / 50 系使用延迟超频时，请手动加 `--kernel 2`。
> - 遇到长时间没有份额就重连矿池，可以加 `--max-no-acc 60`，把等待时间延长到 60 分钟。

<details name="tp-onezerominer" open>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/OneZeroMiner/onezerominer/releases/download/v1.8.0/onezerominer-1.8.0.tar.gz
tar xzf onezerominer-1.8.0.tar.gz && cd onezerominer
./onezerominer --algo=pearl --wallet=YOUR_PRL_ADDRESS --pool=global.pearlfortune.org:8888 --worker $(hostname)
```

</details>

<details name="tp-onezerominer">
<summary><b>Windows</b></summary>

```bat
onezerominer.exe --algo=pearl --wallet=YOUR_PRL_ADDRESS --pool=global.pearlfortune.org:8888
```

</details>

<details name="tp-onezerominer">
<summary><b>HiveOS</b></summary>

```json
{
  "name": "PF_Pearl_OneZeroMiner",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "pool_urls": [
        "global.pearlfortune.org:8888"
      ],
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "onezerominer",
      "miner_config": {
        "url": "global.pearlfortune.org:8888",
        "algo": "pearl",
        "pass": "x",
        "miner": "onezerominer",
        "template": "%WAL%",
        "install_url": "https://github.com/OneZeroMiner/onezerominer/releases/download/v1.8.0/onezerominer-1.8.0.tar.gz",
        "user_config": "--worker %WORKER_NAME%"
      },
      "pool_geo": []
    }
  ]
}
```

</details>
