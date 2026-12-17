# Other miners on PF Pool

[English](./other-miners.md) | [简体中文](./other-miners.zh-CN.md) | [Home](../README.md)

These miners come from independent projects. Each one sets its own GPU support, miner fee and options.

**Global:** `global.pearlfortune.org:8888`\
**Japan:** `jp.pearlfortune.org:8888`

- Replace `YOUR_PRL_ADDRESS` with your PRL address. Keep `%WAL%` and `%WORKER_NAME%` as they are in HiveOS.
- Keep the `stratum+tcp://` prefix and the HiveOS SSL setting exactly as shown. Changing them can break the connection.
- To use the Japan address, replace every `global.pearlfortune.org` in the command or flight sheet with `jp.pearlfortune.org`. Keep port `8888`.
- The examples were tested with the versions shown. Newer versions may use different options.
- On Windows, download the Windows package from the miner's releases page first.
- For QTC, see the [QTC guide](../QUANTUS.md).

Jump to: [SRBMiner](#srbminer) · [PeakMiner](#peakminer) · [ForgeMiner](#forgeminer) · [BzMiner](#bzminer) · [OneZeroMiner](#onezerominer)

### SRBMiner

[SRBMiner releases](https://github.com/doktor83/SRBMiner-Multi/releases)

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

[PeakMiner releases](https://github.com/peakminer/peakminer/releases)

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

[ForgeMiner releases](https://github.com/0xHashRaptor/ForgeMiner/releases)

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

[BzMiner releases](https://github.com/bzminer/bzminer/releases)

Adjust the `--nvidia`, `--amd`, and `--intel` switches to match your hardware.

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

[OneZeroMiner releases](https://github.com/OneZeroMiner/onezerominer/releases)

> - If you apply overclocks with a delay on RTX 30 / 40 / 50 cards, add `--kernel 2`.
> - If the miner reconnects because no share was accepted for a while, add `--max-no-acc 60` to make it wait 60 minutes.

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
